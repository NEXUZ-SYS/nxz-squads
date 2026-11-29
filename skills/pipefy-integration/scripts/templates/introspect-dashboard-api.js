// Introspect Pipefy dashboard (cubestore) GraphQL schema + capture clone-sample mutation.
//
// Strategy:
//   1. Open pipe dashboards URL
//   2. Run introspection via page.evaluate fetch
//   3. Also sniff any mutations fired while the page loads
//
// ARGS JSON: { "pipe_id": "307117441" }
// OUTPUT: /tmp/pipefy-dashboard-schema.json + /tmp/pipefy-dashboard-clone-sniff.json

const { test } = require('@playwright/test');
const fs = require('fs');
const { launchPipefyContext, ensureLoggedIn } = require('../helpers/browser-context');

const ARGS = JSON.parse(process.env.PIPEFY_ARGS || '{}');
const SCHEMA_OUT = '/tmp/pipefy-dashboard-schema.json';
const SNIFF_OUT = '/tmp/pipefy-dashboard-clone-sniff.json';

test.setTimeout(15 * 60_000);

test('introspect-dashboard-api', async () => {
  if (!ARGS.pipe_id) throw new Error('ARGS.pipe_id required');

  const captured = [];
  const { ctx, page } = await launchPipefyContext();

  const writeSniff = () =>
    fs.writeFileSync(SNIFF_OUT, JSON.stringify({ pipe_id: ARGS.pipe_id, captured }, null, 2));

  page.on('request', async (req) => {
    const method = req.method();
    if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) return;
    const u = req.url();
    if (!/dashboards-cubestore\.pipefy\.com|app\.pipefy\.com.*(dashboard|chart|widget)/i.test(u)) return;

    let body = null;
    try { body = req.postDataJSON(); } catch {}
    const isGql = /\/graphql/.test(u);
    const op = body?.operationName || '(anon)';
    const vars = body?.variables || {};
    const query = (body?.query || '').trim();

    console.log(`\n═══ ${method} ${op} ═══  ${u.slice(0, 100)}`);
    if (isGql) {
      console.log('  variables:', JSON.stringify(vars).slice(0, 500));
      console.log('  query:', query.slice(0, 500));
    }

    const headers = await req.allHeaders().catch(() => ({}));
    const entry = {
      _captured_at: new Date().toISOString(),
      method, url: u, operationName: op, variables: vars, query,
      requestHeaders: headers, response: null,
    };
    captured.push(entry);
    writeSniff();

    try {
      const resp = await req.response();
      if (resp) {
        const respBody = await resp.json().catch(() => null);
        entry.response = respBody;
        writeSniff();
      }
    } catch {}
  });

  const url = `https://app.pipefy.com/pipes/${ARGS.pipe_id}/dashboards`;
  console.log(`→ goto ${url}`);
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await ensureLoggedIn(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(4000);

  // ── Introspection ──
  console.log('\n→ running introspection on dashboards-cubestore.pipefy.com/graphql');
  const schema = await page.evaluate(async () => {
    const introspectionQuery = `
      query IntrospectionQuery {
        __schema {
          queryType { name }
          mutationType { name }
          types {
            kind
            name
            description
            fields(includeDeprecated: true) {
              name
              description
              args { name type { kind name ofType { kind name ofType { kind name ofType { kind name } } } } }
              type { kind name ofType { kind name ofType { kind name ofType { kind name } } } }
            }
            inputFields {
              name
              description
              type { kind name ofType { kind name ofType { kind name ofType { kind name } } } }
            }
            enumValues { name }
          }
        }
      }
    `;
    try {
      const r = await fetch('https://dashboards-cubestore.pipefy.com/graphql', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: introspectionQuery, operationName: 'IntrospectionQuery' }),
      });
      const j = await r.json();
      return { ok: r.ok, status: r.status, body: j };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  });

  fs.writeFileSync(SCHEMA_OUT, JSON.stringify(schema, null, 2));
  console.log(`✓ schema saved to ${SCHEMA_OUT}`);
  if (schema.body?.data?.__schema) {
    const types = schema.body.data.__schema.types;
    const mutType = schema.body.data.__schema.mutationType?.name;
    const queryType = schema.body.data.__schema.queryType?.name;
    console.log(`  queryType: ${queryType}, mutationType: ${mutType}`);
    const mutTypeDef = types.find((t) => t.name === mutType);
    if (mutTypeDef?.fields) {
      console.log(`  mutations (${mutTypeDef.fields.length}):`);
      mutTypeDef.fields.slice(0, 50).forEach((f) => console.log(`    - ${f.name}(${(f.args || []).map(a => a.name).join(', ')})`));
    }
    const qTypeDef = types.find((t) => t.name === queryType);
    if (qTypeDef?.fields) {
      console.log(`  queries (${qTypeDef.fields.length}):`);
      qTypeDef.fields.slice(0, 20).forEach((f) => console.log(`    - ${f.name}(${(f.args || []).map(a => a.name).join(', ')})`));
    }
  } else {
    console.log('  ⚠ introspection failed or disabled:', JSON.stringify(schema.body || schema).slice(0, 500));
  }

  // Wait a bit more to catch any other traffic
  await page.waitForTimeout(5000);
  console.log(`\n✓ captured ${captured.length} mutations to ${SNIFF_OUT}`);

  await ctx.close();
});

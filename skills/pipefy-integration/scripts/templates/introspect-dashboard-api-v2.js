// V2: Use Playwright's APIRequestContext (not browser fetch) to bypass CORS.
// Shares cookies with the browser session.
//
// ARGS JSON: { "pipe_id": "307117441" }

const { test } = require('@playwright/test');
const fs = require('fs');
const { launchPipefyContext, ensureLoggedIn } = require('../helpers/browser-context');

const ARGS = JSON.parse(process.env.PIPEFY_ARGS || '{}');
const OUT = '/tmp/pipefy-dashboard-schema-v2.json';

test.setTimeout(10 * 60_000);

test('introspect-dashboard-api-v2', async () => {
  if (!ARGS.pipe_id) throw new Error('ARGS.pipe_id required');

  const { ctx, page } = await launchPipefyContext();

  // First visit pipe dashboards to ensure cookies are valid
  await page.goto(`https://app.pipefy.com/pipes/${ARGS.pipe_id}/dashboards`, { waitUntil: 'domcontentloaded' });
  await ensureLoggedIn(page);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(3000);

  // Extract cookies
  const cookies = await ctx.cookies();
  const cookieHeader = cookies
    .filter((c) => /pipefy/.test(c.domain))
    .map((c) => `${c.name}=${c.value}`)
    .join('; ');

  // Also grab CSRF token from any app.pipefy.com page
  const csrfToken = await page.evaluate(() => {
    const meta = document.querySelector('meta[name="csrf-token"]');
    return meta?.getAttribute('content') || null;
  });
  console.log('csrfToken:', csrfToken ? csrfToken.slice(0, 16) + '...' : '(none)');

  // Use Playwright's request context (Node-side, no CORS)
  const introspectionQuery = `{
    __schema {
      queryType { name }
      mutationType { name }
      types {
        kind name
        fields { name args { name type { kind name ofType { kind name ofType { kind name } } } } type { kind name ofType { kind name ofType { kind name } } } }
        inputFields { name type { kind name ofType { kind name ofType { kind name } } } }
        enumValues { name }
      }
    }
  }`;

  const headers = {
    'Content-Type': 'application/json',
    'Cookie': cookieHeader,
    'Origin': 'https://app.pipefy.com',
    'Referer': `https://app.pipefy.com/pipes/${ARGS.pipe_id}/dashboards`,
  };
  if (csrfToken) headers['X-CSRF-Token'] = csrfToken;

  const req = await page.context().request;
  const resp = await req.post('https://dashboards-cubestore.pipefy.com/graphql', {
    data: { query: introspectionQuery },
    headers,
  });
  const status = resp.status();
  const body = await resp.json().catch(async () => ({ _text: await resp.text() }));
  fs.writeFileSync(OUT, JSON.stringify({ status, body }, null, 2));
  console.log('status:', status);

  if (body?.data?.__schema) {
    const sch = body.data.__schema;
    const types = sch.types || [];
    console.log(`  queryType: ${sch.queryType?.name}`);
    console.log(`  mutationType: ${sch.mutationType?.name}`);
    const m = types.find((t) => t.name === sch.mutationType?.name);
    if (m?.fields) {
      console.log(`\n  MUTATIONS (${m.fields.length}):`);
      m.fields.forEach((f) => {
        const args = (f.args || []).map((a) => `${a.name}: ${a.type?.ofType?.ofType?.name || a.type?.ofType?.name || a.type?.name}`).join(', ');
        console.log(`    • ${f.name}(${args})`);
      });
    }
    const q = types.find((t) => t.name === sch.queryType?.name);
    if (q?.fields) {
      console.log(`\n  QUERIES (${q.fields.length}):`);
      q.fields.forEach((f) => {
        const args = (f.args || []).map((a) => a.name).join(', ');
        console.log(`    • ${f.name}(${args})`);
      });
    }
  } else {
    console.log('  body:', JSON.stringify(body).slice(0, 1200));
  }

  await ctx.close();
});

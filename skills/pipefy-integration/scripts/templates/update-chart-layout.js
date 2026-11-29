// Utility: update layout of a single chart on dashboards-cubestore.
//
// ARGS JSON: {
//   "pipe_id": "307117441",
//   "chart_id": 367913,
//   "layout": { "x": 18, "y": 0, "w": 12, "h": 18 }
// }

const { test } = require('@playwright/test');
const { launchPipefyContext, ensureLoggedIn } = require('../helpers/browser-context');

const ARGS = JSON.parse(process.env.PIPEFY_ARGS || '{}');
const GRAPHQL = 'https://dashboards-cubestore.pipefy.com/graphql';

test.setTimeout(5 * 60_000);

test('update-chart-layout', async () => {
  if (!ARGS.pipe_id || !ARGS.chart_id || !ARGS.layout) throw new Error('pipe_id + chart_id + layout required');

  const { ctx, page } = await launchPipefyContext();
  await page.goto(`https://app.pipefy.com/pipes/${ARGS.pipe_id}/dashboards`, { waitUntil: 'domcontentloaded' });
  await ensureLoggedIn(page);
  await page.waitForLoadState('networkidle').catch(() => {});

  let authToken = null;
  const waitAuth = new Promise((resolve) => {
    page.on('request', (req) => {
      if (authToken) return;
      if (!/dashboards-cubestore\.pipefy\.com\/graphql/.test(req.url())) return;
      req.allHeaders().then((h) => { if (h.authorization) { authToken = h.authorization; resolve(); } });
    });
    setTimeout(resolve, 10000);
  });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await waitAuth;
  if (!authToken) throw new Error('No auth token captured');

  const apiReq = page.context().request;
  const resp = await apiReq.post(GRAPHQL, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authToken,
      'Origin': 'https://app.pipefy.com',
      'Referer': 'https://app.pipefy.com/',
    },
    data: {
      operationName: 'UpdateChart',
      query: `mutation UpdateChart($id: Int!, $layout: String, $name: String, $vizState: String) {
        updateChart(id: $id, input: {layout: $layout, name: $name, vizState: $vizState}) { success __typename }
      }`,
      variables: {
        id: ARGS.chart_id,
        layout: JSON.stringify(ARGS.layout),
      },
    },
    timeout: 30000,
  });
  const body = await resp.json();
  console.log('status:', resp.status(), 'body:', JSON.stringify(body));

  await ctx.close();
});

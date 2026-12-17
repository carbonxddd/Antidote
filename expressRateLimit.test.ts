import assert from 'node:assert/strict';
import test from 'node:test';
import { createSlidingWindowRateLimiter } from '../src/clinical/rateLimiter';
import { startAntidoteTestServer } from './testServerHelper';

test('Sliding-window limiter blocks over the limit, keeps clients separate, and recovers after the window', () => {
  const limiter = createSlidingWindowRateLimiter({ windowMs: 1000, maxRequests: 3 });
  const t0 = 1_000_000;
  assert.equal(limiter.check('a', t0).allowed, true);
  assert.equal(limiter.check('a', t0 + 100).allowed, true);
  assert.equal(limiter.check('a', t0 + 200).allowed, true);

  const blocked = limiter.check('a', t0 + 300);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);
  assert.ok(blocked.resetAfterSeconds >= 1);

  assert.equal(limiter.check('b', t0 + 300).allowed, true, 'another client must not be affected');
  assert.equal(limiter.check('a', t0 + 1001).allowed, true, 'must recover once the oldest request leaves the window');
});

test('Live /mcp endpoint returns HTTP 429 with Retry-After after the per-minute limit', async () => {
  const server = await startAntidoteTestServer({ forceNew: true });
  try {
    const body = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' });
    const send = () =>
      fetch(`${server.baseUrl}/mcp`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });

    let limit = 0;
    let firstBlockedAt = -1;
    let blocked: Response | null = null;
    for (let i = 1; i <= 80; i++) {
      const res = await send();
      if (i === 1) limit = Number(res.headers.get('x-ratelimit-limit'));
      if (res.status === 429) {
        firstBlockedAt = i;
        blocked = res;
        break;
      }
      assert.equal(res.status, 200, `request ${i} should succeed before the limit`);
    }
    assert.ok(limit > 0, 'X-RateLimit-Limit header must be present');
    assert.equal(firstBlockedAt, limit + 1, 'the first blocked request must be the one after the limit');
    assert.ok(blocked);
    assert.ok(Number(blocked.headers.get('retry-after')) >= 1);
    const json = (await blocked.json()) as { error: { code: number } };
    assert.equal(json.error.code, -32000);
  } finally {
    await server.close();
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

test('cached video supports byte ranges for offline playback and seeking', async () => {
  const handlers = {};
  const source = readFileSync('src/sw-template.js', 'utf8').replace('__ASSETS__', '[]');
  runInNewContext(source, {
    self: { location: { origin: 'https://reader.test' }, registration: { scope: 'https://reader.test/' }, addEventListener: (type, fn) => { handlers[type] = fn; } },
    caches: { open: async () => ({ match: async () => new Response('0123456789', { headers: { 'Content-Type': 'video/mp4' } }) }) },
    URL, Response, Headers,
  });
  for (const [range, status, body, contentRange] of [
    [null, 200, '0123456789', null],
    ['bytes=2-5', 206, '2345', 'bytes 2-5/10'],
    ['bytes=7-', 206, '789', 'bytes 7-9/10'],
    ['bytes=-3', 206, '789', 'bytes 7-9/10'],
    ['bytes=8-99', 206, '89', 'bytes 8-9/10'],
    ['bytes=10-', 416, '', 'bytes */10'],
    ['bytes=5-2', 416, '', 'bytes */10'],
    ['bytes=-0', 416, '', 'bytes */10'],
  ]) {
    let response;
    handlers.fetch({ request: new Request('https://reader.test/media/reader-demo.mp4', { headers: range ? { Range: range } : {} }), respondWith: promise => { response = promise; } });
    const result = await response;
    assert.equal(result.status, status, range);
    assert.equal(result.headers.get('Content-Range'), contentRange, range);
    assert.equal(await result.text(), body, range);
  }
});

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const {resolveGamePath} = require('./runtime.cjs');
const root = path.resolve('game');
test('loads the campaign and versioned modules', () => {
  assert.equal(resolveGamePath(root,'ironvoid://game/'),path.join(root,'mercenary.html'));
  assert.equal(resolveGamePath(root,'ironvoid://game/mercenary.js?v=2'),path.join(root,'mercenary.js'));
  assert.equal(resolveGamePath(root,'ironvoid://game/assets/models/pilot.glb'),path.join(root,'assets','models','pilot.glb'));
});
test('rejects unsafe schemes, hosts and paths', () => {
  for (const url of ['https://game/','ironvoid://evil/','ironvoid://game/C:%5cWindows','ironvoid://game/%2e%2e%2fsecret','ironvoid://game/foo%00bar','ironvoid://game/foo%5cbar','ironvoid://game/abc.']) assert.equal(resolveGamePath(root,url),null,url);
});

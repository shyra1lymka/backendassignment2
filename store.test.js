const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { once } = require('node:events');

test('K-Vault routes and message storage', async t => {
  const dir = fs.mkdtempSync(__dirname + '/test-store-');
  t.after(() => fs.rmSync(dir, { recursive: true }));
  for (const file of ['app.js', 'controllers', 'middleware', 'routes', 'public', 'views']) {
    fs.cpSync(__dirname + '/' + file, dir + '/' + file, { recursive: true });
  }
  fs.mkdirSync(dir + '/data');
  const file = dir + '/data/messages.json';
  fs.writeFileSync(file, '[]');
  const server = require(dir + '/app.js').listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  async function check(url, status, pattern, fields) {
    const options = fields && { method: 'POST', body: new URLSearchParams(fields) };
    const response = await fetch(base + url, options);
    assert.equal(response.status, status, url);
    assert.match(await response.text(), pattern);
  }
  await check('/', 200, /K-Vault/);
  await check('/style.css', 200, /background/);
  await check('/about', 200, /About us/);
  await check('/contact', 200, /method="post"/);
  await check('/missing', 404, /Page not found/);
  await check('/search?q=BTS', 200, /BTS/);
  await check('/search', 400, /Enter/);
  await check('/item/42', 200, /42/);
  await check('/contact', 400, /required/, {name:'Fan'});
  const messages = ['First', 'Second'].map(message => ({name:'Fan', email:'fan@example.com', message}));
  for (const fields of messages) await check('/contact', 201, /saved/, fields);
  assert.deepEqual(JSON.parse(fs.readFileSync(file, 'utf8')), messages);
});

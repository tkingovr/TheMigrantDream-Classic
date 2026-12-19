import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { join, relative, sep } from 'node:path';

const read = path => readFileSync(new URL('../dist/' + path, import.meta.url), 'utf8');
const html = read('index.html');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);

function gameContext() {
  const values = new Map();
  const context = vm.createContext({
    localStorage: {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
      removeItem: key => values.delete(key)
    }
  });
  vm.runInContext('globalThis.window = globalThis', context);
  for (const file of scripts.slice(0, 2)) vm.runInContext(read(file), context, { filename: file });
  return context;
}

test('the distribution contains only the game and resolves every linked asset locally', () => {
  const files = readdirSync('dist', { recursive: true, withFileTypes: true })
    .filter(f => f.isFile()).map(f => relative('dist', join(f.parentPath, f.name)).split(sep).join('/'));
  const links = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(scripts, ['js/data.js', 'js/game.js', 'js/ui.js', 'js/main.js']);
  assert.deepEqual(files.sort(), ['index.html', 'sw.js', ...links].sort());
  for (const icon of JSON.parse(read('manifest.json')).icons) assert.ok(links.includes(icon.src));
  for (const file of [...scripts, 'sw.js']) new vm.Script(read(file), { filename: file });
});

test('each combination of origin and background starts with a location and mentor', () => {
  const { GAME_DATA: data, MigrantManiaGame: Game } = gameContext();
  for (const origin of Object.keys(data.origins)) {
    for (const background of Object.keys(data.backgrounds)) {
      const state = new Game().newGame({ name: 'Sam', origin, background });
      assert.equal(state.money, 50);
      assert.equal(state.day, 1);
      assert.ok(data.locations[state.currentLocation]);
      assert.ok(data.npcs[state.mentorId]?.isMentor, origin);
    }
  }
});

test('a shift pays wages and a new instance restores the saved progress', () => {
  const ctx = gameContext();
  vm.runInContext('Math.random = () => 0.5', ctx);
  const game = new ctx.MigrantManiaGame();
  game.newGame({ name: 'Sam', origin: 'mexico', background: 'worker' });
  const job = game.getAvailableJobs().find(j => j.available && j.pay.min > 0);
  assert.ok(job);
  assert.equal(game.doJob(job.id, job.type).success, true);
  assert.ok(game.state.money > 50);
  game.save();
  const next = new ctx.MigrantManiaGame();
  assert.equal(next.load().money, game.state.money);
  assert.equal(next.state.name, 'Sam');
  next.deleteSave();
  assert.equal(next.hasSave(), false);
});

test('new game, arrival, navigation and continue use the classic interface', async () => {
  const ctx = gameContext();
  function element() {
    const classes = new Set();
    return {
      classList: { add: c => classes.add(c), remove: c => classes.delete(c), contains: c => classes.has(c) },
      style: {}, children: [], dataset: {},
      addEventListener(event, fn) { this['on' + event] = fn; },
      appendChild(child) { this.children.push(child); }
    };
  }
  const ids = new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m => [m[1], element()]));
  const bg = element();
  bg.dataset.bg = 'worker';
  const document = Object.assign(element(), {
    body: element(), createElement: element, querySelector: element,
    getElementById: id => ids.get(id) ?? null,
    querySelectorAll: selector => selector === '.background-btn' ? [bg] : []
  });
  Object.assign(ctx, {
    document, navigator: {}, location: { protocol: 'file:' }, setTimeout() {}, clearTimeout() {},
    console: { log() {}, error(...args) { assert.fail(args.join(' ')); } }
  });
  for (const file of scripts.slice(2)) vm.runInContext(read(file), ctx, { filename: file });
  await document.onDOMContentLoaded();
  assert.equal(ctx.cheat, undefined);
  assert.equal(ctx.debugGame, undefined);
  ids.get('classic-game-btn').onclick();
  assert.ok(ids.get('character-screen').classList.contains('active'));
  ids.get('char-name').value = 'Sam <3 & Jo';
  ids.get('char-origin').value = 'mexico';
  bg.onclick();
  ids.get('start-game-btn').onclick();
  assert.ok(ids.get('menu-screen').classList.contains('active'));
  assert.match(ids.get('modal-text').innerHTML, /Sam &lt;3 &amp; Jo/);
  ids.get('modal-choices').children[0].onclick();
  for (const view of ['work', 'quests', 'inventory', 'menu', 'location']) {
    ctx.ui.handleNavigation(view);
    assert.ok(ids.get('action-area').innerHTML.length > 10);
  }
  ids.get('continue-btn').onclick();
  assert.match(ids.get('narrative-text').textContent, /Welcome back, Sam <3 & Jo/);
});

test('offline cache serves a subdirectory and leaves unrelated caches intact', async () => {
  const scope = 'https://example.org/game/';
  const handlers = {};
  const removed = [];
  let installed, current;
  const old = 'the-migrant-dream/' + scope + '/old';
  const caches = {
    async open(key) {
      current = key;
      return { addAll: urls => { installed = urls; }, match: url => installed.includes(url) && url };
    },
    keys: async () => [old, 'other-site', current],
    delete: key => removed.push(key)
  };
  const self = {
    registration: { scope }, clients: { claim() {} }, skipWaiting() {},
    addEventListener: (name, fn) => { handlers[name] = fn; }
  };
  vm.runInNewContext(read('sw.js'), { self, caches, URL });
  for (const name of ['install', 'activate']) {
    await new Promise(resolve => handlers[name]({ waitUntil: resolve }));
  }
  for (const url of installed) {
    assert.ok(url.startsWith(scope));
    assert.ok(read(url.slice(scope.length)));
  }
  assert.deepEqual(removed, [old]);
  let response;
  handlers.fetch({ request: { method: 'GET', url: scope }, respondWith: r => { response = r; } });
  assert.equal(await response, scope + 'index.html');
});

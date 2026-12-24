const path = require('path'), LANGS = ['es', 'pt', 'fr', 'de', 'ru', 'zh', 'ar', 'hi', 'tl'], curl = require('util').promisify(require('child_process').execFile);
const get = async url => (await curl('curl', ['-fsSL', '-m', '40', url], { maxBuffer: 1 << 26 })).stdout;

require('./kit.cjs').run({
  live: 'https://grace.feynmanstudio.com/', root: path.join(__dirname, '../../..'), pages: ['', 'privacy.html'],
  ignoreLocal: /\/audio\//, // recordings and music live on Cloudflare, not in this repo
  data: async ({ base, ok }) => { for (const l of LANGS) { let why = ''; try { const j = JSON.parse(await get(`${base}lang-${l}.json`)); if (j.language !== l) why = `says it is "${j.language}"`; } catch (e) { why = e.message.split('\n')[0]; } ok(`language file ${l}`, !why, why); } },
  flow: async ({ p, ok, mode }) => {
    const main = p.locator('#main'), action = (t) => p.locator('#main button:visible').filter({ hasText: t }).first(), has = async () => (await main.innerText()).toLowerCase().includes(verse.toLowerCase()), tab = async t => { await p.click(`[data-tab=${t}]`); await p.waitForTimeout(600); };
    ok('Today shows a verse with its reference', /\b\d+:\d+/.test(await main.innerText()));
    const verse = (await p.locator('.verse-ref:visible').first().innerText()).split('·')[0].trim();
    await p.locator('#main [aria-label="Save"]').first().click(); await tab('saved'); ok('Save keeps the verse', await has(), `${verse} not in Saved`);
    await p.reload(); await p.waitForTimeout(2500); await tab('saved'); ok('it is still saved after a reload', await has());
    await tab('library'); ok('Library lists 365 passages', /365/.test(await main.innerText())); await tab('journal'); ok('Journal opens', /journal/i.test(await main.innerText()));
    await tab('feed'); await action(/Reflect/).click(); await p.waitForSelector('#modal[open]'); ok('Reflect opens a question', /\?/.test(await p.innerText('#modal'))); await p.click('#close');
    if (mode === 'live') {
      const m = p.locator('#music'); if (await m.getAttribute('aria-pressed') !== 'true') await m.click();
      const song = await p.request.get('https://grace.feynmanstudio.com/audio/v1/psalm50-quiet-v1.mp3'); ok('the music file is there', song.ok() && (await song.body()).length > 1e6, `HTTP ${song.status()}`);
      await p.waitForTimeout(1500); ok('the music does not give an error', !/unavailable/i.test(await p.innerText('#toast')));
      const heard = p.waitForResponse(r => /\/audio\/v\d+\/(?!psalm50)/.test(r.url()), { timeout: 15000 }).catch(() => null); await action(/Listen/).click(); const r = await heard; ok('Listen loads the recording', r && r.status() < 400, r ? `HTTP ${r.status()}` : 'nothing was requested');
    }
  },
});

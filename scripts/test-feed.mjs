/* Chrome 本地回归。页面请求全部由固定 HTML 响应，不访问抖音或读写真实用户配置。
 * npm install --no-save --package-lock=false playwright-core
 * node scripts/test-feed.mjs ext
 * node scripts/test-feed.mjs user
 */
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
assert.ok(['ext', 'user'].includes(process.argv[2]), '请选择 ext 或 user');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1240, height: 800 } });
const errors = [];
page.on('pageerror', (e) => {
  console.log(e.stack);
  errors.push(String(e));
});
const read = (f) => readFileSync(f, 'utf8');
const manifest = JSON.parse(read('manifest.json'));
const src =
  process.argv[2] === 'ext'
    ? manifest.content_scripts[0].js.map(read).join('\n')
    : read('dist/douyin-clean.user.js');
const html =
  '<!doctype html><html><style>*{margin:0} [data-e2e=slideList], [data-e2e=feed-item],.card, .slider-video,video,.live {position:absolute;inset:0; width:100%;height:100%} [data-e2e=feed-video]{transform:translateY(101%)} button {position:fixed;top:47%;right:5%;width:55px;height:50px;z-index:50} [data-e2e=video-switch-prev-arrow]{top:33%}</style><body><div data-e2e="slideList"></div><button data-e2e="video-switch-next-arrow">next</button><button data-e2e="video-switch-prev-arrow">back</button></body></html>';
await page.route('**/*', (r) => r.fulfill({ contentType: 'text/html', body: html }));
const firstSkip = () => page.waitForFunction(() => auto.length === 1, null, { timeout: 2000 });
const delay = (ms) => page.waitForTimeout(ms);
const check = async (name, want) => {
  let result = await page.evaluate(() => ({
    auto,
    stored: window.returnStorageCalls,
    index,
    diag: __DYC.filter.diag().slice(-8),
    judge: document.documentElement.dataset.dycJudge
  }));
  if (result.auto.length !== want || result.stored !== 0 || errors.length) console.log(result, errors);
  assert.equal(errors.length, 0);
  assert.equal(result.auto.length, want);
  assert.equal(result.stored, 0, '手动返回不应读写本地名单');
  console.log('PASS', name, result.auto, result.stored);
};
async function setup(sequence, mode = 'move', settings = {}, saved = []) {
  await page.goto('https://www.douyin.com/');
  await page.evaluate(
    ({ sequence, mode, settings, saved }) => {
      const root = document.querySelector('[data-e2e=slideList]');
      window.auto = [];
      window.index = 0;
      window.mode = mode;
      window.make = (item, i) => {
        const el = document.createElement('div');
        el.className = 'card';
        el.dataset.e2e = 'feed-video';
        el.dataset.e2eVid = String(10000000 + i);
        el.innerHTML =
          (item === 'prelive' ? '' : '<div class="slider-video"><video></video></div>') +
          (item === 'ad'
            ? '<div aria-label="广告"></div>'
            : item === 'live' || item === 'prelive'
              ? '<div data-e2e="feed-live" class="live">@test</div>'
              : item === 'mini'
                ? '<div data-e2e="feed-live" style="height:189px;width:337px">直播中</div>'
                : item === 'shop'
                  ? '<div class="shop-anchor" style="position:absolute;width:100px;height:80px">购物</div>'
                  : '');
        return el;
      };
      const cards = sequence.map(make);
      root.append(...cards);
      window.go = (i) => {
        if (cards[i]) {
          cards[index].dataset.e2e = 'feed-video';
          index = i;
          cards[i].dataset.e2e = 'feed-active-video';
        }
      };
      go(0);
      window.begin = performance.now();
      document.querySelector('button').onclick = (e) => {
        if (!e.isTrusted) {
          auto.push([index, Math.round(performance.now() - begin)]);
          if (window.mode === 'hold') return;
        }
        go(index + 1);
      };
      document.querySelectorAll('button')[1].onclick = () => go(index - 1);
      window.addEventListener('wheel', (e) => {
        if (window.mode === 'slow') setTimeout(() => go(index + Math.sign(e.deltaY)), 380);
        else go(index + Math.sign(e.deltaY));
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') go(index - 1);
        if (e.key === 'ArrowDown') {
          if (!e.isTrusted) auto.push(['keyboard', Math.round(performance.now() - begin)]);
          go(index + 1);
        }
      });
      const storage = { settings, dyc_noSkipVer: 2, dyc_noSkip: saved };
      window.returnStorageCalls = 0;
      const track = (k) => {
        if (JSON.stringify(k)?.includes('dyc_noSkip')) window.returnStorageCalls++;
      };
      window.GM_addStyle = css => {
        const style = document.createElement('style');
        style.textContent = css;
        document.head.append(style);
      };
      window.GM_getValue = (k, d) => {
        track(k);
        return storage[k.split('.').pop()] ?? d;
      };
      window.GM_setValue = track;
      const area = {
        get: (k, cb) => {
          track(k);
          const data = { ...k, ...storage };
          if (cb) setTimeout(() => cb(data));
          else return Promise.resolve(data);
        },
        set: (k) => {
          track(k);
          return Promise.resolve();
        }
      };
      chrome.storage = { sync: area, local: area, onChanged: { addListener() {} } };
      chrome.runtime = { onMessage: { addListener() {} } };
    },
    { sequence, mode, settings, saved }
  );
  await page.addScriptTag({ content: src });
  await page.mouse.move(400, 300);
}
try {
  // Firefox 截图中的头像上方 AI 入口。真实结构（Firefox DevTools 实测）：
  // .slider-video 内 div.G3RBOn14.ai-douyin-entry[aria-describedby][data-popupid] > svg.qwWZ7wks，
  // 入口自己就是互动栏的弹性项目；另外再挂一个不在 .slider-video 里的同名类，确认不会误伤。
  await setup(['plain'], 'move', { overlay: false });
  await page.waitForFunction(() => window.__DYC?.settingsReady);
  if (process.argv[2] === 'ext') {
    await page.addStyleTag({ content: read('css/content.css') });
  }
  const aiEntry = await page.evaluate(() => {
    const D = window.__DYC;
    const rail = document.createElement('div');
    rail.className = 'rDq18Sjg immersive-player-switch-on';
    document.querySelector('.slider-video').append(rail);
    rail.innerHTML = '<div><div class="G3RBOn14 ai-douyin-entry" aria-describedby="19v63i2" data-popupid="19v63i2"><svg class="qwWZ7wks" width="32" height="32"></svg></div></div>' +
      '<div data-e2e="avatar">头像</div><div data-e2e="follow">关注</div><div data-e2e="video-info">识别画面</div>';
    const nav = document.createElement('div');
    nav.className = 'ai-douyin-entry';
    document.body.append(nav);
    const visible = el => getComputedStyle(el).display !== 'none';
    // 自己被 display:none 或祖先被隐藏时都不占布局
    const rendered = el => el.getClientRects().length > 0;
    const btn = rail.querySelector('.ai-douyin-entry');
    const wrap = btn.parentElement;
    const set = aiEntry => {
      D.settings = D.normalizeSettings({ ...D.settings, uiHide: { aiEntry } });
      D.applySettings();
    };
    const before = visible(btn) && rendered(btn) && rendered(btn.querySelector('svg'));
    set(true);
    const hidden = !visible(btn) && !rendered(btn) && !rendered(btn.querySelector('svg'));
    // 换片 / 重渲染后同一位置重新插入按钮，样式仍然命中
    wrap.innerHTML = '<div class="G3RBOn14 ai-douyin-entry" data-popupid="new"><svg class="qwWZ7wks"></svg></div>';
    const remount = !visible(wrap.firstElementChild) && !rendered(wrap.firstElementChild);
    wrap.append(btn);
    const scoped = !visible(btn) && !rendered(btn) && visible(nav) && visible(rail) && visible(wrap) &&
      [...rail.querySelectorAll('[data-e2e]')].every(visible);
    set(false);
    return { before, hidden, remount, scoped, restored: visible(btn) && rendered(btn) && rendered(btn.querySelector('svg')) };
  });
  for (const [name, ok] of Object.entries(aiEntry)) assert.ok(ok, name);
  await check('avatar AI entry only, remount and restore', 0);
  // 用真实 video 和内存画布流验证暂停/播放，模拟不同顺序的焦点与可见性通知。
  await setup(['plain'], 'move', { quality: false, progress: false });
  await page.waitForFunction(() => window.__DYC?.settingsReady);
  const focusCases = await page.evaluate(async () => {
    const D = window.__DYC;
    const v = document.querySelector('video');
    const canvas = document.createElement('canvas');
    canvas.getContext('2d').fillRect(0, 0, 80, 80);
    v.muted = true;
    v.srcObject = canvas.captureStream(10);
    const play = async () => {
      const p = v.play();
      v.srcObject.getVideoTracks()[0].requestFrame();
      await p;
    };
    let focused = true;
    let hidden = false;
    document.hasFocus = () => focused;
    Object.defineProperty(document, 'hidden', { get: () => hidden });
    const focus = value => {
      focused = value;
      window.dispatchEvent(new Event(value ? 'focus' : 'blur'));
    };
    const hide = value => {
      hidden = value;
      document.dispatchEvent(new Event('visibilitychange'));
    };
    const checks = {};
    const set = (pause, resumeOnFocus) => {
      D.settings = window.__DYC_NORMALIZE({ ...D.settings, pause, resumeOnFocus });
      D.applySettings();
    };
    await play();
    focus(false);
    focus(true);
    checks.defaultOff = v.paused && !D.settings.resumeOnFocus;
    set(true, true);
    focus(false);
    focus(true);
    checks.manualPauseExcluded = v.paused;
    await play();
    focus(false);
    hide(true);
    hide(false);
    checks.visibleWithoutFocus = v.paused;
    focus(true);
    checks.resumed = !v.paused;
    v.pause();
    focus(false);
    focus(true);
    checks.secondManualPause = v.paused;
    await play();
    hide(true);
    focus(false);
    focus(true);
    checks.focusWhileHidden = v.paused;
    hide(false);
    checks.reverseOrder = !v.paused;
    focus(false);
    v.closest('.card').dataset.e2eVid = '123456789';
    focus(true);
    checks.changedCard = v.paused;
    await play();
    focus(false);
    set(false, true);
    checks.dependency = !D.settings.resumeOnFocus;
    set(true, true);
    focus(true);
    checks.cancelled = v.paused;
    await play();
    focus(false);
    await play();
    v.pause();
    focus(true);
    checks.repaused = v.paused;
    set(false, true);
    await play();
    focus(false);
    checks.parentOff = !v.paused;
    focus(true);
    const setMouse = (pauseOnLeave, resumeOnEnter, excludeManualMouse = true) => {
      D.settings = window.__DYC_NORMALIZE({
        ...D.settings, pauseOnLeave, resumeOnEnter, excludeManualMouse
      });
      D.applySettings();
    };
    const move = (inside) => document.documentElement.dispatchEvent(
      new MouseEvent(inside ? 'mouseenter' : 'mouseleave')
    );
    move(false);
    checks.mouseDefaultOff = !v.paused;
    move(true);
    setMouse(true, true);
    move(false);
    checks.leavePauses = v.paused;
    move(true);
    checks.enterResumes = !v.paused;
    v.pause();
    move(false);
    move(true);
    checks.mouseManualExcluded = v.paused;
    setMouse(true, true, false);
    move(false);
    move(true);
    checks.mouseManualAllowed = !v.paused;
    setMouse(true, false);
    move(false);
    move(true);
    checks.mousePauseOnly = v.paused;
    setMouse(false, false);
    D.settings.excludeManualFocus = false;
    set(true, true);
    focus(false);
    focus(true);
    checks.focusManualAllowed = !v.paused;
    D.settings.excludeManualFocus = true;
    setMouse(true, true);
    move(false);
    focus(false);
    focus(true);
    checks.waitForMouse = v.paused;
    move(true);
    checks.bothInside = !v.paused;
    focus(false);
    move(false);
    move(true);
    checks.waitForFocus = v.paused;
    focus(true);
    checks.bothFocused = !v.paused;
    set(true, false);
    move(false);
    focus(false);
    focus(true);
    move(true);
    checks.focusPauseOnlyWins = v.paused;
    set(false, false);
    await play();
    move(false);
    setMouse(false, false);
    move(true);
    checks.mouseCancelled = v.paused;
    setMouse(true, true);
    await play();
    return checks;
  });
  for (const [name, ok] of Object.entries(focusCases)) assert.ok(ok, name);
  const mouseVideo = page.locator('video').first();
  await page.mouse.move(1170, 385);
  assert.equal(await mouseVideo.evaluate(v => v.paused), false, '页面内移动不暂停');
  await page.mouse.move(-12, 250);
  assert.equal(await mouseVideo.evaluate(v => v.paused), true, '移出页面时暂停');
  await page.mouse.move(400, 300);
  assert.equal(await mouseVideo.evaluate(v => v.paused), false, '移回页面时播放');
  await mouseVideo.evaluate(v => v.srcObject.getTracks().forEach(t => t.stop()));
  await check('focus and mouse, manual pause and overlapping events', 0);
  await setup(['ad', 'plain', 'plain']);
  await page.waitForFunction(() => index === 1, null, { timeout: 1500 });
  await page.mouse.wheel(0, -120);
  await delay(930);
  await check('quick wheel back', 1);
  // 离开后反复回看，直到刷新前都应保留这一条。
  await page.keyboard.press('ArrowDown');
  await delay(250);
  await page.keyboard.press('ArrowUp');
  await delay(900);
  assert.equal(await page.evaluate(() => index), 0);
  await check('same ad stays on second return', 1);
  // 换过多张卡片、播放器被重新创建后，同一视频 ID 仍然有效。
  await page.evaluate(() => go(2));
  await delay(350);
  await page.evaluate(() => {
    const original = document.querySelector('.card');
    const replacement = original.cloneNode(true);
    original.replaceWith(replacement);
    document.querySelector('[data-e2e="feed-active-video"]').dataset.e2e = 'feed-video';
    replacement.dataset.e2e = 'feed-active-video';
  });
  await delay(850);
  await check('same video ID after remount', 1);
  await page.reload();
  await setup(['ad', 'plain'], 'move', {}, ['10000000', 'L:test']);
  await firstSkip();
  await check('new page ignores saved ad and live exceptions', 1);
  await setup(['prelive', 'plain']);
  await firstSkip();
  await page.keyboard.press('ArrowUp');
  await delay(800);
  await check('live without media, quick back', 1);
  await page.keyboard.press('ArrowDown');
  await delay(250);
  await page.keyboard.press('ArrowUp');
  await delay(900);
  assert.equal(await page.evaluate(() => index), 0);
  await check('same live stays on second return', 1);
  await setup(['prelive', 'plain']);
  await firstSkip();
  await check('live skipped on fresh page', 1);
  await setup(['ad', 'plain', 'plain'], 'hold');
  await firstSkip();
  await page.evaluate(() => (window.mode = 'slow'));
  await page.mouse.wheel(0, 120);
  await delay(1150);
  await check('manual scroll cancels retry', 1);
  await setup(['plain', 'ad', 'plain', 'plain'], 'slow');
  await page.mouse.wheel(0, 120);
  await page.waitForFunction(
    () => JSON.parse(document.documentElement.dataset.dycJudge || '{}').reason === 'ad',
    null,
    { polling: 5, timeout: 2000 }
  );
  await page.mouse.wheel(0, 120);
  await delay(1200);
  await check('manual scroll at transition', 0);
  await setup(['plain', 'plain']);
  await delay(75);
  await page.evaluate(() => {
    const a = document.querySelector('.card');
    a.insertAdjacentHTML('beforeend', '<div data-e2e="feed-live" class="live">@a</div>');
  });
  await firstSkip();
  await check('late live', 1);
  await setup(['ad', 'live', 'shop', 'plain']);
  await page.waitForFunction(() => index === 3, null, { timeout: 3500 });
  await delay(720);
  await check('consecutive', 3);
  await page.locator('button').last().click();
  await delay(700);
  await check('arrow back', 3);
  await page.keyboard.press('ArrowUp');
  await delay(700);
  await check('return through consecutive auto skips', 3);
  assert.equal(await page.evaluate(() => index), 1);
  await page.keyboard.press('ArrowDown');
  await delay(900);
  assert.equal(await page.evaluate(() => index), 2);
  await check('forward to previously returned item', 3);
  await setup(['mini', 'ad', 'live']);
  await delay(880);
  await check('ignore mini & preloaded', 0);
  await setup(['ad', 'plain'], 'move', { respectBack: false });
  await firstSkip();
  await page.keyboard.press('ArrowUp');
  await delay(850);
  await check('respectBack off', 2);
  await setup(['live', 'plain'], 'move', { live: false });
  await delay(440);
  await check('live off', 0);
  await setup(['ad', 'plain'], 'move', { filter: false });
  await delay(440);
  await check('ad off', 0);
  await setup(['plain', 'plain']);
  await page.evaluate(() => {
    const el = document.querySelector('.card');
    el.removeAttribute('data-e2e-vid');
    el.insertAdjacentHTML('beforeend', '<div data-e2e="feed-live" class="live">@test</div>');
  });
  await page.waitForFunction(() => index === 1, null, { timeout: 1200 });
  await page.evaluate(() => {
    document.querySelector('.live').textContent = '';
  });
  await page.mouse.wheel(0, -120);
  await delay(280);
  await page.evaluate(() => (document.querySelector('.live').textContent = '@test'));
  await delay(700);
  await check('late live author, no ID', 1);
  await page.keyboard.press('ArrowDown');
  await delay(300);
  await page.keyboard.press('ArrowUp');
  await delay(900);
  assert.equal(await page.evaluate(() => index), 0);
  await check('same live slot without ID stays on second return', 1);

  // 复现旧名单里已有主播名、真实卡片无视频 ID 且无 feed-active-video 的场景。
  await setup(['plain', 'plain', 'plain', 'plain'], 'move', {}, ['L:test', '777777777']);
  await page.evaluate(() => {
    const cards = document.querySelectorAll('.card');
    for (const i of [0, 2]) {
      const c = cards[i];
      c.removeAttribute('data-e2e-vid');
      c.innerHTML = '<div data-e2e="feed-live" class="live">@test</div>';
    }
    window.go = (i) => {
      index = i;
      cards.forEach((c, j) => {
        c.dataset.e2e = j % 2 === 0 ? 'feed-item' : j === index ? 'feed-active-video' : 'feed-video';
        c.style.transform = 'translateY(' + (j - index) * 101 + '%)';
      });
    };
    go(0);
  });
  await firstSkip();
  await page.keyboard.press('ArrowUp');
  await delay(850);
  await check('legacy nickname ignored, manual return stays on original live', 1);
  assert.equal(await page.evaluate(() => index), 0);
  await page.keyboard.press('ArrowDown');
  await delay(300);
  await page.keyboard.press('ArrowDown');
  await page.waitForFunction(() => index === 3, null, { timeout: 2500 });
  await check('same host on another live card still skipped', 2);
  await setup(['ad', 'plain', 'plain']);
  await page.waitForFunction(() => index === 1, null, { timeout: 1200 });
  await page.evaluate(() => go(0));
  await delay(900);
  await check('synthetic switch is not manual back', 2);
  await setup(['ad', 'plain'], 'hold');
  await firstSkip();
  await page.evaluate(() => {
    const a = document.querySelector('.card');
    a.dataset.e2eVid = '772000000';
    a.querySelector('[aria-label]').remove();
  });
  await delay(950);
  await check('reuse card same video node', 1);
  await setup(['plain']);
  assert.deepEqual(
    await page.evaluate(() => {
      const D = window.__DYC;
      return [
        '/',
        '/follow',
        '/friend',
        '/jingxuan',
        '/search/x',
        '/root/search/x',
        '/video/1',
        '/user/self'
      ].map((p) => D.routeOf(p).feed);
    }),
    [true, true, true, false, false, false, false, false]
  );
  await page.evaluate(() => {
    document.documentElement.classList.add('dyc-nav-drawer');
    document.body.innerHTML =
      '<div data-e2e="video-detail"><div class="xgplayer"><video></video></div><div data-e2e="comment-list" style="height:500px"></div></div>';
    const v = document.querySelector('video');
    const D = window.__DYC;
    D.route = D.routeOf('/video/1');
    D.overlay.sync(v);
    D.overlay.tick();
    D.progress.attach(v);
  });
  await delay(550);
  assert.deepEqual(
    await page.evaluate(() => [
      window.__DYC.isOverlayVideo(document.querySelector('video')),
      document.documentElement.classList.contains('dyc-cm'),
      document.querySelectorAll('.dyc-progress').length
    ]),
    [false, false, 1]
  );
  await check('route and detail player with drawer', 0);
  if (process.argv[2] === 'user') {
    // 在文档根节点还未生成时安装脚本，并检查 Shadow DOM 面板能真正关闭。
    await page.addInitScript({
      content:
        'window.GM_getValue=(k,d)=>d;window.GM_setValue=()=>{};window.GM_registerMenuCommand=(k,f)=>window.openPanel=f;' +
        src
    });
    await page.goto('https://www.douyin.com/');
    await page.waitForFunction(() => window.__DYC?.settingsReady, null, { timeout: 3000 });
    const panel = page.locator('#dyc-panel-host');
    await page.evaluate(() => window.openPanel());
    await panel.waitFor({ state: 'visible', timeout: 1500 });
    await panel.locator('#uiToggle').click({ timeout: 1500 });
    const ai = panel.locator('[data-ui="aiEntry"]');
    assert.equal(await ai.isChecked(), false);
    await ai.check({ timeout: 1500 });
    await page.waitForFunction(() => document.documentElement.classList.contains('dyc-h-aiEntry'), null, { timeout: 1500 });
    await ai.uncheck({ timeout: 1500 });
    await page.waitForFunction(() => !document.documentElement.classList.contains('dyc-h-aiEntry'), null, { timeout: 1500 });
    console.log('PASS avatar AI panel toggle');
    const pause = panel.locator('[data-key="pause"]');
    const resume = panel.locator('[data-key="resumeOnFocus"]');
    assert.equal(await resume.isChecked(), false);
    await resume.check({ timeout: 1500 });
    await page.waitForFunction(() => window.__DYC.settings.resumeOnFocus, null, { timeout: 1500 });
    await pause.uncheck({ timeout: 1500 });
    assert.equal(await resume.isVisible(), false);
    assert.equal(await resume.isDisabled(), true);
    await pause.check({ timeout: 1500 });
    assert.equal(await resume.isVisible(), true);
    assert.equal(await resume.isEnabled(), true);
    assert.equal(await resume.isChecked(), false);
    const excludeFocus = panel.locator('[data-key="excludeManualFocus"]');
    const leave = panel.locator('[data-key="pauseOnLeave"]');
    const enter = panel.locator('[data-key="resumeOnEnter"]');
    const excludeMouse = panel.locator('[data-key="excludeManualMouse"]');
    assert.equal(await excludeFocus.isDisabled(), true);
    await resume.check({ timeout: 1500 });
    assert.equal(await excludeFocus.isChecked(), true);
    await excludeFocus.uncheck({ timeout: 1500 });
    assert.equal(await enter.isVisible(), false);
    await leave.check({ timeout: 1500 });
    assert.equal(await enter.isChecked(), true);
    assert.equal(await excludeMouse.isChecked(), true);
    assert.equal(await excludeFocus.isChecked(), false);
    await enter.uncheck({ timeout: 1500 });
    assert.equal(await excludeMouse.isDisabled(), true);
    await leave.uncheck({ timeout: 1500 });
    assert.equal(await excludeMouse.isVisible(), false);
    console.log('PASS focus and mouse panel dependency');
    await page.keyboard.press('Escape');
    await panel.waitFor({ state: 'hidden', timeout: 1500 });
    await page.evaluate(() => window.openPanel());
    await page.locator('#dycPanelClose').click({ timeout: 1500 });
    await panel.waitFor({ state: 'hidden', timeout: 1500 });
    assert.deepEqual(errors, []);
    console.log('PASS early startup and panel close');
  }
} finally {
  await browser.close();
}

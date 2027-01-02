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
  // 模拟横屏视频在右侧评论区展开后的窄播放器，验证真实 CSS 层叠和即时切换。
  await page.evaluate(() => {
    const box = document.querySelector('.slider-video');
    box.classList.add('xg-video-container');
    box.style.width = '850px';
    const v = box.querySelector('video');
    Object.defineProperties(v, { videoWidth: { value: 1920 }, videoHeight: { value: 1080 } });
    window.__DYC.settings.uiHide.controls = true;
    window.__DYC.applySettings();
    window.dispatchEvent(new Event('resize'));
  });
  const expectFit = fit => page.waitForFunction(
    value => getComputedStyle(document.querySelector('.slider-video video')).objectFit === value,
    fit, { timeout: 3000 });
  await expectFit('cover');
  await page.evaluate(() => document.body.insertAdjacentHTML('beforeend',
    '<div data-e2e="comment-list" style="position:fixed;right:0;width:360px;height:600px"></div>'));
  await expectFit('contain');
  for (const enabled of [false, true]) {
    await page.evaluate(fitOnComment => {
      const D = window.__DYC;
      D.settings = D.normalizeSettings({ ...D.settings, fitOnComment });
      D.applySettings();
    }, enabled);
    await expectFit(enabled ? 'contain' : 'cover');
  }
  await page.evaluate(() => document.querySelector('[data-e2e="comment-list"]').remove());
  await expectFit('cover');
  console.log('PASS 评论区等比显示、开关切换和关闭恢复');
  await page.evaluate(() => document.querySelector('.card').insertAdjacentHTML('beforeend',
    '<div id="videoSideCard" style="position:absolute;right:0;width:360px;height:600px"><div class="LookModalFrameFast" id="relatedVideoCard"><div data-e2e="comment-list"></div></div></div>'));
  await expectFit('contain');
  for (const title of ['TA的作品', '相关推荐', '合集', '热点', 'AI', '章节']) {
    await page.evaluate(title => {
      document.querySelector('#relatedVideoCard').innerHTML = '<div role="tab" aria-selected="true">' + title + '</div>';
    }, title);
    await delay(240);
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('video')).objectFit), 'contain', title);
  }
  await page.evaluate(() => document.querySelector('#videoSideCard').style.width = '0px');
  await expectFit('cover');
  console.log('PASS side tabs without comment list and collapsed container');
  // 精选弹层保留已关闭的评论框，文案详情、章节、其他侧栏在同一级轮换。
  await page.evaluate(() => {
    const card = document.querySelector('.card');
    card.querySelector('.slider-video').style.width = '880px';
    card.insertAdjacentHTML('beforeend', '<div id="videoSideBar" style="position:absolute;right:0;width:360px;height:100%">详情</div>');
  });
  await expectFit('contain');
  for (const id of ['videoSideBar', 'chapterVideoSideCard', 'newPane']) {
    await page.evaluate(id => {
      const old = document.querySelector('[data-dyc-side-pane]');
      const next = old.cloneNode(false);
      next.removeAttribute('data-dyc-side-pane');
      next.id = id;
      old.style.width = '0px';
      old.after(next);
    }, id);
    await page.waitForFunction(id => window.__DYC.sidePane?.id === id &&
      window.__DYC.sidePane.clientWidth > 0 && document.querySelectorAll('[data-dyc-side-pane]').length === 1,
      id, { timeout: 2000 });
    await expectFit('contain');
  }
  await page.evaluate(() => document.querySelector('#newPane').style.inset = '0 auto auto 0');
  await expectFit('cover');
  console.log('PASS caption detail, chapter, unknown sibling and non-panel overlay');


  await setup(['plain'], 'move', { overlay: false });
  await page.waitForFunction(() => window.__DYC?.settingsReady);
  if (process.argv[2] === 'ext') await page.addStyleTag({ content: read('css/content.css') });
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
  await setup(['plain'], 'move', { quality: false, progress: false, pause: false });
  await page.waitForFunction(() => window.__DYC?.settingsReady);
  if (process.argv[2] === 'ext') await page.addStyleTag({ content: read('css/content.css') });
  const atmosphere = await page.evaluate(async () => {
    const D = window.__DYC;
    const v = document.querySelector('video');
    document.querySelector('[data-e2e=slideList]').classList.add('recommend-slidelist');
    const source = document.createElement('canvas');
    source.width = 3840;
    source.height = 2160;
    const c = source.getContext('2d');
    c.fillStyle = '#fa2010';
    c.fillRect(0, 0, source.width, source.height);
    v.muted = true;
    v.srcObject = source.captureStream(0);
    const track = v.srcObject.getVideoTracks()[0];
    const play = v.play();
    track.requestFrame();
    await play;
    let focus = true;
    document.hasFocus = () => focus;
    const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
    const set = (ambient, opts = {}) => {
      D.settings = D.normalizeSettings({ ...D.settings, ambient, atmosphere: { fps: 12, ...opts } });
      D.applySettings();
    };
    const count = () => document.querySelectorAll('.dyc-ambient-layer').length;
    const disabled = !count();
    document.body.insertAdjacentHTML('beforeend', '<div id="douyin-header" style="position:relative;margin-left:160px"><header style="height:60px"></header><div style="position:absolute;inset:0 0 auto;height:8px;background:linear-gradient(#0009,transparent)"></div></div>');
    const card = v.closest('.card');
    card.style.borderRadius = '16px';
    card.classList.add('xgplayer');
    document.head.insertAdjacentHTML('beforeend', '<style>.card.xgplayer .xgplayer-controls{background-image:linear-gradient(black,black)!important}</style>');
    card.insertAdjacentHTML('beforeend', '<xg-controls class="xgplayer-controls" style="position:absolute;bottom:0;width:100%;height:48px;background:black"><div class="xgplayer-progress"></div></xg-controls><div id="videoSideCard" style="position:absolute;right:0;width:360px;height:600px"><div id="relatedVideoCard">TA的作品</div></div>');
    card.insertAdjacentHTML('beforeend', '<div class="xgplayer-video-info-wrap fullscreen no-video-info-mask" style="height:16px;background-image:linear-gradient(black,transparent)"><div class="video-info-mask" style="background:linear-gradient(black,transparent)"></div></div>');
    const mask = card.querySelector('.video-info-mask');
    const root = document.documentElement;
    root.classList.remove('dyc-ui-on');
    const square = getComputedStyle(card).borderRadius === '0px';
    const noGradient = () => getComputedStyle(mask.parentElement).backgroundImage === 'none';
    const hiddenMask = getComputedStyle(mask).display === 'none' && noGradient();
    root.classList.add('dyc-ui-on');
    const restoredMask = getComputedStyle(mask).display !== 'none' && !noGradient();
    const original = CanvasRenderingContext2D.prototype.drawImage;
    const crops = {};
    let draws = 0;
    CanvasRenderingContext2D.prototype.drawImage = function(img, ...args) {
      if (img === v) draws++;
      const type = this.canvas.parentElement?.dataset.dycAmbient;
      if (type && args.length === 8) crops[type] = args.slice(0, 4);
      return original.call(this, img, ...args);
    };
    set(true);
    await delay(150);
    root.classList.add('dyc-ui-on');
    const ambientMask = noGradient() && getComputedStyle(mask).display === 'none';
    const layer = document.querySelector('[data-dyc-ambient="bars"] canvas');
    const controls = card.querySelector('.xgplayer-controls');
    const right = card.querySelector('#videoSideCard');
    const originalBar = controls.dataset.dycAmbient === 'controls' &&
      getComputedStyle(controls).backgroundImage === 'none' &&
      getComputedStyle(controls).backgroundColor === 'rgba(0, 0, 0, 0)' &&
      getComputedStyle(controls.querySelector('canvas')).pointerEvents === 'none';
    const works = right.dataset.dycAmbient === 'comments' && !!right.querySelector('canvas');
    // 切换到 AI 标签时动态挂载三层深色背景，不影响回答高亮及侧栏外的相同组件。
    const aiHost = right.querySelector('#relatedVideoCard');
    aiHost.innerHTML = '<div style="background:black"><div class="flower-chatbot-sidecard" style="background:black"><section class="flower-chat-panel" style="background:black"><mark style="background:yellow">重点</mark><div class="douyin-chat-input-container" style="background:black"></div></section></div></div>';
    const bg = el => getComputedStyle(el).backgroundColor;
    const inputBox = document.createElement('div');
    inputBox.className = 'comment-input-inner-container';
    inputBox.style.background = 'black';
    inputBox.innerHTML = '<input>';
    right.append(inputBox);
    const switcher = document.createElement('div');
    switcher.className = 'recommend-out-switch-btn';
    switcher.innerHTML = '<div class="xgplayer-playswitch-tab" style="background:black"></div>';
    const arrow = switcher.firstElementChild;
    const surround = document.querySelector('[data-dyc-ambient="surround"]');
    surround.append(switcher);
    const tint = bg(inputBox);
    const tinted = tint.startsWith('rgba(') && bg(arrow) === tint;
    inputBox.firstChild.focus();
    const focusedInput = bg(inputBox) !== tint;
    inputBox.firstChild.blur();
    const routeHost = surround.parentElement;
    routeHost.classList.add('parent-route-container');
    routeHost.prepend(switcher);
    const movedArrow = bg(arrow) === tint;
    const originalAI = aiHost.firstElementChild.cloneNode(true);
    document.body.appendChild(originalAI);
    const aiPanel = aiHost.querySelector('section');
    const aiPaint = [aiPanel, aiPanel.parentElement, aiHost.firstElementChild].every(el => bg(el) === 'rgba(0, 0, 0, 0)') &&
      bg(aiPanel.querySelector('mark')) === 'rgb(255, 255, 0)' &&
      bg(aiPanel.lastElementChild).startsWith('rgba(') && bg(originalAI.querySelector('section')) === 'rgb(0, 0, 0)';
    originalAI.remove();
    const pixel = layer.getContext('2d').getImageData(24, 14, 1, 1).data;
    const colored = pixel[0] > pixel[1] + 20 && layer.width === 48 && layer.height === 28;
    document.documentElement.classList.add('dyc-nav-drawer');
    const top = document.querySelector('header canvas').getBoundingClientRect();
    const shadow = document.querySelector('#douyin-header header + div');
    const rect = shadow.getBoundingClientRect();
    const fullTop = rect.left === 0 && rect.right === innerWidth && rect.height === 8 &&
      getComputedStyle(shadow).pointerEvents === 'none' && top.left === 0 && top.right === innerWidth && document.querySelector('header').getBoundingClientRect().left === 160;
    const push = setInterval(() => { c.fillRect(0, 0, 4, 4); track.requestFrame(); }, 65);
    await delay(1000);
    const viewportCrop = Math.abs(crops.top[3] - 28 * 60 / innerHeight) < .01 &&
      Math.abs(crops.top[2] - 48) < .01 && crops.bars[3] > crops.top[3];
    const limited = draws >= 2 && draws <= 4 && v.videoWidth === 3840;
    focus = false;
    window.dispatchEvent(new Event('blur'));
    const before = draws;
    await delay(420);
    const frozen = draws === before;
    focus = true;
    window.dispatchEvent(new Event('focus'));
    const resumed = draws > before;
    const classicDefault = D.settings.atmosphere.mode === 'classic';
    let paints = 0;
    const counted = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function(img, ...args) {
      if (this.canvas === layer) paints++;
      return counted.call(this, img, ...args);
    };
    // 经典过渡需要真实色差。交替改变缩略图的左半边，避免触发静止减绘。
    let shade = false;
    const varying = setInterval(() => {
      c.fillStyle = (shade = !shade) ? '#c82310' : '#fa2010';
      c.fillRect(0, 0, 1920, 2160);
      track.requestFrame();
    }, 280);
    const startReads = draws;
    const startPaints = paints;
    const fadeDeadline = performance.now() + 1600;
    while (paints === startPaints && performance.now() < fadeDeadline) await delay(35);
    // 同一样本间由上一层淡出，主画布不再按屏幕刷新率重绘。
    clearInterval(varying);
    c.fillStyle = '#fa2010';
    c.fillRect(0, 0, 3840, 2160);
    track.requestFrame();
    const previous = layer.nextElementSibling;
    const fade = previous?.getAnimations()[0];
    const classicSmooth = previous?.matches('canvas.dyc-ambient-layer') &&
      fade?.effect.getTiming().duration > 300 && fade.effect.getTiming().easing.startsWith('steps') &&
      fade.effect.getKeyframes().map(k => k.opacity).join() === '1,0' &&
      draws > startReads && paints - startPaints === draws - startReads;
    if (!classicSmooth) throw Error(JSON.stringify({ duration: fade?.effect.getTiming().duration, reads: draws-startReads, paints: paints-startPaints, fps: D.ambient.sampleRate(), connected: layer.isConnected, previous: previous?.className }));
    // 用同一条 4K 流模拟掉帧和恢复，不依赖测试机负载或真实等待时间。
    let now = performance.now(), total = 0, dropped = 0;
    const rates = [];
    try {
      performance.now = () => now;
      Object.defineProperty(v, 'currentTime', { configurable: true, get: () => now / 1000 });
      v.getVideoPlaybackQuality = () => ({ totalVideoFrames: total, droppedVideoFrames: dropped });
      const proto = CanvasRenderingContext2D.prototype;
      const readPixels = proto.getImageData;
      const pixels = new Uint8ClampedArray(48 * 28 * 4);
      let scans = 0;
      try {
        proto.getImageData = () => { scans++; return { data: pixels }; };
        Object.defineProperty(v, 'videoWidth', { configurable: true, value: 1280 });
        set(true, { fps: 6 });
        D.ambient.sync(v);
        const show = value => {
          pixels.fill(value);
          now += 150;
          window.dispatchEvent(new Event('focus'));
        };
        for (let i = 0; i < 10; i++) show(90);
        const idlePaints = paints;
        show(90);
        show(255);
        if (!scans || paints !== idlePaints) throw Error('静止或单帧白闪仍然重绘');
        show(255);
        if (paints !== idlePaints + 1) throw Error('持续白场未及时恢复');
        proto.getImageData = () => { throw new DOMException('tainted', 'SecurityError'); };
        show(60);
        if (paints !== idlePaints + 2) throw Error('受限画布没有恢复普通采样');
      } finally {
        delete v.videoWidth;
        proto.getImageData = readPixels;
      }
      set(true, { fps: 8 });
      D.ambient.sync(v);
      for (const lost of [4, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]) {
        now += 2100;
        total += 60;
        dropped += lost;
        if (rates.length === 6) {
          focus = false;
          D.ambient.sync(v);
          if (D.ambient.sampleRate()) throw Error('失焦时不应试探恢复取色');
          focus = true;
        }
        D.ambient.sync(v);
        window.dispatchEvent(new Event('focus'));
        rates.push(D.ambient.sampleRate());
      }
    } finally {
      delete performance.now;
      delete v.currentTime;
      delete v.getVideoPlaybackQuality;
    }
    if (rates.join() !== '2,1,0,0,0,0,1,1,1,2,2,2,3') throw Error('取色降频和恢复 ' + rates);
    set(true, { mode: 'flow', fps: 2, animationFps: 120 });
    if (previous?.isConnected) throw Error('切换流动模式后残留经典过渡画布');
    // 在相邻取样之间验证多次独立绘制及像素变化，慢机器上不依赖固定的计时窗口。
    const flowPixels = () => layer.getContext('2d').getImageData(0, 0, 48, 28).data;
    let reads = draws, rendered = paints, startPixels, interpolated = false;
    const deadline = performance.now() + 2500;
    while (!interpolated && performance.now() < deadline) {
      await new Promise(requestAnimationFrame);
      if (draws !== reads) {
        reads = draws;
        rendered = paints;
        startPixels = flowPixels();
      } else if (startPixels && paints > rendered + 1) {
        interpolated = flowPixels().some((value, index) => Math.abs(value - startPixels[index]) > 2);
      }
    }
    focus = false;
    window.dispatchEvent(new Event('blur'));
    const stopped = paints;
    await delay(120);
    const flowFrozen = paints === stopped;
    focus = true;
    window.dispatchEvent(new Event('focus'));
    clearInterval(push);
    v.pause();
    await delay(80);
    const idle = paints;
    await delay(100);
    const flowPaused = paints === idle;
    CanvasRenderingContext2D.prototype.drawImage = counted;
    set(true, { vivid: false });
    await delay(160);
    const normal = layer.getContext('2d').getImageData(24, 14, 1, 1).data;
    const vivid = pixel[0] > normal[0] + 15;
    set(true, { controls: false });
    const barOff = !controls.querySelector('canvas') && getComputedStyle(controls).backgroundColor === 'rgb(0, 0, 0)' && !!right.querySelector('canvas');
    set(true, { surround: false });
    const arrowOff = bg(arrow) === 'rgb(0, 0, 0)' && bg(inputBox) === tint;
    set(true, { comments: false, top: false });
    const inputOff = bg(inputBox) === 'rgb(0, 0, 0)' && bg(arrow) === tint;
    switcher.remove();
    inputBox.remove();
    routeHost.classList.remove('parent-route-container');
    const aiRestored = [aiPanel, aiPanel.parentElement, aiHost.firstElementChild, aiPanel.lastElementChild]
      .every(el => bg(el) === 'rgb(0, 0, 0)');
    const sideOff = !right.querySelector('canvas') && !!controls.querySelector('canvas');
    const scoped = shadow.getBoundingClientRect().left === 160 && !document.querySelector('header canvas') && !!document.querySelector('[data-dyc-ambient="bars"]');
    await delay(150);
    const pausedDraws = draws;
    await delay(410);
    const paused = pausedDraws === draws;
    set(true);
    await delay(150);
    right.style.width = '0px';
    await delay(90);
    right.style.width = '360px';
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const commentFirstPaint = right.querySelector('canvas')?.style.visibility === '';
    right.style.width = '0px';
    card.insertAdjacentHTML('beforeend', '<div id="videoSideBar" style="position:absolute;right:0;width:360px;height:100%">详情</div>');
    set(true);
    await delay(450);
    const detail = card.querySelector('#videoSideBar');
    const detailPaint = detail.dataset.dycAmbient === 'comments' && !right.querySelector('canvas') &&
      detail.querySelector('canvas')?.style.visibility === '';
    set(true, { comments: false });
    const detailOff = !detail.querySelector('canvas');
    set(true);
    detail.style.width = '0px';
    right.style.width = '360px';
    await delay(350);
    right.style.opacity = '0';
    card.insertAdjacentHTML('beforeend', '<div id="chapterVideoSideCard" style="position:absolute;right:0;width:360px;height:100%">章节要点</div>');
    const chapter = card.querySelector('#chapterVideoSideCard');
    await delay(450);
    const upperPane = D.sidePane === chapter && !!chapter.querySelector('canvas') && !right.querySelector('canvas');
    right.style.opacity = '1';
    await delay(300);
    const stackedPane = D.sidePane === chapter;
    chapter.style.width = '0px';
    await delay(350);
    const restoredPane = D.sidePane === right && !!right.querySelector('canvas') && !chapter.querySelector('canvas');
    const nav = document.createElement('div');
    nav.id = 'douyin-navigation';
    nav.innerHTML = '<div><div class="tab-recommend"><a>推荐</a></div><div></div><div class="tab-me"><a>我的</a></div></div><div style="background:black"><div data-e2e="nav-compliance-summary">备案</div><div>工具</div></div>';
    document.body.append(nav);
    const oldNav = D.settings.nav;
    const summary = nav.querySelector('[data-e2e="nav-compliance-summary"]');
    const show = el => !el.closest('[data-dyc-nav-hide]');
    D.settings.nav = D.normalizeSettings({ nav: { mode: 'drawer', keep: ['推荐'] } }).nav;
    set(true);
    const fullDrawer = show(summary) && show(nav.querySelector('.tab-me')) &&
      bg(summary.parentElement) === 'rgba(0, 0, 0, 0)' && !!nav.querySelector('canvas');
    D.settings.nav.drawerKeep = ['我的', '底部工具栏'];
    set(true, { side: false });
    const filtered = !show(nav.querySelector('.tab-me').previousElementSibling) && !show(summary) && show(summary.nextElementSibling) && show(nav.querySelector('.tab-me')) &&
      !show(nav.querySelector('.tab-recommend')) && bg(summary.parentElement) === 'rgb(0, 0, 0)' &&
      !!document.querySelector('.dyc-nav-zone');
    nav.querySelector('.tab-recommend').replaceWith(nav.querySelector('.tab-recommend').cloneNode(true));
    nav.querySelector('.tab-recommend').removeAttribute('data-dyc-nav-hide');
    await delay(120);
    const remounted = !show(nav.querySelector('.tab-recommend'));
    D.settings.nav.mode = 'off';
    D.nav.apply();
    const navOff = show(summary) && show(nav.querySelector('.tab-recommend')) && !document.querySelector('.dyc-nav-zone');
    D.settings.nav = oldNav;
    nav.remove();
    const drawer = document.createElement('aside');
    drawer.style.cssText = 'position:fixed;right:0;top:56px;width:356px;height:600px';
    drawer.innerHTML = '<div style="background:black"><div data-e2e="im-dialog" style="background:black"><div class="imContainer" style="background:black"><div class="StackLayoutpagespageRoot" style="background:black"><div class="StackLayoutStackTitleBartitleBar" style="background:black"><input style="background:white"></div></div></div></div></div>';
    document.body.append(drawer);
    const surfaces = [...drawer.querySelectorAll('div')];
    drawer.style.display = 'none';
    const dialogShell = drawer.firstElementChild;
    dialogShell.remove();
    D.ambient.sync(v);
    await delay(100);
    drawer.append(dialogShell);
    drawer.style.display = '';
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const firstPaint = drawer.querySelector('canvas')?.style.visibility === '';
    set(true, { comments: false });
    await delay(350);
    const messages = drawer.dataset.dycAmbient === 'messages' && drawer.querySelector('canvas')?.style.visibility === '' &&
      surfaces.every(el => bg(el) === 'rgba(0, 0, 0, 0)') && bg(drawer.querySelector('input')) === 'rgb(255, 255, 255)';
    const list = document.createElement('div');
    list.className = 'StackLayoutStackLayoutV2stackLayer';
    const page = drawer.querySelector('.StackLayoutpagespageRoot');
    page.replaceWith(list);
    list.append(page);
    const chat = list.cloneNode(true);
    const info = list.cloneNode(true);
    list.after(chat, info);
    const visible = el => getComputedStyle(el.querySelector('input')).visibility === 'visible';
    const stackedMessages = !visible(list) && !visible(chat) && visible(info);
    info.remove();
    const thread = document.createElement('div');
    thread.className = 'messageMessageListlist';
    const empty = '<div class="messageMessageBoxstackLayoutHideAvatar"></div>';
    const own = '<div class="messageMessageBoxcontentBox messageMessageBoxisFromMe">';
    thread.innerHTML = own + empty + '</div><div class="messageMessageBoxcontentBox">' + empty + '</div>' +
      own + '<span><span class="commonIMAvataravatarContainer"><img></span></span></div>';
    chat.append(thread);
    const originalAvatar = thread.querySelector('img');
    originalAvatar.src = source.toDataURL();
    await originalAvatar.decode();
    await delay(60);
    const mineOnly = thread.querySelectorAll('.dyc-im-avatar').length === 1 &&
      !!thread.firstElementChild.querySelector('.dyc-im-avatar');
    thread.firstElementChild.classList.remove('messageMessageBoxisFromMe');
    await delay(40);
    const recycled = !thread.querySelector('.dyc-im-avatar');
    thread.firstElementChild.classList.add('messageMessageBoxisFromMe');
    const chatOnly = !visible(list) && visible(chat) && getComputedStyle(list).pointerEvents === 'none';
    chat.remove();
    const listBack = visible(list);
    list.after(chat);
    await delay(50);
    const avatarBack = !!thread.querySelector('.dyc-im-avatar');
    set(true, { messages: false });
    const stackOff = !thread.querySelector('.dyc-im-avatar') && visible(list) && visible(chat);
    const messagesOff = !drawer.querySelector('canvas') && surfaces.every(el => bg(el) === 'rgb(0, 0, 0)');
    set(true);
    for (const path of ['/im', '/message', '/follow', '/following', '/friend', '/jingxuan', '/channel', '/hot', '/discover',
      '/root/search/q', '/aisearch', '/user/x', '/video/1', '/mix/2', '/vs', '/playlet', '/?modal_id=1',
      '/?recommend=1&modal_id=2', '/?recommend=0', '/live']) {
      history.replaceState(null, '', path);
      D.route = D.routeOf(location.pathname, path === '/live' ? 'live.douyin.com' : 'www.douyin.com');
      window.dispatchEvent(new Event('popstate'));
      if (count()) throw Error('跳转未清除 ' + path);
      set(true, { feed: true, follow: true, search: true, live: true });
      if (count()) throw Error('非推荐页仍有背景 ' + path);
      history.replaceState(null, '', '/?recommend=1&from_nav=1');
      D.route = D.routeOf('/');
      window.dispatchEvent(new Event('popstate'));
      D.ambient.sync(v);
      if (!drawer.querySelector('canvas')) throw Error('返回推荐页未恢复');
    }
    history.replaceState(null, '', '/?recommend=1&modal_id=3');
    const modal = document.createElement('div');
    modal.dataset.e2e = 'modal-video-container';
    modal.style.cssText = 'position:fixed;inset:0;z-index:1000';
    modal.innerHTML = '<div class="slidelist" style="height:100%"><div data-e2e="feed-active-video" class="slider-video"><div class="xg-video-container" style="width:500px;height:400px"><video muted style="width:500px;height:400px"></video></div><xg-controls style="display:block;height:36px"></xg-controls></div><div id="layoutSideCard"></div></div>';
    const host = document.createElement('div');
    host.innerHTML = '<div><div><svg></svg></div><div><div><div><input data-e2e="searchbar-input"></div></div></div></div><div></div>';
    const close = host.firstChild.firstChild;
    const search = host.querySelector('input');
    const field = search.parentElement.parentElement;
    const topVisible = () => [close, field].every(el => {
      for (const a of el.getAnimations()) a.finish();
      return getComputedStyle(el).opacity === '1' && getComputedStyle(el).pointerEvents === 'auto';
    });
    host.append(modal);
    document.body.append(host);
    const share = modal.querySelector('video');
    share.muted = true;
    share.srcObject = v.srcObject;
    const playShared = share.play();
    track.requestFrame();
    await playShared;
    share.pause();
    D.ambient.sync(v);
    const arrows = document.createElement('div');
    arrows.className = 'xgplayer-playswitch';
    arrows.innerHTML = '<button data-e2e="video-switch-prev-arrow"></button><button data-e2e="video-switch-next-arrow"></button>';
    modal.querySelector('.slider-video').append(arrows);
    root.classList.remove('dyc-ui-on');
    const plainModal = topVisible() && !count() && getComputedStyle(arrows).opacity === '1';
    const im = drawer.cloneNode(true);
    im.querySelectorAll('canvas').forEach(el => el.remove());
    modal.querySelector('#layoutSideCard').append(im);
    D.ambient.sync(v);
    await delay(250);
    const cornerHidden = [close, field].every(el => getComputedStyle(el).opacity === '0') &&
      getComputedStyle(search).pointerEvents === 'none';
    search.focus();
    const searchActive = topVisible();
    search.blur();
    const arrowsHidden = getComputedStyle(arrows).opacity === '0' &&
      [...arrows.children].every(el => getComputedStyle(el).pointerEvents === 'none');
    root.classList.add('dyc-ui-on');
    // 同步结束淡入，避免后台暂停视频的自检在断言前收回浮层。
    for (const animation of arrows.getAnimations()) animation.finish();
    const arrowsShown = topVisible() && getComputedStyle(arrows).opacity === '1' &&
      [...arrows.children].every(el => getComputedStyle(el).pointerEvents === 'auto');
    root.classList.add('dyc-h-arrows');
    const arrowsDisabled = getComputedStyle(arrows).display === 'none';
    root.classList.remove('dyc-h-arrows');
    const sharedVideo = share.parentElement.dataset.dycAmbient === 'bars' &&
      share.parentElement.querySelector('canvas')?.style.visibility === '' &&
      im.dataset.dycAmbient === 'messages' && modal.querySelector('.slidelist').dataset.dycAmbient === 'surround' &&
      !drawer.querySelector('canvas') && !card.querySelector('canvas') && !document.querySelector('header canvas');
    const mounted = share.parentElement.querySelector('canvas');
    D.ambient.onNavigate();
    if (!mounted?.isConnected) throw Error('重复路由通知拆掉了好友视频背景');
    set(true, { friendVideo: false });
    const sharedOff = !count();
    // 翻页按钮随好友会话标记，不能依赖氛围开关。复用弹层时要收回标记。
    if (!modal.hasAttribute('data-dyc-friend-modal')) throw Error('关闭好友氛围后丢失翻页按钮标记');
    const sideCard = im.parentElement;
    im.remove();
    D.syncFriendHead();
    if (modal.hasAttribute('data-dyc-friend-modal')) throw Error('普通弹层残留好友标记');
    sideCard.append(im);
    D.syncFriendHead();
    if (!modal.hasAttribute('data-dyc-friend-modal')) throw Error('好友标记未恢复');
    set(true, { messages: false });
    D.ambient.sync(v);
    const sharedNoChat = !im.querySelector('canvas') && !!share.parentElement.querySelector('canvas');
    host.remove();
    history.replaceState(null, '', '/?recommend=1');
    set(true);
    D.ambient.sync(v);
    const backToFeed = !modal.querySelector('canvas') && !!drawer.querySelector('canvas');
    // 地址先变，弹层外框、播放器、私信侧栏和可解码视频依次到达。
    // 从此处开始不手动 sync，确保第一帧无需等待主控的秒级自检。
    const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
    const color = el => {
      const canvas = el?.querySelector('canvas.dyc-ambient-layer');
      if (!canvas?.isConnected || getComputedStyle(canvas).visibility !== 'visible') return null;
      return canvas.getContext('2d').getImageData(24, 14, 1, 1).data;
    };
    await delay(100);
    const feedBox = v.parentElement;
    const feedTint = color(feedBox);
    if (!feedTint || feedTint[0] <= feedTint[2]) throw Error('推荐页没有红色样本');
    const box = share.parentElement;
    share.remove();
    im.remove();
    sideCard.remove();
    const preview = document.createElement('div');
    preview.className = 'MessageItemShareAwemecontainer';
    drawer.querySelector('[data-e2e="im-dialog"]').append(preview);
    preview.click();
    const shell = modal.cloneNode(false);
    document.body.append(shell);
    await nextFrame();
    if (!shell.querySelector('.dyc-previous-color')) throw Error('分享空壳没有沿用上一帧');
    if (!getComputedStyle(shell).backgroundImage.includes('linear-gradient')) throw Error('私信地址变化前空弹层闪黑');
    shell.remove();
    preview.remove();
    history.replaceState(null, '', '/?recommend=1&modal_id=4');
    await nextFrame();
    if (!color(feedBox)) throw Error('弹层尚未出现就清空底页');
    document.body.append(host);
    await nextFrame();
    await nextFrame();
    const warm = color(box);
    if (!warm || warm[0] <= warm[2] || !color(modal.querySelector('.slidelist'))) {
      throw Error('弹层初始底色未沿用推荐页');
    }
    const cold = share.cloneNode(false);
    box.prepend(cold);
    modal.querySelector('.slidelist').append(sideCard);
    const until = performance.now() + 1150;
    while (performance.now() < until) {
      await nextFrame();
      if (performance.now() > until - 800 && !im.isConnected) sideCard.append(im);
      const rgb = color(box);
      if (!rgb || rgb[0] <= rgb[2]) throw Error('等待视频期间背景闪黑');
    }
    if (root.classList.contains('dyc-opening-share')) throw Error('正常背景未接管临时底色');
    const blue = document.createElement('canvas');
    blue.width = 320;
    blue.height = 240;
    const paintBlue = blue.getContext('2d');
    paintBlue.fillStyle = '#1030ff';
    paintBlue.fillRect(0, 0, 320, 240);
    cold.muted = true;
    cold.srcObject = blue.captureStream(0);
    const playing = cold.play();
    cold.srcObject.getVideoTracks()[0].requestFrame();
    await playing;
    await nextFrame();
    await nextFrame();
    const fresh = color(box);
    if (!fresh || fresh[2] <= fresh[0]) throw Error('首帧解码后未接管过渡色');
    cold.pause();
    const saved = box.querySelector('canvas');
    saved.remove();
    await nextFrame();
    await nextFrame();
    if (!color(box) || saved.isConnected) throw Error('播放器重建后未恢复背景');
    cold.srcObject.getTracks().forEach(t => t.stop());
    host.remove();
    history.replaceState(null, '', '/?recommend=1');
    await nextFrame();
    await nextFrame();
    if (modal.querySelector('canvas') || !color(feedBox)) throw Error('退出好友视频后底色未恢复');
    // 抖音换片先切活动卡片标记，旧视频仍在屏内，新视频尚未解码且位于屏外。
    const incoming = document.createElement('div');
    incoming.className = 'card';
    incoming.innerHTML = '<div class="slider-video"><video muted></video></div>';
    incoming.style.transform = 'translateY(110%)';
    card.after(incoming);
    card.dataset.e2e = 'feed-video';
    incoming.dataset.e2e = 'feed-active-video';
    await nextFrame();
    await nextFrame();
    const incomingBox = incoming.firstElementChild;
    if (!color(incomingBox) || !color(feedBox)) throw Error('滑动交接时有卡片缺少底色');
    incoming.style.transform = '';
    await delay(550);
    if (color(feedBox) || !color(incomingBox)) throw Error('滑出后未正确交接背景');
    incoming.dataset.e2e = 'feed-video';
    card.dataset.e2e = 'feed-active-video';
    await nextFrame();
    await nextFrame();
    incoming.remove();
    if (!color(feedBox)) throw Error('反向切回推荐视频时缺少底色');
    // 图文使用隐藏的计时视频。预加载图和模糊背景不应参与取色。
    const gallery = document.createElement('div');
    gallery.className = 'focusPanel';
    gallery.style.cssText = 'position:absolute;inset:0;overflow:hidden';
    const trackBox = document.createElement('div');
    trackBox.style.cssText = 'display:flex;height:100%';
    gallery.append(trackBox);
    card.append(gallery);
    v.style.display = 'none';
    const photos = [];
    for (const color of ['red', 'blue']) {
      const slide = document.createElement('div');
      slide.className = 'dySwiperSlide';
      slide.style.cssText = 'flex:0 0 100%;height:100%';
      trackBox.append(slide);
      const img = new Image();
      img.style.cssText = 'width:300px;height:300px';
      img.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="' + color + '"/></svg>');
      const blur = img.cloneNode();
      blur.style.filter = 'blur(60px)';
      slide.append(blur, img);
      photos.push(img);
      await img.decode();
    }
    const picks = [];
    CanvasRenderingContext2D.prototype.drawImage = function(img, ...args) {
      if (img instanceof HTMLImageElement) picks.push(photos.indexOf(img));
      return original.call(this, img, ...args);
    };
    D.ambient.stop();
    D.ambient.sync(null);
    D.ambient.sync(v);
    trackBox.style.transform = 'translateX(-100%)';
    trackBox.dispatchEvent(new TransitionEvent('transitionend', { propertyName: 'transform', bubbles: true }));
    const galleryColors = picks.join() === '0,1' && !!photos[1].parentElement.querySelector('canvas');
    gallery.remove();
    v.style.removeProperty('display');
    D.ambient.sync(v);
    if (D.normalizeSettings({ ambient: true, atmosphere: { feed: false } }).ambient) throw Error('旧版已关闭推荐背景');
    set(false);
    track.stop();
    CanvasRenderingContext2D.prototype.drawImage = original;
    drawer.remove();
    return { galleryColors, classicSmooth, commentFirstPaint, classicDefault, interpolated, flowFrozen, flowPaused, firstPaint, cornerHidden, searchActive, arrowsHidden, arrowsShown, arrowsDisabled, plainModal, sharedVideo, sharedOff, sharedNoChat, backToFeed, tinted, focusedInput, movedArrow, arrowOff, inputOff, fullDrawer, filtered, remounted, navOff, mineOnly, recycled, avatarBack, stackedMessages, chatOnly, listBack, stackOff, messages, messagesOff, disabled, aiPaint, aiRestored, upperPane, stackedPane, restoredPane, detailPaint, detailOff, originalBar, works, barOff, sideOff, colored, fullTop, vivid, square, hiddenMask, restoredMask, ambientMask, viewportCrop, limited, frozen, resumed, scoped, paused,
      cleaned: !count() && !document.querySelector('[data-dyc-ambient],[data-dyc-amb-static]') };
  });
  for (const [key, ok] of Object.entries(atmosphere)) assert.ok(ok, 'ambient ' + key);
  await check('ambient 4K stream, routes, focus, pause and cleanup', 0);
  await setup(['plain', 'plain', 'plain'], 'move', { quality: false, progress: false });
  await page.waitForFunction(() => window.__DYC?.settingsReady);
  const burst = await page.evaluate(async () => {
    const D = window.__DYC, calls = [];
    const old = D.progress.attach;
    const videos = [...document.querySelectorAll('video')];
    try {
      D.progress.attach = v => calls.push(videos.indexOf(v));
      for (let i = 0; i < 18; i++) {
        go(i % 3);
        const v = videos[i % 3];
        v.dispatchEvent(new Event('loadedmetadata'));
        v.dispatchEvent(new Event('playing'));
      }
      await new Promise(requestAnimationFrame);
      return calls;
    } finally { D.progress.attach = old; }
  });
  assert.deepEqual(burst, [2]);
  console.log('PASS rapid swipe burst only attaches the final active player');
  // 连续替换播放器和侧栏，分批检查旧节点、画布和监听器是否持续堆积。
  if (process.argv.includes('--stress')) {
    await setup(['plain'], 'move', { ambient: true, quality: false, progress: false });
    await page.waitForFunction(() => window.__DYC?.settingsReady);
    const client = await page.context().newCDPSession(page);
    const stats = [];
    for (let batch = 0; batch < 6; batch++) {
      await page.evaluate(async () => {
        const D = window.__DYC;
        const root = document.querySelector('[data-e2e=slideList]');
        root.classList.add('recommend-slidelist');
        for (let i = 0; i < 50; i++) {
          const card = make('plain', i);
          card.dataset.e2e = 'feed-active-video';
          if (i % 2) card.insertAdjacentHTML('beforeend', '<div id="videoSideCard" style="width:360px;height:600px"></div>');
          root.replaceChildren(card);
          D.ambient.sync(card.querySelector('video'));
          await new Promise(requestAnimationFrame);
          if (!card.querySelector('canvas.dyc-ambient-layer')) throw Error('未挂载');
          if (document.querySelectorAll('canvas.dyc-ambient-layer').length > 6) throw Error('画布堆积');
        }
        D.ambient.stop();
      });
      await delay(500);
      await client.send('HeapProfiler.collectGarbage');
      stats.push(await client.send('Memory.getDOMCounters'));
    }
    console.log('STRESS', JSON.stringify(stats));
    assert.ok(stats[5].jsEventListeners < stats[1].jsEventListeners + 30);
    assert.ok(stats[5].nodes < stats[1].nodes + 150);
    await client.detach();
  }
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
    const click = target => target.dispatchEvent(new PointerEvent('click', {
      bubbles: true, cancelable: true, pointerId: 7, detail: 1, clientX: 400, clientY: 300
    }));
    v.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 7 }));
    checks.resumeClickMerged = !click(v) && !v.paused;
    checks.followupClickAllowed = click(v);
    focus(false);
    focus(true);
    const control = v.parentElement.appendChild(document.createElement('button'));
    checks.controlAllowed = click(control);
    control.remove();
    focus(false);
    focus(true);
    await new Promise(resolve => setTimeout(resolve, 320));
    checks.laterClickAllowed = click(v);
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
    const liveBox = v.parentElement;
    const saved = liveBox.dataset.e2e;
    liveBox.dataset.e2e = 'living-container';
    liveBox.insertAdjacentHTML('beforeend', '<div id="roomHead" style="width:220px;height:40px"><button data-e2e="fullscreen-back">退出直播间</button><div class="__leftContainer" style="display:inline-block"><span data-e2e="rooom-info-bar-anchor"></span><span>123本场点赞</span></div></div>');
    set(true, true);
    const back = liveBox.querySelector('[data-e2e="fullscreen-back"]');
    checks.exitVisible = !back.closest('[data-dyc-live-hide]') && !!liveBox.querySelector('.__leftContainer[data-dyc-live-hide]');
    move(false);
    focus(false);
    hide(true);
    checks.liveKeepsPlaying = !v.paused;
    hide(false);
    focus(true);
    move(true);
    v.pause();
    setMouse(true, true, false);
    move(false);
    move(true);
    checks.liveManual = v.paused;
    await play();
    D.settings.excludeLivePause = false;
    focus(false);
    checks.liveOptOut = v.paused;
    D.settings.excludeLivePause = true;
    D.syncPlaybackSettings();
    focus(true);
    checks.liveCancelled = v.paused;
    liveBox.querySelector('#roomHead').remove();
    if (saved == null) delete liveBox.dataset.e2e;
    else liveBox.dataset.e2e = saved;
    set(false, false);
    setMouse(true, true);
    await play();
    move(false);
    checks.leavePauses = v.paused;
    move(true);
    checks.enterResumes = !v.paused;
    checks.mouseClickMerged = !click(v) && !v.paused;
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
  if (process.argv[2] === 'ext') await page.addStyleTag({ content: read('css/content.css') });
  await page.mouse.move(1100, 750);
  const timing = await page.evaluate(async () => {
    const list = document.querySelector('[data-e2e="comment-list"]');
    list.innerHTML = '<div><div data-e2e="comment-item"><button>回复</button></div></div><div>更多</div>';
    list.style.width = '320px';
    const row = list.firstElementChild;
    const visibility = () => getComputedStyle(row).contentVisibility;
    document.documentElement.classList.add('dyc-feed');
    const feed = visibility();
    document.documentElement.classList.remove('dyc-feed');
    const idle = visibility();
    row.querySelector('button').focus();
    const focused = visibility();
    const v = document.querySelector('video');
    Object.defineProperties(v, {
      duration: {value: 20, configurable: true}, currentTime: {value: 4, writable: true, configurable: true},
      readyState: {value: 4, configurable: true}, paused: {value: false, writable: true, configurable: true}
    });
    v.dispatchEvent(new Event('timeupdate'));
    const scale = document.querySelector('.dyc-progress-fill').getAnimations()[0];
    const initial = scale.currentTime;
    v.currentTime = 5;
    // 模拟拖动漏发媒体事件，定时校准不能依赖视频帧回调。
    await new Promise(resolve => setTimeout(resolve, 260));
    const advanced = scale.currentTime;
    v.paused = true;
    v.currentTime = 2;
    v.dispatchEvent(new Event('seeked'));
    await scale.ready;
    return [feed, idle, focused, getComputedStyle(list.lastElementChild).contentVisibility, initial, advanced, scale.playState, scale.currentTime];
  });
  assert.deepEqual(timing, ['visible', 'auto', 'visible', 'visible', 2000, 2500, 'paused', 1000]);
  console.log('PASS comment visibility and progress playback / seek');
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
    await panel.locator('#tab-ambient').click();
    const ambient = panel.locator('[data-key="ambient"]');
    assert.equal(await ambient.isChecked(), false);
    await ambient.check({ timeout: 2000 });
    const mode = panel.locator('[data-amb="mode"]');
    assert.equal(await mode.inputValue(), 'classic');
    const rate = panel.locator('[data-amb="animationFps"]');
    assert.equal(await rate.inputValue(), '60');
    assert.equal(await rate.isVisible(), false);
    await panel.locator('#ambPerf summary').click();
    await rate.selectOption('120');
    assert.match(await panel.locator('#ambPerf summary').getAttribute('data-value'), /120 FPS/);
    await page.waitForFunction(() => window.__DYC.settings.atmosphere.animationFps === 120, null, {timeout: 2000});
    await mode.selectOption('flow');
    assert.equal(await panel.locator('#flowSettings').isVisible(), true);
    await page.waitForFunction(() => window.__DYC.settings.atmosphere.mode === 'flow', null, {timeout: 2000});
    const vivid = panel.locator('[data-amb="vivid"]');
    assert.equal(await vivid.isChecked(), true);
    await vivid.uncheck();
    await page.waitForFunction(() => !window.__DYC.settings.atmosphere.vivid);
    await panel.locator('[data-amb="fps"]').selectOption('12');
    await panel.locator('#ambAreas summary').click();
    await panel.locator('[data-amb="controls"]').uncheck();
    await panel.locator('[data-amb="comments"]').uncheck();
    await page.waitForFunction(() => !window.__DYC.settings.atmosphere.controls);
    assert.equal(await panel.locator('[data-amb="chat"], [data-amb="feed"], [data-amb="follow"]').count(), 0);
    await page.waitForFunction(() => window.__DYC.settings.ambient &&
      window.__DYC.settings.atmosphere.fps === 12 && !window.__DYC.settings.atmosphere.comments);
    await panel.locator('#ambientReset').click();
    assert.equal(await panel.locator('[data-amb="fps"]').inputValue(), '6');
    assert.equal(await panel.locator('[data-amb="comments"]').isChecked(), true);
    await ambient.uncheck();
    assert.equal(await panel.locator('#ambientStyle').isVisible(), false);
    assert.equal(await mode.inputValue(), 'classic');
    console.log('PASS ambient controls and reset');
    await panel.locator('#tab-nav').click();
    await panel.locator('[name="navMode"][value="drawer"]').check({ force: true, timeout: 2000 });
    await panel.locator('#onlyMine').click({ timeout: 2000 });
    await page.waitForFunction(() => window.__DYC.settings.nav.mode === 'drawer' &&
      window.__DYC.settings.nav.drawerKeep?.join() === '我的', null, { timeout: 2000 });
    await panel.locator('#drawerAll').click({ timeout: 2000 });
    await page.waitForFunction(() => window.__DYC.settings.nav.drawerKeep === null, null, { timeout: 2000 });
    console.log('PASS drawer selections and reset');
    await panel.locator('#tab-ui').click();
    await panel.locator('#uiToggle').click({ timeout: 1500 });
    const ai = panel.locator('[data-ui="aiEntry"]');
    assert.equal(await ai.isChecked(), false);
    await ai.check({ timeout: 1500 });
    await page.waitForFunction(() => document.documentElement.classList.contains('dyc-h-aiEntry'), null, { timeout: 1500 });
    await ai.uncheck({ timeout: 1500 });
    await page.waitForFunction(() => !document.documentElement.classList.contains('dyc-h-aiEntry'), null, { timeout: 1500 });
    console.log('PASS avatar AI panel toggle');
    await panel.locator('#tab-play').click();
    const quality = panel.locator('[data-key="quality"]');
    await quality.uncheck();
    assert.equal(await panel.locator('#qualityCap').isVisible(), false);
    await quality.check();
    assert.equal(await panel.locator('#qualityCap').isVisible(), true);
    const finder = panel.locator('#findSetting');
    await finder.fill('顶栏');
    await panel.locator('#matches button').filter({hasText:'页面元素'}).first().click();
    await panel.locator('[data-ui="topbar"]').check();
    assert.equal(await panel.locator('[data-ui="search"]').isDisabled(), true);
    assert.equal(await panel.locator('#headerSimple').isDisabled(), true);
    assert.equal(await panel.locator('[data-amb="top"]').isDisabled(), true);
    await panel.locator('[data-ui="topbar"]').uncheck();
    assert.equal(await panel.locator('#headerSimple').isEnabled(), true);
    await panel.locator('#tab-filter').click();
    await panel.locator('[data-key="filter"]').uncheck();
    await panel.locator('[data-key="live"]').uncheck();
    assert.equal(await panel.locator('[data-key="respectBack"]').isDisabled(), true);
    assert.equal(await panel.locator('#ruleNote').isVisible(), true);
    await panel.locator('[data-key="filter"]').check();
    await panel.locator('[data-key="live"]').check();
    await panel.locator('#tab-play').click();
    console.log('PASS panel tabs, search and dependencies');
    const livePause = panel.locator('[data-key="excludeLivePause"]');
    assert.equal(await livePause.isChecked(), true);
    await livePause.uncheck();
    await page.waitForFunction(() => window.__DYC.settings.excludeLivePause === false, null, { timeout: 2000 });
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
    await page.evaluate(() => window.openPanel());
    for (const disabled of [true, false]) {
      await Promise.all([page.waitForEvent('load'), panel.locator('#suspend').click()]);
      await page.waitForFunction(() => window.openPanel);
      assert.equal(await page.evaluate(() => !window.__DYC), disabled);
      await page.evaluate(() => window.openPanel());
      await panel.locator('#suspend:enabled').waitFor({ timeout: 2500 });
      assert.equal(await panel.locator('#suspend').innerText(), disabled ? '恢复净播' : '临时停用');
    }
    assert.deepEqual(errors, []);
    console.log('PASS suspend and restore current tab');
  }
} finally {
  await browser.close();
}

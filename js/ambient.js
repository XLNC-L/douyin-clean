/* 氛围背景：只在小画布上缩放和混色。仅分析浏览器允许读取的缩略图，不导出或保存视频。
 * 复用主播放器自检来发现切片、面板和路由变化，采样循环不查询 DOM。 */
(() => {
  'use strict';
  const D = window.__DYC;
  if (!D) return;
  const W = 48, H = 28;
  const layers = new Map();
  let video, frame, mix, history, timer, lastTime, source, config;
  let limit, quality, slow, stable, painted, generation;
  function canvas(alpha = false) {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    return c.getContext('2d', { alpha });
  }

  // 关注、朋友和频道也使用 feed 播放器，不能仅靠 D.route.feed 判定推荐页。
  function recommendation() {
    if (location.hostname !== 'www.douyin.com' || !D.route.feed) return false;
    const params = new URLSearchParams(location.search);
    if (params.has('modal_id')) return false;
    if (location.pathname === '/') return params.get('recommend') === '1' ||
      (!params.has('recommend') && !!document.querySelector('.recommend-slidelist'));
    return /^\/(?:root\/)?recommend\/?$/.test(location.pathname);
  }

  // 私信分享视频和普通详情都带 modal_id，只有前者在弹层内带私信侧栏。
  const MODAL = '[data-e2e="modal-video-container"]';
  // 点击会话中的作品后，地址、弹层、播放器和私信侧栏可能分四次挂载。
  // 仅在这次打开动作中提前认领弹层，普通 modal_id 详情仍保持原样。
  let clickedAt = -Infinity, openingHref = '';
  // 真实私信先创建空弹层，约一秒后才更新 URL。点击时先铺底，避免等待路由。
  let backdropTimer, backdropObserver, backdrop;
  function carryColor(modal, prior) {
    if (!modal || !prior || backdrop?.parentElement === modal) return;
    backdrop?.remove();
    const ctx = canvas();
    ctx.fillStyle = '#10121a';
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = Math.min(.88, D.settings.atmosphere.intensity / 100);
    ctx.drawImage(prior.canvas, 0, 0);
    backdrop = ctx.canvas;
    backdrop.className = 'dyc-previous-color';
    backdrop.setAttribute('aria-hidden', 'true');
    modal.append(backdrop);
    backdropObserver?.disconnect();
  }
  function clearBackdrop() {
    clearTimeout(backdropTimer);
    backdropObserver?.disconnect();
    backdrop?.remove();
    backdrop = backdropObserver = null;
    backdropTimer = 0;
    document.documentElement.classList.remove('dyc-opening-share');
  }
  function rememberDialog(e) {
    if (!D.settings?.ambient || !D.settings.atmosphere.friendVideo) return;
    clickedAt = e.target.closest?.('[data-e2e="im-dialog"]') ? performance.now() : -Infinity;
    if (clickedAt > -Infinity && e.target.closest('.MessageItemShareAwemecontainer') &&
        D.settings.atmosphere.intensity && D.settings.atmosphere.surround) {
      clearTimeout(backdropTimer);
      document.documentElement.classList.add('dyc-opening-share');
      backdropTimer = setTimeout(clearBackdrop, 5000);
      const old = document.querySelector(MODAL);
      backdropObserver?.disconnect();
      // 私信作品切换会删除旧弹层，保留小画布引用直至新弹层出现。
      const prior = scratch || history;
      if (prior) {
        backdropObserver = new MutationObserver(() => {
          const modal = document.querySelector(MODAL);
          if (modal && modal !== old) carryColor(modal, prior);
        });
        backdropObserver.observe(document.body, { childList: true, subtree: true });
      }
    }
  }
  document.addEventListener('pointerdown', rememberDialog, true);
  document.addEventListener('click', rememberDialog, true);

  function friendModal() {
    if (location.hostname !== 'www.douyin.com' || !new URLSearchParams(location.search).has('modal_id')) return;
    const side = document.getElementById('layoutSideCard');
    const modal = side?.closest(MODAL) || (openingHref === location.href && document.querySelector(MODAL));
    if (!modal || modal.closest('[aria-hidden="true"]')) return;
    if (openingHref === location.href || side?.querySelector('aside [data-e2e="im-dialog"]')) return modal;
  }

  function friendPlayer(modal) {
    let current, area = 40000;
    for (const candidate of modal.querySelectorAll('[data-e2e="feed-active-video"] video')) {
      const size = D.visibleArea(candidate);
      if (size > area && !candidate.closest('[aria-hidden="true"]')) {
        current = candidate;
        area = size;
      }
    }
    return current || modal.querySelector('[data-e2e="feed-active-video"] video');
  }

  // 图文只用隐藏视频计时。按轮播窗口中心选原图，忽略相邻预加载页和放大的模糊底图。
  let photo = null;
  function currentPhoto(card) {
    const panel = card?.querySelector('.focusPanel');
    if (!panel || D.visibleArea(panel) < 40000) return;
    const box = panel.getBoundingClientRect();
    const center = box.left + box.width / 2;
    for (const slide of panel.querySelectorAll('.dySwiperSlide')) {
      const r = slide.getBoundingClientRect();
      if (r.left > center || r.right <= center || !r.height) continue;
      for (const img of slide.querySelectorAll('img')) {
        if (!img.complete || !img.naturalWidth || img.closest('[aria-hidden="true"]')) continue;
        const b = img.getBoundingClientRect();
        if (b.width * b.height < 40000 || b.width > r.width + 2 || b.height > r.height + 2) continue;
        const css = getComputedStyle(img);
        if (css.visibility === 'visible' && css.opacity !== '0' && !css.filter.includes('blur(')) return img;
      }
    }
  }

  // 翻页动画结束和延迟加载均可在暂停时发生，不能依赖视频时间变化。
  function photoChange(e) {
    if (!D.settings?.ambient || (e.type === 'transitionend' ? e.propertyName !== 'transform' : e.target.tagName !== 'IMG')) return;
    if (e.target.closest?.('[data-e2e="feed-active-video"] .focusPanel')) sync();
  }
  document.addEventListener('transitionend', photoChange, true);
  document.addEventListener('load', photoChange, true);

  function panel(v) {
    // 展开动画初期宽度可能尚不足常规侧栏判定阈值。
    const side = D.findSidePane() || Array.from(watched.keys()).find(el =>
      el.tagName !== 'ASIDE' && el.clientWidth && el.clientHeight && !el.closest('[aria-hidden="true"]'));
    if (!side || side.contains(v)) return;
    if (!side.matches('[data-e2e="comment-list"]')) return side;
    const r = side.getBoundingClientRect();
    if (r.left >= innerWidth) return;
    let box = side;
    while (box.parentElement && box.parentElement !== document.body) {
      const p = box.parentElement;
      if (p.contains(v) || p.clientWidth > r.width + 96 || p.clientWidth < r.width - 24 ||
          p.clientHeight > innerHeight + 100) break;
      box = p;
    }
    return box;
  }

  function targets(v, s, modal) {
    const found = new Map();
    const add = (el, type) => {
      if (el && el !== document.body && el.clientWidth && el.clientHeight && !found.has(el)) found.set(el, type);
    };
    if (s.bars) add((photo || v).parentElement, 'bars');
    if (s.controls && !D.settings.uiHide.controls) {
      const player = v.closest(D.PLAYER_SEL) || v.closest('.slider-video');
      const bar = player?.querySelector('.xgplayer-controls, .douyin-player-controls, xg-controls');
      if (bar && !bar.contains(v)) add(bar, 'controls');
    }
    if (s.comments) {
      const side = panel(v);
      if (!modal || (side && modal.contains(side) && !side.matches('#layoutSideCard'))) add(side, 'comments');
    }
    if (s.messages) {
      for (const el of watched.keys()) {
        if (el.matches('aside') && el.querySelector('[data-e2e="im-dialog"], #im-entry-vmok-popup-portal')) add(el, 'messages');
      }
    }
    if (!modal && s.top) add(document.querySelector('header'), 'top');
    if (!modal && s.side) {
      const nav = document.querySelector('#douyin-navigation');
      add(nav, 'side');
      if (nav) for (const el of nav.children) {
        if (el.clientHeight > innerHeight * .6 && getComputedStyle(el).position === 'fixed') add(el, 'side');
      }
    }
    if (s.surround) add(v.closest('.slidelist') || v.closest('[data-e2e="feed-active-video"]'), 'surround');
    return found;
  }

  // 抖音在己方连发消息中留出空头像位。只复用当前会话内已加载的本人头像。
  function watchAvatars(drawer) {
    const own = '.messageMessageBoxcontentBox.messageMessageBoxisFromMe';
    const avatar = own + ' > * > .commonIMAvataravatarContainer img';
    const copies = new Map();
    function update() {
      const keep = new Set();
      for (const list of drawer.querySelectorAll('[data-e2e="im-dialog"] .messageMessageListlist')) {
        const source = [...list.querySelectorAll(avatar)].find(img => img.complete && img.naturalWidth);
        if (!source) continue;
        for (const slot of list.querySelectorAll(own + ' > .messageMessageBoxstackLayoutHideAvatar')) {
          const copy = copies.get(slot);
          if (copy && copy.source === source && slot.contains(copy.img)) {
            keep.add(slot);
            continue;
          }
          copy?.img.remove();
          if (slot.childElementCount) continue;
          const img = source.cloneNode(false);
          img.className = 'dyc-im-avatar';
          img.alt = '';
          img.removeAttribute('id');
          img.setAttribute('aria-hidden', 'true');
          slot.append(img);
          copies.set(slot, { source, img });
          keep.add(slot);
        }
      }
      for (const [slot, copy] of copies) {
        if (!keep.has(slot)) { copy.img.remove(); copies.delete(slot); }
      }
    }
    function loaded(e) {
      if (!e.target.matches?.(avatar)) return;
      for (const copy of copies.values()) if (copy.source === e.target) copy.img.remove();
      update();
    }
    const changes = new MutationObserver(records => {
      if (records.some(r => r.type === 'childList' ||
          r.target.matches('.messageMessageBoxcontentBox, .messageMessageBoxstackLayoutHideAvatar') ||
          r.target.querySelector('.dyc-im-avatar'))) update();
    });
    changes.observe(drawer, { childList: true, subtree: true, attributeFilter: ['class'] });
    drawer.addEventListener('load', loaded, true);
    update();
    return () => {
      changes.disconnect();
      drawer.removeEventListener('load', loaded, true);
      for (const copy of copies.values()) copy.img.remove();
    };
  }

  function detach(el, layer) {
    clearTimeout(layer.retire);
    clearFade(layer);
    layer.stopAvatars?.();
    sideObserver?.unobserve(layer.ctx.canvas);
    observer?.unobserve(layer.ctx.canvas);
    layer.ctx.canvas.remove();
    el.removeAttribute('data-dyc-ambient');
    el.removeAttribute('data-dyc-amb-static');
    layers.delete(el);
  }

  function lightSurface(el) {
    const color = getComputedStyle(el).backgroundColor.match(/[\d.]+/g)?.map(Number);
    if (color && color.length >= 3 && (color[3] ?? 1) > .6) {
      return color[0] * .3 + color[1] * .6 + color[2] * .1 > 150;
    }
    return !el.closest('.isDark, [dark]') && (document.documentElement.hasAttribute('light') ||
      !!el.closest('.isLight'));
  }

  // 页面背景在播放器背后。挖空视频矩形，确保单独关闭黑边时不会透出同一层颜色。
  function excludeVideo(el, layer) {
    const r = el.getBoundingClientRect();
    const b = (photo?.parentElement || video).getBoundingClientRect();
    const x = Math.round(b.left - r.left), y = Math.round(b.top - r.top);
    const right = Math.round(b.right - r.left), bottom = Math.round(b.bottom - r.top);
    const path = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${x}px ${y}px, ${right}px ${y}px, ${right}px ${bottom}px, ${x}px ${bottom}px, ${x}px ${y}px)`;
    const covered = x <= 0 && y <= 0 && right >= r.width && bottom >= r.height;
    if (layer.covered !== covered) layer.crop = null;
    layer.covered = covered;
    if (layer.path !== path) {
      layer.ctx.canvas.style.clipPath = path;
      if (layer.previous) layer.previous.canvas.style.clipPath = path;
      layer.path = path;
    }
  }

  // 所有分区共用视口坐标系。只在布局变化时计算裁切范围，采样时不读取布局。
  let centerX, centerY, pendingModal;
  function layout() {
    const vw = innerWidth, vh = innerHeight;
    if (!vw || !vh || (!video && !pendingModal)) return;
    const bounds = (photo?.parentElement || video || pendingModal).getBoundingClientRect();
    centerX = (bounds.left + bounds.width / 2) * W / vw;
    centerY = (bounds.top + bounds.height / 2) * H / vh;
    for (const [el, layer] of layers) {
      if (layer.retire) continue;
      if (video && layer.type === 'surround') excludeVideo(el, layer);
      const r = layer.ctx.canvas.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      // 收起的导航固定取展开位置，避免移入时出现空白。
      // 侧栏滑入时可能仍位于视口外，先复用相邻边缘，避免采到黑色。
      const x = Math.max(0, Math.min(vw - r.width, r.left));
      const y = Math.max(0, Math.min(vh - r.height, r.top));
      const crop = [x * W / vw, y * H / vh, Math.min(W, r.width * W / vw), Math.min(H, r.height * H / vh)];
      if (layer.crop && crop.every((n, i) => n === layer.crop[i])) continue;
      layer.crop = crop;
      display(layer);
    }
  }

  // 预先观察收起的面板，在有尺寸的首帧用缓存上色。只在开合时重新选区。
  let sideObserver;
  let observer, panelObserver, cardObserver, watchedCard, watchedParent;
  const watched = new Map();
  function watchPanels(card, scope, s) {
    if (!panelObserver) panelObserver = new ResizeObserver(entries => {
      let changed = false;
      for (const entry of entries) {
        const open = entry.contentRect.width > 0 && entry.contentRect.height > 0;
        if (watched.has(entry.target) && watched.get(entry.target) !== open) {
          watched.set(entry.target, open);
          changed = true;
        }
      }
      if (changed && video?.isConnected) sync(video);
    });
    const panels = new Set();
    let refresh = watchedCard !== card || watchedParent !== video.parentElement;
    if (s.comments && card) {
      for (const el of card.querySelectorAll(':scope > #videoSideCard, :scope > #videoSideBar, :scope > #chapterVideoSideCard')) panels.add(el);
    }
    if (s.messages) {
      // 抽屉关闭时 im-dialog 会被卸载，保留的 aside 才是稳定的尺寸观察点。
      for (const el of scope.querySelectorAll('aside')) {
        if (scope === document && el.closest(MODAL)) continue;
        panels.add(el);
      }
    }
    for (const el of watched.keys()) {
      if (!panels.has(el)) { panelObserver.unobserve(el); watched.delete(el); refresh = true; }
    }
    for (const el of panels) {
      if (watched.has(el)) continue;
      watched.set(el, !!(el.clientWidth && el.clientHeight));
      panelObserver.observe(el);
      refresh = true;
    }
    if (refresh) {
      cardObserver?.disconnect();
      watchedCard = card;
      watchedParent = video.parentElement;
      if (!card) return;
      cardObserver = new MutationObserver(records => {
        if (!video?.isConnected || records.some(r => r.attributeName === 'data-e2e' ||
            Array.from(r.removedNodes).some(el => el === layers.get(r.target)?.ctx.canvas))) return queueSync();
        const changed = records.some(r => r.type === 'attributes' ||
          [...r.addedNodes, ...r.removedNodes].some(el => el.nodeType === 1 &&
            (el.matches('#videoSideCard, #videoSideBar, #chapterVideoSideCard, aside, [data-e2e="im-dialog"]') ||
             el.querySelector('[data-e2e="im-dialog"]'))));
        if (changed) sync(video);
      });
      cardObserver.observe(card, { childList: true, attributeFilter: ['data-e2e'] });
      // 播放器可在不换卡的情况下替换 video 或整批清空子节点。
      if (video.parentElement && video.parentElement !== card) {
        cardObserver.observe(video.parentElement, { childList: true });
      }
      for (const el of panels) {
        cardObserver.observe(el, { attributeFilter: ['class'], childList: true });
        if (el.matches('aside')) cardObserver.observe(el.parentElement, { childList: true });
      }
    }
  }
  function mount(found) {
    if (!observer) observer = new ResizeObserver(layout);
    for (const [el, l] of layers) {
      if (l.type === found.get(el) && l.ctx.canvas.parentElement === el) {
        if (l.retire) {
          clearTimeout(l.retire);
          l.retire = 0;
          l.crop = null;
        }
        continue;
      }
      // 同一滑动列表内两张卡片可以同时可见。旧卡片仅保留静态底色，滑出后再卸载。
      if (l.type === 'bars' && video && D.settings.atmosphere.bars &&
          found.get(video.parentElement) === 'bars' && el.isConnected &&
          el.closest('[data-e2e="feed-video"]') && el.closest(MODAL) === video.closest(MODAL)) {
        l.retire ||= setTimeout(() => detach(el, l), 450);
      } else detach(el, l);
    }
    for (const [el, type] of found) {
      if (layers.has(el)) continue;
      const ctx = canvas();
      const style = getComputedStyle(el);
      const light = type !== 'bars' && type !== 'controls' && lightSurface(el);
      if (style.position === 'static') el.setAttribute('data-dyc-amb-static', '');
      el.setAttribute('data-dyc-ambient', type);
      ctx.canvas.className = 'dyc-ambient-layer';
      ctx.canvas.setAttribute('aria-hidden', 'true');
      ctx.canvas.style.visibility = 'hidden';
      el.appendChild(ctx.canvas);
      const stopAvatars = type === 'messages' ? watchAvatars(el) : null;
      const autoHide = type === 'controls' && el.matches('.xgplayer-controls, .douyin-player-controls');
      layers.set(el, { ctx, type, light, stopAvatars, autoHide });
      observer.observe(ctx.canvas);
      // 抽屉移出视口后保留最后一帧，滑回时立即补色，无需逐帧读布局。
      if (type === 'side' && window.IntersectionObserver) {
        sideObserver ??= new IntersectionObserver(entries => {
          for (const entry of entries) {
            const layer = layers.get(entry.target.parentElement);
            if (layer?.ctx.canvas !== entry.target) continue;
            layer.offscreen = !entry.isIntersecting;
            if (!layer.offscreen) display(layer);
          }
        });
        sideObserver.observe(ctx.canvas);
      }
    }
    layout();
  }

  function clearFade(layer) {
    layer.fade?.cancel();
    layer.previous?.canvas.remove();
    layer.previous = layer.fade = null;
  }

  // 经典模式只在取样时更新画布。上一帧盖在新帧上交给浏览器淡出，
  // 用 steps 保留用户选择的帧率上限，避免高刷屏每帧在主线程重画所有区域。
  function crossfade(layer, duration, fps) {
    const target = layer.ctx.canvas;
    if (!layer.previous || layer.previous.canvas.parentElement !== target.parentElement ||
        layer.duration !== duration || layer.fps !== fps) {
      clearFade(layer);
      const copy = target.cloneNode(false);
      target.after(copy);
      layer.previous = copy.getContext('2d', { alpha: false });
      layer.duration = duration;
      layer.fps = fps;
      layer.fade = copy.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration, easing: 'steps(' + Math.max(1, Math.floor(duration * fps / 1000)) + ')', fill: 'both'
      });
    }
    layer.previous.drawImage(target, 0, 0);
    layer.fade.currentTime = 0;
    layer.fade.play();
  }

  function display(layer, fade = false) {
    const { ctx, light, crop, offscreen, covered } = layer;
    if (!crop || offscreen || covered || layer.retire) return;
    // 控制条首次挂载先上色，自动收起后保留最后一帧。显隐由同一条 CSS 规则控制。
    if (layer.autoHide && !photo && !video?.paused && !ctx.canvas.style.visibility &&
        !document.documentElement.classList.contains('dyc-ui-on')) return;
    const s = D.settings.atmosphere;
    if (fade && !ctx.canvas.style.visibility && ctx.canvas.animate) {
      crossfade(layer, 1000 / sampleRate(), Math.min(s.animationFps, limit < s.fps ? 30 : 120));
    } else if (layer.previous) clearFade(layer);
    ctx.fillStyle = light ? '#f6f7fa' : '#10121a';
    ctx.fillRect(0, 0, W, H);
    const strength = Math.min(1, s.intensity / 100 * (s.vivid ? 1.22 : 1));
    ctx.globalAlpha = strength * (light ? .28 : .88);
    ctx.drawImage((scratch || history).canvas, ...crop, 0, 0, W, H);
    if (ctx.canvas.style.visibility) ctx.canvas.style.removeProperty('visibility');
    ctx.globalAlpha = 1;
  }

  // 只比较 48×28 缩略图中的稀疏网格。受限来源或慢回读在当前作品内自动退出。
  let previousGrid, quiet, spike, blocked;
  function resetAnalysis() {
    previousGrid = null;
    quiet = 0;
    spike = blocked = false;
  }

  function analyze() {
    if (blocked || photo || video.paused) return;
    const start = performance.now();
    let pixels;
    try { pixels = frame.getImageData(0, 0, W, H).data; }
    catch { blocked = true; return; }
    if (performance.now() - start > 3) { blocked = true; previousGrid = null; return; }
    let delta = 0, white = 0, black = 0;
    const dark = [0, 0, 0, 0];
    for (let y = 2; y < H; y += 4) for (let x = 2; x < W; x += 4) {
      const i = (y * W + x) * 4;
      const lo = Math.min(pixels[i], pixels[i+1], pixels[i+2]);
      const hi = Math.max(pixels[i], pixels[i+1], pixels[i+2]);
      if (lo > 230) white++;
      if (hi < 22) {
        black++;
        if (x === 2) dark[0]++;
        if (x === W-2) dark[1]++;
        if (y === 2) dark[2]++;
        if (y === H-2) dark[3]++;
      }
      if (previousGrid) for (let k = i; k < i+3; k++) delta += Math.abs(pixels[k] - previousGrid[k]);
    }
    delta /= 252;
    const flash = delta > 42 && (white > 64 || black > 75);
    if (flash && !spike && sampleRate() >= 4 && D.settings.atmosphere.smooth) {
      spike = true;
      return { skip: true };
    }
    spike = false;
    quiet = previousGrid && delta < 1.5 ? quiet + 1 : 0;
    // 静止时保留周期刷新，防止缓慢渐变或局部移动长期漏色。
    const skip = quiet > 8 && quiet % 6 !== 0;
    if (!skip) previousGrid = pixels;
    return { skip, cut: delta > 48, dark };
  }

  function draw(s) {
    frame.drawImage(photo || video, 0, 0, W, H);
    const scene = analyze();
    if (scene?.skip) return;
    const dark = scene?.dark;
    // 将四周分别延伸到对应半幅，再模糊融合，避免中心主体盖过边缘颜色。
    const src = frame.canvas;
    mix.drawImage(src, 0, 0);
    mix.globalAlpha = s.edge / 100;
    mix.drawImage(src, dark?.[0] >= 6 ? 10 : 1, 2, 6, H-6, 0, 0, W/2, H);
    mix.drawImage(src, dark?.[1] >= 6 ? W-16 : W-7, 2, 6, H-6, W/2, 0, W/2, H);
    mix.globalAlpha *= .6;
    mix.drawImage(src, 3, dark?.[2] >= 10 ? 7 : 1, W-6, 4, 0, 0, W, H/2);
    mix.globalAlpha *= .75;
    mix.drawImage(src, 3, dark?.[3] >= 10 ? H-11 : H-7, W-6, 4, 0, H/2, W, H/2);
    mix.globalAlpha = 1;
    // 以每秒 6 次为基准，避免高频取色放大短促亮闪。低频时仍保留原平滑强度。
    const weight = s.smooth * (scene?.cut ? .003 : .0085);
    history.globalAlpha = painted && !photo && !video.paused
      ? 1 - Math.pow(weight, Math.min(1, 6 / sampleRate())) : 1;
    // 在原有小画布滤镜内增强低饱和画面，不增加取帧或像素回读。
    const saturation = s.saturation * (s.vivid ? 2.6 : 1);
    const brightness = s.vivid ? Math.min(100, s.brightness * 1.6) : s.brightness;
    history.filter = 'blur(' + s.blur * .055 + 'px) saturate(' + saturation + '%) brightness(' + brightness + '%)';
    history.drawImage(mix.canvas, -10, -8, W+20, H+16);
    if (s.mode === 'flow') {
      if (!flow || video.paused) {
        flow = canvas();
        scratch = canvas(true);
        flow.drawImage(history.canvas, 0, 0);
        scratch.drawImage(flow.canvas, 0, 0);
        layers.forEach(layer => display(layer));
      }
      // 取色只更新目标帧。动画单独推进，避免新样本直接跳到屏幕上。
      startAnimation();
    } else {
      const fade = !photo && !video.paused && !!s.smooth;
      layers.forEach(layer => display(layer, fade));
    }
    painted = true;
  }

  // 在 48×28 的共享画布上推进颜色，所有区域只裁切同一帧。
  // 旧色围绕播放器中心放大，新色在中心混入得更快，形成向外传播的色带。
  let flow, scratch, raf, tick, due, sampleDue, phase = 0;
  function sampleRate() {
    return Math.min(limit, video.videoWidth * video.videoHeight >= 7000000 ? 3 : 12);
  }
  function startAnimation() {
    if (flow && !raf && limit && !video.paused && !document.hidden && document.hasFocus()) {
      tick = due = performance.now();
      raf = requestAnimationFrame(advance);
    }
  }
  // 一个完整波形循环复用 128 个相位。最大亮度误差小于 1/255，
  // 首次使用时才创建渐变，中心变化时释放旧缓存。
  const waves = [];
  let waveX, waveY;
  function waveAt(x, y, angle) {
    if (waveX !== x || waveY !== y) {
      waves.length = 0;
      waveX = x;
      waveY = y;
    }
    const step = Math.PI * 2 / 128;
    const index = Math.round(angle / step) % 128;
    if (waves[index]) return waves[index];
    const wave = scratch.createRadialGradient(x, y, 0, x, y, 56);
    for (let i = 0; i <= 28; i++) {
      const alpha = .085 * (1 + Math.cos(i * .56 - index * step));
      wave.addColorStop(i / 28, 'rgba(0,0,0,' + alpha + ')');
    }
    return waves[index] = wave;
  }

  function advance(now) {
    raf = 0;
    if (!scratch || !limit || !video?.isConnected || video.paused || video.ended ||
        document.hidden || !document.hasFocus()) return;
    raf = requestAnimationFrame(advance);
    const s = D.settings.atmosphere;
    const interval = 1000 / Math.min(s.animationFps, limit < s.fps ? 30 : 120);
    if (now < due - .5 || now <= tick) return;
    // 保留上帧不足一个周期的余量，长时间阻塞后不补画逾期帧。
    due += interval * Math.max(1, Math.floor((now - due) / interval) + 1);
    const elapsed = now - tick;
    tick = now;
    const dt = Math.min(64, elapsed) / 1000;
    const speed = .24 + s.speed * .016;
    phase += dt * speed;
    const zoom = Math.exp(dt * speed * (.83 + .26 * Math.sin(phase * 3)));
    const x = Math.max(0, Math.min(W, centerX));
    const y = Math.max(0, Math.min(H, centerY));
    scratch.drawImage(flow.canvas, 0, 0);
    flow.drawImage(scratch.canvas, x * (1 - zoom), y * (1 - zoom), W * zoom, H * zoom);
    // 径向遮罩只作用于缩小后的样本，不读取视频像素。
    scratch.drawImage(history.canvas, 0, 0);
    const radius = 15 + 4 * Math.sin(phase * 3);
    const mask = scratch.createRadialGradient(x, y, 0, x, y, radius);
    mask.addColorStop(0, '#000');
    mask.addColorStop(.55, 'rgba(0,0,0,.65)');
    mask.addColorStop(1, 'rgba(0,0,0,.075)');
    scratch.globalCompositeOperation = 'destination-in';
    scratch.fillStyle = mask;
    scratch.fillRect(0, 0, W, H);
    scratch.globalCompositeOperation = 'source-over';
    flow.globalAlpha = 1 - Math.exp(-dt * (13 - .07 * s.smooth));
    flow.drawImage(scratch.canvas, 0, 0);
    flow.globalAlpha = 1;
    // 柔和的亮暗波随色带向外移动。仅处理输出图，避免反馈累积导致变暗。
    scratch.drawImage(flow.canvas, 0, 0);
    scratch.fillStyle = waveAt(x, y, phase * 3);
    scratch.fillRect(0, 0, W, H);
    layers.forEach(layer => display(layer));
  }

  let firstFrame = 0;
  function firstSample() {
    firstFrame = 0;
    if (!timer && layers.size) sample();
  }

  function cancel() {
    cancelAnimationFrame(firstFrame);
    firstFrame = 0;
    cancelAnimationFrame(raf);
    raf = sampleDue = 0;
    for (const layer of layers.values()) layer.fade?.pause();
    clearTimeout(timer);
    timer = 0;
  }

  function resetBudget(at, q = video.getVideoPlaybackQuality?.()) {
    slow = stable = 0;
    quality = { at, total: q?.totalVideoFrames, dropped: q?.droppedVideoFrames };
  }

  // 降频快，恢复慢。掉帧率在 1% 到 3.5% 之间时保持当前档位。
  function budget(start) {
    slow = performance.now() - start > 8 ? slow + 1 : 0;
    if (slow < 2 && start - quality.at < 2000) return;
    const q = video.getVideoPlaybackQuality?.();
    const total = q && q.totalVideoFrames - quality.total;
    const dropped = q && q.droppedVideoFrames - quality.dropped;
    // 连续读回可能让浏览器改用软件画布。先换回只绘制的画布，避免反复冻结。
    const dropping = total >= 24 && dropped > total * .035;
    if (slow >= 2 && !blocked) {
      blocked = true;
      previousGrid = null;
      frame = canvas();
      if (!dropping) {
        resetBudget(start, q);
        return;
      }
    }
    if (slow >= 2 || dropping) {
      limit = limit > 2 ? 2 : limit === 2 ? 1 : 0;
      resetBudget(start, q);
      return;
    }
    quality = { at: start, total: q?.totalVideoFrames, dropped: q?.droppedVideoFrames };
    const fps = D.settings.atmosphere.fps;
    if (limit >= fps) return;
    stable = !slow && (!q || (total >= 24 && dropped >= 0 && dropped < total * .01)) ? stable + 1 : 0;
    if (stable >= 3) {
      limit = Math.min(fps, limit * 2);
      // 达到分辨率上限后解除动画限速，取色仍由 sampleRate 限制。
      if (sampleRate() < limit) limit = fps;
      stable = 0;
    }
  }

  function sample() {
    clearTimeout(timer);
    timer = 0;
    if (document.hidden || !document.hasFocus()) return cancel();
    if (!video || !video.isConnected || !limit ||
        (photo ? !photo.isConnected || !photo.naturalWidth :
          video.readyState < 2 || !video.videoWidth || video.seeking || video.ended)) return;
    const time = photo ? photo.currentSrc : video.currentTime;
    if (lastTime !== time) {
      const start = performance.now();
      try {
        draw(D.settings.atmosphere);
        lastTime = time;
        budget(start);
      } catch (e) {
        D.log('氛围背景采样不可用', e);
        limit = 0;
        painted = false;
        for (const [el, l] of layers) detach(el, l);
      }
    }
    startAnimation();
    if (!photo && !video.paused && limit) {
      const now = performance.now();
      const interval = 1000 / sampleRate();
      sampleDue = (sampleDue || now) + interval;
      if (sampleDue < now + interval * .5) sampleDue = now + interval;
      timer = setTimeout(sample, sampleDue - now);
    }
  }

  // 只在页面内短暂保留 4×3 的模糊色块，不缓存视频帧，不回读像素。
  let palette, expirePalette;
  function clearPalette() {
    clearTimeout(expirePalette);
    palette = null;
  }

  function prepareHistory() {
    if (history) return;
    history = canvas();
    if (palette) {
      history.drawImage(palette, 0, 0, W, H);
      clearPalette();
    } else {
      // 直接从私信页打开时可能还没有可复用的颜色。
      const tint = history.createLinearGradient(0, 0, W, H);
      tint.addColorStop(0, '#293650');
      tint.addColorStop(1, '#402e45');
      history.fillStyle = tint;
      history.fillRect(0, 0, W, H);
    }
  }

  function release(keepPalette = true) {
    clearTimeout(settleTimer);
    clearTimeout(cardTimeout);
    cardTimeout = 0;
    if (keepPalette && painted && history) {
      clearPalette();
      const small = canvas();
      small.canvas.width = 4;
      small.canvas.height = 3;
      small.drawImage((scratch || history).canvas, 0, 0, 4, 3);
      palette = small.canvas;
      expirePalette = setTimeout(clearPalette, 4000);
    }
    cancel();
    for (const [el, l] of layers) detach(el, l);
    observer?.disconnect();
    observer = null;
    sideObserver?.disconnect();
    sideObserver = null;
    panelObserver?.disconnect();
    watched.clear();
    cardObserver?.disconnect();
    watchedCard = watchedParent = null;
    photo = null;
    resetAnalysis();
    pendingModal = video = frame = mix = history = flow = scratch = null;
    painted = false;
    waves.length = 0;
    window.removeEventListener('blur', cancel);
    window.removeEventListener('focus', sample);
    document.removeEventListener('visibilitychange', sample);
  }

  function stop() {
    clearBackdrop();
    endArrival();
    arrivalHref = '';
    cancelAnimationFrame(syncFrame);
    syncFrame = 0;
    if (video || pendingModal) release(false);
    clearPalette();
  }

  // 先给已出现的弹层底板上色，播放器到达后由 mount 原地接管。
  function previewModal(modal, s) {
    if (video) release();
    pendingModal = modal;
    prepareHistory();
    const found = new Map();
    const slide = modal.querySelector('.slidelist');
    if (s.surround && slide) found.set(slide, 'surround');
    const box = modal.querySelector('[data-e2e="feed-active-video"] .xg-video-container');
    if (s.bars && box) found.set(box, 'bars');
    mount(found);
  }

  function sync(v) {
    const s = D.settings.atmosphere;
    if (!D.settings.ambient || !s.intensity) return stop();
    if (!s.friendVideo) { endArrival(); arrivalHref = ''; }
    else if (new URLSearchParams(location.search).has('modal_id')) watchArrival();
    const modal = s.friendVideo && friendModal();
    if (!modal && !recommendation()) {
      // 私信点击后先改地址、后插入弹层时，底页保留最后一帧直至弹层接管。
      if (s.friendVideo && openingHref === location.href && video?.isConnected) return cancel();
      if (video || pendingModal) release();
      return;
    }
    if (modal) {
      D.syncFriendHead?.();
      v = friendPlayer(modal);
      if (!v) return previewModal(modal, s);
      pendingModal = null;
    } else if (v === undefined) v = D.playingVideo();
    const active = !modal && document.querySelector('[data-e2e="feed-active-video"]');
    // 抖音先切换活动标记再滑动画面。此时按可见面积选中的往往仍是上一条。
    if (active && !active.closest(MODAL) && (!v || !active.contains(v))) {
      v = active.querySelector('video');
    }
    let image;
    if (active && (!v || !active.contains(v) || D.visibleArea(v) < 40000)) {
      const clock = active.querySelector('video');
      if (clock && !D.visibleArea(clock) && D.visibleArea(active) >= 40000 &&
          active.querySelector('.focusPanel .dySwiperSlide')) {
        image = currentPhoto(active);
        if (!image) return waitForCard();
        v = clock;
      }
    }
    if (v?.closest('[data-e2e="living-container"], [class*="LivePlayer_"]')) return stop();
    if (!v || !v.closest('[data-e2e="feed-active-video"], .recommend-slidelist') ||
        (!modal && v.closest(MODAL))) return waitForCard();
    if (!image && D.visibleArea(v) < 40000) {
      if (!v.closest('[data-e2e="feed-active-video"]') || v.closest('[aria-hidden="true"]') ||
          v.clientWidth * v.clientHeight < 40000) {
        if (modal) return previewModal(modal, s);
        return waitForCard();
      }
      // 先在屏外铺好新卡片，滑动结束后再按最终坐标校准背景裁切。
      clearTimeout(settleTimer);
      settleTimer = setTimeout(layout, 450);
    }
    clearTimeout(cardTimeout);
    cardTimeout = 0;
    if (arrival && modal && modal.querySelector('#layoutSideCard aside [data-e2e="im-dialog"]')) endArrival();
    const next = JSON.stringify(s);
    const src = (image || v).currentSrc;
    if (generation !== D.gen || video !== v || source !== src || photo !== image || config !== next) {
      const changed = config !== next || !!photo || !!image;
      photo = image;
      generation = D.gen;
      video = v;
      source = src;
      config = next;
      prepareHistory();
      if (!frame || blocked || changed) frame = canvas();
      mix ||= canvas();
      resetAnalysis();
      if (changed) {
        layers.forEach(clearFade);
        painted = false;
        flow = scratch = null;
      }
      limit = s.fps;
      lastTime = null;
      resetBudget(performance.now());
      cancel();
      window.addEventListener('blur', cancel);
      window.addEventListener('focus', sample);
      document.addEventListener('visibilitychange', sample);
    }
    if (!limit) {
      // 仅对负载过高造成的冻结试探恢复。取色失败时不重复尝试。
      if (!painted || photo || v.paused || v.ended || document.hidden || !document.hasFocus() ||
          performance.now() - quality.at < 8000) return;
      limit = 1;
      frame = canvas();
      resetBudget(performance.now());
    }
    watchPanels(v.closest('[data-e2e="feed-active-video"]'), modal || document, s);
    mount(targets(v, s, modal));
    if (modal && layers.size && backdropTimer) clearBackdrop();
    if (!layers.size) {
      if (!watched.size) return stop();
      cancel();
      return;
    }
    // 首帧就绪后在下一次绘制前取色。没有解码数据时保留过渡色，等待媒体事件。
    if (photo) {
      if (limit && lastTime !== src) sample();
      else if (limit && flow) startAnimation();
      return;
    }
    if (limit && !timer && (!video.paused || lastTime !== video.currentTime) && document.hasFocus() && !document.hidden) {
      if (v.readyState >= 2 && v.videoWidth && !v.seeking) firstFrame ||= requestAnimationFrame(firstSample);
    }
  }
  // 复用播放器换片时，活动标记和图文原图会短暂缺失。只冻结已有底色，
  // 不向预加载视频取色。真正离开页面仍在 onNavigate 中同步清理。
  let cardTimeout = 0, syncFrame = 0, settleTimer;
  function waitForCard() {
    if (!video && !pendingModal) return;
    cancel();
    cardTimeout ||= setTimeout(release, 450);
  }

  function queueSync() {
    if (syncFrame || !D.settings?.ambient) return;
    syncFrame = requestAnimationFrame(() => {
      syncFrame = 0;
      sync();
    });
  }

  // 仅在弹层装配期间观察结构变化，私信侧栏晚于 playing 出现也能赶上首屏。
  let arrival, arrivalTimeout, arrivalHref;
  function endArrival() {
    arrival?.disconnect();
    arrival = null;
    clearTimeout(arrivalTimeout);
    openingHref = '';
  }

  function watchArrival() {
    if (arrivalHref === location.href) return;
    endArrival();
    arrivalHref = location.href;
    if (backdropTimer || performance.now() - clickedAt < 1500) openingHref = location.href;
    clickedAt = -Infinity;
    const parts = MODAL + ', #layoutSideCard, aside, [data-e2e="im-dialog"], [data-e2e="feed-active-video"], .slidelist, .xg-video-container, video';
    arrival = new MutationObserver(records => {
      if (syncFrame) return;
      for (const r of records) {
        if (r.type === 'attributes' && r.target.matches(parts)) return queueSync();
        for (const el of r.addedNodes) {
          if (el.nodeType === 1 && el.tagName !== 'CANVAS' &&
              (el.matches(parts) || el.querySelector(parts))) return queueSync();
        }
      }
    });
    arrival.observe(document.documentElement, { childList: true, subtree: true, attributeFilter: ['data-e2e'] });
    arrivalTimeout = setTimeout(() => { endArrival(); queueSync(); }, 3500);
    queueSync();
  }

  function onNavigate() {
    if (!D.settings?.ambient || !D.settings.atmosphere.intensity) return stop();
    if (D.settings.atmosphere.friendVideo && new URLSearchParams(location.search).has('modal_id')) {
      watchArrival();
      if (video && !video.closest(MODAL)) {
        if (openingHref === location.href) cancel();
        else release();
      }
      return;
    }
    endArrival();
    arrivalHref = '';
    if (!recommendation()) return stop();
    if (pendingModal || video?.closest(MODAL)) release();
    queueSync();
  }

  // loadstart 时允许 videoWidth 为零，loadeddata 和 seeked 补上真实画面。
  for (const type of ['loadstart', 'loadeddata', 'seeked']) {
    document.addEventListener(type, e => {
      const v = e.target;
      if (!D.settings?.ambient || !(v instanceof HTMLVideoElement) ||
          !v.closest('[data-e2e="feed-active-video"]')) return;
      if (v === video && type === 'seeked') {
        cancel();
        lastTime = null;
        previousGrid = null;
      }
      queueSync();
    }, true);
  }
  window.navigation?.addEventListener('currententrychange', onNavigate);
  D.ambient = { sync, stop, onNavigate, queueSync, sampleRate: () => video ? sampleRate() : 0 };
})();

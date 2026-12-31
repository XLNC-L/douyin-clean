/* 氛围背景：只在小画布上缩放和混色。跨域视频只绘制，不读取或导出像素。
 * 复用主播放器自检来发现切片、面板和路由变化，采样循环不查询 DOM。 */
(() => {
  'use strict';
  const D = window.__DYC;
  if (!D) return;
  const W = 48, H = 28;
  const layers = new Map();
  let video, frame, mix, history, timer, lastTime, source, config;
  let limit, quality, slow, painted, generation;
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
  function friendPlayer() {
    if (location.hostname !== 'www.douyin.com' || !new URLSearchParams(location.search).has('modal_id')) return;
    const dialog = document.querySelector(MODAL + ' #layoutSideCard aside [data-e2e="im-dialog"]');
    const modal = dialog?.closest(MODAL);
    if (!modal || !D.visibleArea(modal) || modal.closest('[aria-hidden="true"]')) return;
    let current, area = 40000;
    for (const candidate of modal.querySelectorAll('[data-e2e="feed-active-video"] video')) {
      const size = D.visibleArea(candidate);
      if (size > area && !candidate.closest('[aria-hidden="true"]')) {
        current = candidate;
        area = size;
      }
    }
    return current;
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
    if (layer.path !== path) {
      layer.ctx.canvas.style.clipPath = path;
      layer.path = path;
    }
  }

  // 所有分区共用视口坐标系。只在布局变化时计算裁切范围，采样时不读取布局。
  let centerX, centerY;
  function layout() {
    const vw = innerWidth, vh = innerHeight;
    if (!vw || !vh || !video) return;
    const bounds = (photo?.parentElement || video).getBoundingClientRect();
    centerX = (bounds.left + bounds.width / 2) * W / vw;
    centerY = (bounds.top + bounds.height / 2) * H / vh;
    for (const [el, layer] of layers) {
      if (layer.type === 'surround') excludeVideo(el, layer);
      const r = layer.ctx.canvas.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      // 收起的导航固定取展开位置，避免移入时出现空白。
      // 侧栏滑入时可能仍位于视口外，先复用相邻边缘，避免采到黑色。
      const x = Math.max(0, Math.min(vw - r.width, r.left));
      const y = Math.max(0, Math.min(vh - r.height, r.top));
      const crop = [x * W / vw, y * H / vh, Math.min(W, r.width * W / vw), Math.min(H, r.height * H / vh)];
      if (layer.crop && crop.every((n, i) => n === layer.crop[i])) continue;
      layer.crop = crop;
      if (painted) display(layer);
    }
  }

  // 预先观察收起的面板，在有尺寸的首帧用缓存上色。只在开合时重新选区。
  let sideObserver;
  let observer, panelObserver, cardObserver, watchedCard;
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
    let refresh = watchedCard !== card;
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
      if (!card) return;
      cardObserver = new MutationObserver(records => {
        if (!video?.isConnected) return;
        const changed = records.some(r => r.type === 'attributes' ||
          [...r.addedNodes, ...r.removedNodes].some(el => el.nodeType === 1 &&
            (el.matches('#videoSideCard, #videoSideBar, #chapterVideoSideCard, aside, [data-e2e="im-dialog"]') ||
             el.querySelector('[data-e2e="im-dialog"]'))));
        if (changed) sync(video);
      });
      cardObserver.observe(card, { childList: true });
      for (const el of panels) {
        cardObserver.observe(el, { attributeFilter: ['class'], childList: true });
        if (el.matches('aside')) cardObserver.observe(el.parentElement, { childList: true });
      }
    }
  }
  function mount(found) {
    if (!observer) observer = new ResizeObserver(layout);
    for (const [el, l] of layers) {
      if (l.type !== found.get(el) || l.ctx.canvas.parentElement !== el) detach(el, l);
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
      layers.set(el, { ctx, type, light, stopAvatars });
      observer.observe(ctx.canvas);
      // 抽屉移出视口后保留最后一帧，滑回时立即补色，无需逐帧读布局。
      if (type === 'side' && window.IntersectionObserver) {
        sideObserver ??= new IntersectionObserver(entries => {
          for (const entry of entries) {
            const layer = layers.get(entry.target.parentElement);
            if (layer?.ctx.canvas !== entry.target) continue;
            layer.offscreen = !entry.isIntersecting;
            if (painted && !layer.offscreen) display(layer);
          }
        });
        sideObserver.observe(ctx.canvas);
      }
    }
    layout();
  }

  function display({ ctx, light, crop, offscreen }) {
    if (!crop || offscreen) return;
    const s = D.settings.atmosphere;
    ctx.fillStyle = light ? '#f6f7fa' : '#10121a';
    ctx.fillRect(0, 0, W, H);
    // 同一主题用同一底色和混合强度，避免评论区与视频之间出现明暗分界。
    const strength = Math.min(1, s.intensity / 100 * (s.vivid ? 1.22 : 1));
    ctx.globalAlpha = strength * (light ? .28 : .88);
    ctx.drawImage((scratch || history).canvas, ...crop, 0, 0, W, H);
    if (ctx.canvas.style.visibility) ctx.canvas.style.removeProperty('visibility');
    ctx.globalAlpha = 1;
  }

  function draw(s) {
    frame.drawImage(photo || video, 0, 0, W, H);
    // 将四周分别延伸到对应半幅，再模糊融合，避免中心主体盖过边缘颜色。
    const src = frame.canvas;
    mix.drawImage(src, 0, 0);
    mix.globalAlpha = s.edge / 100;
    mix.drawImage(src, 0, 0, 6, H, 0, 0, W/2, H);
    mix.drawImage(src, W-6, 0, 6, H, W/2, 0, W/2, H);
    mix.globalAlpha *= .6;
    mix.drawImage(src, 0, 0, W, 4, 0, 0, W, H/2);
    mix.drawImage(src, 0, H-4, W, 4, 0, H/2, W, H/2);
    mix.globalAlpha = 1;
    history.globalAlpha = painted ? 1 - s.smooth * .0085 : 1;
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
        layers.forEach(display);
      }
      // 取色只更新目标帧。动画单独推进，避免新样本直接跳到屏幕上。
      startAnimation();
    } else {
      // 经典模式只在两次取色之间插值，首帧、暂停和关闭柔化时直接显示。
      if (!scratch || video.paused || !s.smooth) {
        scratch = scratch || canvas();
        scratch.drawImage(history.canvas, 0, 0);
        layers.forEach(display);
      } else {
        blendStart = performance.now();
        // 新样本到来前持续插值，避免每个采样周期末尾出现静止段。
        // 柔和度已在 history 混色时生效，零值仍直接显示。
        blendDuration = 1000 / sampleRate();
      }
    }
    painted = true;
  }

  // 在 48×28 的共享画布上推进颜色，所有区域只裁切同一帧。
  // 旧色围绕播放器中心放大，新色在中心混入得更快，形成向外传播的色带。
  let flow, scratch, raf, tick, due, blendStart, blendDuration, sampleDue, phase = 0;
  function sampleRate() {
    return Math.min(limit, video.videoWidth * video.videoHeight >= 7000000 ? 3 : 12);
  }
  function startAnimation() {
    if ((flow || blendDuration) && !raf && limit && !video.paused && !document.hidden && document.hasFocus()) {
      tick = due = performance.now();
      raf = requestAnimationFrame(advance);
    }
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
    if (!flow) {
      const remaining = blendStart + blendDuration - now;
      scratch.globalAlpha = remaining <= 0 ? 1 : elapsed / (remaining + elapsed);
      scratch.drawImage(history.canvas, 0, 0);
      scratch.globalAlpha = 1;
      layers.forEach(display);
      if (remaining <= 0) {
        cancelAnimationFrame(raf);
        raf = blendDuration = 0;
      }
      return;
    }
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
    const wave = scratch.createRadialGradient(x, y, 0, x, y, 56);
    for (let i = 0; i <= 28; i++) {
      const alpha = .085 * (1 + Math.cos(i * .56 - phase * 3));
      wave.addColorStop(i / 28, 'rgba(0,0,0,' + alpha + ')');
    }
    scratch.fillStyle = wave;
    scratch.fillRect(0, 0, W, H);
    layers.forEach(display);
  }

  function cancel() {
    cancelAnimationFrame(raf);
    raf = blendDuration = sampleDue = 0;
    clearTimeout(timer);
    timer = 0;
  }

  // 每两秒检查一次实际解码掉帧比例。连续慢采样也降频，持续超预算则冻结到换片。
  function budget(start) {
    slow = performance.now() - start > 8 ? slow + 1 : 0;
    let overloaded = slow >= 2;
    if (video.getVideoPlaybackQuality && start - quality.at >= 2000) {
      const q = video.getVideoPlaybackQuality();
      const total = q.totalVideoFrames - quality.total;
      if (total >= 24 && q.droppedVideoFrames - quality.dropped > total * .035) overloaded = true;
      quality = { at: start, total: q.totalVideoFrames, dropped: q.droppedVideoFrames };
    }
    if (overloaded) {
      limit = limit > 2 ? 2 : limit === 2 ? 1 : 0;
      slow = 0;
    }
  }

  function sample() {
    clearTimeout(timer);
    timer = 0;
    if (!video || !video.isConnected || document.hidden || !document.hasFocus() || !limit ||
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

  function stop() {
    cancel();
    for (const [el, l] of layers) detach(el, l);
    observer?.disconnect();
    observer = null;
    sideObserver?.disconnect();
    sideObserver = null;
    panelObserver?.disconnect();
    watched.clear();
    cardObserver?.disconnect();
    watchedCard = null;
    photo = null;
    video = frame = mix = history = flow = scratch = null;
    painted = false;
    window.removeEventListener('blur', cancel);
    window.removeEventListener('focus', sample);
    document.removeEventListener('visibilitychange', sample);
  }

  function sync(v) {
    const s = D.settings.atmosphere;
    const shared = D.settings.ambient && s.intensity && s.friendVideo && friendPlayer();
    if (!D.settings.ambient || !s.intensity || (!shared && !recommendation())) {
      if (video) stop();
      return;
    }
    if (shared) {
      D.syncFriendHead?.();
      v = shared;
    }
    else if (v === undefined) v = D.playingVideo();
    const active = !shared && document.querySelector('[data-e2e="feed-active-video"]');
    let image;
    if (active && (!v || !active.contains(v) || D.visibleArea(v) < 40000)) {
      const clock = active.querySelector('video');
      if (clock && !D.visibleArea(clock) && D.visibleArea(active) >= 40000 &&
          active.querySelector('.focusPanel .dySwiperSlide')) {
        image = currentPhoto(active);
        if (!image) return stop();
        v = clock;
      }
    }
    if (!v || !v.closest('[data-e2e="feed-active-video"], .recommend-slidelist') ||
        (!shared && v.closest(MODAL)) || v.closest('[data-e2e="living-container"], [class*="LivePlayer_"]') ||
        (!image && (D.visibleArea(v) < 40000 || !v.videoWidth))) return stop();
    const next = JSON.stringify(s);
    const src = (image || v).currentSrc;
    if (generation !== D.gen || video !== v || source !== src || photo !== image || config !== next) {
      const changed = config !== next || !!photo || !!image;
      photo = image;
      generation = D.gen;
      video = v;
      source = src;
      config = next;
      if (!frame) { frame = canvas(); mix = canvas(); history = canvas(); }
      if (changed) {
        painted = false;
        flow = scratch = null;
      }
      limit = s.fps;
      lastTime = null;
      slow = 0;
      const q = v.getVideoPlaybackQuality?.();
      quality = { at: performance.now(), total: q?.totalVideoFrames, dropped: q?.droppedVideoFrames };
      cancel();
      window.addEventListener('blur', cancel);
      window.addEventListener('focus', sample);
      document.addEventListener('visibilitychange', sample);
    }
    if (!limit && !painted) return;
    const modal = shared ? v.closest(MODAL) : null;
    watchPanels(v.closest('[data-e2e="feed-active-video"]'), modal || document, s);
    mount(targets(v, s, modal));
    if (!layers.size) {
      if (!watched.size) return stop();
      cancel();
      return;
    }
    // 起播与换清晰度优先，避开媒体事件里的同步绘制。
    if (photo) {
      if (limit && lastTime !== src) sample();
      else if (limit && flow) startAnimation();
      return;
    }
    if (limit && !timer && (!video.paused || lastTime !== video.currentTime) && document.hasFocus() && !document.hidden) {
      timer = setTimeout(sample, 80);
    }
  }
  // 站内导航无需等下一次播放或轮询，暂停中的背景也要立即卸载。
  function onNavigate() {
    if (video && (video.closest(MODAL) || !recommendation())) stop();
  }
  window.navigation?.addEventListener('currententrychange', onNavigate);
  D.ambient = { sync, stop, onNavigate };
})();

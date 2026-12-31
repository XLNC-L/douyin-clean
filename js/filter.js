/* 信息流过滤调度。每次切换都重新检查活动卡片，手动导航优先。
 * 只使用抖音原生切换，不操作视频的暂停、播放或静音状态。 */
(() => {
  const D = window.__DYC;
  if (!D) return;

  const { activeCard, activeVideo, cardId, detect, liveHit, LIVE_PLAYER_SEL } = D.feedSignals;
  const enabled = () => D.settings?.filter !== false;
  const liveEnabled = () => D.settings?.live !== false;

  // 连续跳过这么多条直播后先停一下，避免推荐流全是直播时无限切。
  // 原来只给 5 条，实测正常推荐流里连着六七条直播很常见，数到 5 就进 20 秒冷却，
  // 用户感受到的就是"忽然不跳了"。放宽到 15，并把冷却压到 10 秒。
  const STRONG_HIT_RE = /^(购物卡片|广告标识|电商浮层|推广浮层|推广按钮|手动屏蔽|ad|直播)/;
  const MAX_LIVE_STREAK = 15;
  let liveStreak = 0;
  let liveCooldownUntil = 0;     // 直播冷却截止时间：冷却期内不再跳直播，也不重判
  // 媒体代次可能早于轮播动画变化。过滤按外层活动卡片和视频 ID 独立跟踪。
  function freshState(card = null, id = '') {
    return { card, id, slot: card?.closest(D.SEL.feedItem) || card, passes: 0, last: 0, firstAt: Date.now(), blocked: false,
      attempt: 0, rounds: 0, retryAt: 0, returned: false, backUntil: 0 };
  }
  let st = freshState();
  let lastSkip = 0;
  let judgeTimer = 0;
  let due = 0;
  let feedRoot = null;
  let probeUntil = 0;

  // ---------- 判定诊断日志 ----------
  // 「该跳没跳」带随机性（容器晚到 / 布局瞬时异常 / 切条被手动操作打断），
  // 只靠现场重试很难抓到。这里把关键节点记进环形缓冲，用户在 popup 里
  // 一键复制，就能把当时的现场发回来，不用打开 DevTools。
  // 只记关键节点和"结构发生变化的未命中"，不记每一次扫描 ——
  // 单条视频 60 秒窗口内有 120 次扫描，全记会把有用记录挤掉。
  const DIAG_MAX = 600;
  let diag = [];
  let diagSeq = 0;
  let lastMissKey = '';

  function diagAdd(kind, data) {
    diag.push(Object.assign({ n: ++diagSeq, t: Date.now(), kind }, data || {}));
    if (diag.length > DIAG_MAX) diag.splice(0, diag.length - DIAG_MAX);
  }

  // 判定依赖的结构快照：视频尺寸、时长、是否在播、在播视频是否对得上、
  // 卡片里的 feed-live 容器尺寸、LivePlayer 容器是否存在。
  // 这些正是"第一次不跳、划回才跳"时最需要比对的东西。
  function snapOf(video) {
    const out = { gen: D.gen, passes: st.passes, blocked: st.blocked };
    if (!video || !video.getBoundingClientRect) return out;
    const vr = video.getBoundingClientRect();
    out.vw = Math.round(vr.width);
    out.vh = Math.round(vr.height);
    out.paused = video.paused;
    const d = video.duration;
    out.dur = d === Infinity ? 'inf' : (typeof d === 'number' && isFinite(d) ? Math.round(d * 10) / 10 : String(d));
    out.same = D.playingVideo() === video ? 1 : 0;
    out.livePlayer = video.closest(LIVE_PLAYER_SEL) ? 1 : 0;
    const card = D.feedCard(video) || video.parentElement;
    out.live = [];
    if (card) {
      let n = 0;
      for (const el of card.querySelectorAll('[data-e2e="feed-live"]')) {
        if (++n > 5) break;
        const r = el.getBoundingClientRect();
        out.live.push(Math.round(r.width) + 'x' + Math.round(r.height));
      }
    }
    return out;
  }

  // 只在当前文档内记录已跳过和已手动返回的内容，刷新或新开标签页后自然重置。
  // 视频按 ID 匹配，缺少 ID 的直播只认原轮播槽位，避免同主播的新卡被放行。
  const respectBack = () => D.settings?.respectBack !== false;
  const byId = new Map();
  let bySlot = new WeakMap();
  let gestureAt = 0;
  let gestureCard = null;
  let touchY = null;

  function rememberSkip(state) {
    const entry = { id: state.id, returned: false };
    bySlot.set(state.slot, entry);
    if (state.id) byId.set(state.id, entry);
  }

  function checkReturn(state, manual) {
    if (!respectBack()) return;
    const entry = (state.id && byId.get(state.id)) || bySlot.get(state.slot);
    if (!entry || (state.id && entry.id && entry.id !== state.id)) return;
    // 卡片刚出现时 ID 可能尚未写入，补齐后即使播放器被重建也能认出。
    if (state.id && !entry.id) {
      entry.id = state.id;
      byId.set(state.id, entry);
    }
    if (manual && !entry.returned) {
      entry.returned = true;
      diagAdd('manual-back', { gen: D.gen });
    }
    state.returned = entry.returned;
  }

  function syncCard(card) {
    const id = cardId(card);
    const slot = card.closest(D.SEL.feedItem) || card;
    if (slot === st.slot && !(id && st.id && id !== st.id)) {
      st.card = card;
      if (id && !st.id) {
        st.id = id;
        checkReturn(st, Date.now() < st.backUntil);
      }
      return;
    }

    const next = freshState(card, id);
    if (st.attempt) {
      diagAdd('done', { i: st.attempt - 1, use: 'card' });
      if (respectBack()) rememberSkip(st);
    }
    // 只把刚发生的真实反向手势认作首次手动返回。之后再经过此条无需重复手势。
    if (gestureCard === st && st.backGesture) next.backUntil = gestureAt + 2500;
    checkReturn(next, Date.now() < next.backUntil);
    st = next;
  }

  function onNavigate(e) {
    if (!e.isTrusted || !D.route.feed || (!enabled() && !liveEnabled())) return;
    if (e.type === 'keydown' && !['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown'].includes(e.key)) return;
    if (e.type === 'wheel' && (!e.deltaY || e.ctrlKey)) return;
    if (e.type === 'pointerdown' && e.pointerType !== 'touch' &&
        !e.target.closest?.('[data-e2e="video-switch-prev-arrow"], [data-e2e="video-switch-next-arrow"]')) return;
    if (e.target.closest?.('input, textarea, [contenteditable="true"]')) return;
    if (e.type === 'wheel' && e.target.closest?.(D.SIDE_SEL + ', [data-e2e="comment-list"], [class*="comment-panel"]')) return;
    const card = activeCard();
    if (card) syncCard(card);
    if (e.type === 'pointerdown' && e.pointerType === 'touch') touchY = e.clientY;
    st.backGesture = (e.type === 'wheel' && e.deltaY < 0) ||
      (e.type === 'keydown' && (e.key === 'ArrowUp' || e.key === 'PageUp')) ||
      (e.type === 'pointerdown' && !!e.target.closest?.('[data-e2e="video-switch-prev-arrow"]')) ||
      (e.type === 'touchend' && touchY !== null && e.changedTouches[0]?.clientY > touchY + 10);
    if (e.type === 'touchend') touchY = null;
    gestureAt = Date.now();
    gestureCard = st;
    if (st.attempt || st.blocked) diagAdd('abort', { why: 'user-act' });
    st.attempt = 0;
    st.blocked = false;
    st.retryAt = 0;
    probeUntil = gestureAt + 1800;
    schedule(60);
  }

  for (const type of ['wheel', 'keydown', 'pointerdown', 'touchend']) {
    window.addEventListener(type, onNavigate, { capture: true, passive: true });
  }

  // 每次复核只允许一种动作，执行前重新验证活动卡片与命中原因。
  const SWITCH_TRIES = 3;
  const SWITCH_RECHECK = 400;        // 每次尝试后多久复核（抖音换片通常在几百毫秒内完成）
  const SWITCH_MIN_GAP = 500;        // 两次切条之间的最小间隔
  const SWITCH_RETRY_DELAY = 1000;   // 三次都失败后隔多久重新判定

  // 找承载信息流的可滚动容器（抖音是 scroll-snap，滚一屏会吸附到下一条）
  function scrollTarget(video) {
    let node = video && video.parentElement;
    while (node && node !== document.body) {
      const cs = getComputedStyle(node);
      if (/(auto|scroll)/.test(cs.overflowY) && node.scrollHeight > node.clientHeight + 50) return node;
      node = node.parentElement;
    }
    return null;
  }

  // 离当前视频最近、且可见的"下一条"箭头。页面上可能同时存在多个（含隐藏 /
  // 旧卡片里的），以前用 querySelector 取第一个经常会点到别的容器 ——
  // 实测就是"连点三次都没切走"。
  // 不能再按"距视频左右 260px"筛：评论面板打开时视频只有 1414 宽，
  // 而箭头在 x≈1996（贴着评论面板左侧），距离 580px，会被整批排除。
  function nearestArrow(video) {
    const vr = video.getBoundingClientRect();
    let best = null;
    let bestD = Infinity;
    let n = 0;
    for (const a of document.querySelectorAll(D.SEL.nextArrow)) {
      if (++n > 8) break;
      const r = a.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) continue;
      if (r.right <= 0 || r.left >= window.innerWidth) continue;      // 必须在视口内
      const d = Math.abs((r.top + r.bottom) / 2 - (vr.top + vr.bottom) / 2);
      if (d > Math.max(vr.height, 240)) continue;                     // 垂直方向大致同一屏
      if (d < bestD) { bestD = d; best = a; }
    }
    return best;
  }

  // 合成 click 有时不触发抖音的 React 处理，补齐完整指针序列再补一次 click。
  function clickReal(el) {
    const r = el.getBoundingClientRect();
    const opt = {
      bubbles: true, cancelable: true, composed: true,
      clientX: r.left + r.width / 2, clientY: r.top + r.height / 2,
      button: 0, buttons: 1, pointerId: 1, isPrimary: true, pointerType: 'mouse'
    };
    try {
      el.dispatchEvent(new PointerEvent('pointerover', opt));
      el.dispatchEvent(new PointerEvent('pointerenter', opt));
      el.dispatchEvent(new PointerEvent('pointerdown', opt));
      el.dispatchEvent(new MouseEvent('mousedown', opt));
      el.dispatchEvent(new PointerEvent('pointerup', { ...opt, buttons: 0 }));
      el.dispatchEvent(new MouseEvent('mouseup', { ...opt, buttons: 0 }));
      el.dispatchEvent(new MouseEvent('click', { ...opt, buttons: 0 }));
    } catch (e) {
      try { el.click(); } catch (e2) { /* 忽略 */ }
    }
  }

  function switchAttempt(video, i) {
    const arrow = nearestArrow(video);
    if (i === 0 && arrow) {
      clickReal(arrow);
      return;
    }
    if (i === 1) {
      const node = scrollTarget(video);
      if (node) {
        node.scrollBy({ top: node.clientHeight, behavior: 'auto' });
        return;
      }
      if (arrow) {
        clickReal(arrow);
        return;
      }
    }
    const target = document.activeElement || document.body;
    const ke = { key: 'ArrowDown', code: 'ArrowDown', keyCode: 40, which: 40, bubbles: true, cancelable: true };
    target.dispatchEvent(new KeyboardEvent('keydown', ke));
    target.dispatchEvent(new KeyboardEvent('keyup', { ...ke, keyCode: 0 }));
  }

  // 所有入口共用一个定时器。到期只唤醒判定，不捕获旧 video，也不直接发第二次切条。
  function schedule(delay) {
    const at = Date.now() + delay;
    if (judgeTimer && due <= at) return;
    clearTimeout(judgeTimer);
    due = at;
    judgeTimer = setTimeout(() => {
      judgeTimer = 0;
      judge();
    }, delay);
  }

  // 只观察轮播区域的活动标记，首屏拉流、直播播放器重建时不依赖 playing 事件。
  const observer = new MutationObserver(records => {
    if (records.some(r => r.target.matches(D.SEL.activeCard) || r.target === st.card)) {
      probeUntil = Date.now() + 1800;
      schedule(0);
    }
  });

  function watchFeed(root) {
    if (root === feedRoot) return;
    observer.disconnect();
    feedRoot = root;
    if (root) observer.observe(root, { subtree: true, attributes: true, attributeFilter: ['data-e2e', 'data-e2e-vid'] });
  }

  // 把最近一次判定结果写到 DOM 上：不打开调试、不进隔离世界，也能从外部
  // 一眼看到"当前这条被判成了什么"，排查误判/漏判时最省事（每次判定最多写一次）。
  function publish(reason, cost) {
    try {
      document.documentElement.setAttribute('data-dyc-judge', JSON.stringify({
        gen: D.gen,
        reason: reason || null,
        passes: st.passes,
        blocked: st.blocked,
        cost: cost == null ? null : cost,
        ts: Date.now()
      }));
    } catch (e) { /* 忽略 */ }
  }

  function judge() {
    if (!D.route.feed || document.hidden || (!enabled() && !liveEnabled())) return;
    const now = Date.now();
    const current = D.playingVideo();
    if (current && D.isOverlayVideo(current)) return;
    const active = activeCard();
    const root = active?.closest(D.SEL.feedWrap) || document.querySelector(D.SEL.feedWrap);
    watchFeed(root);
    // 切换时活动标记可能短暂消失。禁止退回刚滚走的旧卡或预加载视频。
    const fallback = current && !current.closest('[data-e2e="feed-video"]') &&
      (current.closest(D.SEL.feedItem) || (!root && current.closest('.slider-video')));
    const card = active || fallback;
    if (!card) {
      if (now < probeUntil) schedule(80);
      return;
    }
    syncCard(card);
    const rect = card.getBoundingClientRect();
    const view = root?.getBoundingClientRect();
    // 活动标记先于动画更新。等待落位，避免动画中点箭头被吞掉或多滑一条。
    if (!D.settingsReady || !rect.height || !rect.width ||
        D.visibleArea(card) < rect.width * rect.height * 0.65 ||
        (view?.height && Math.abs(rect.top - view.top) > Math.max(12, view.height * 0.04))) {
      if (now - st.firstAt < 2000 || now < probeUntil) schedule(45);
      return;
    }

    if (st.returned && respectBack()) {
      publish('已手动返回，刷新前不再跳过', 0);
      return;
    }
    // 手势之前的旧卡多留一点时间让抖音完成切换；新卡落位后可立即判定。
    const quietUntil = gestureAt + (gestureCard === st ? 600 : 150);
    const readyAt = Math.max(quietUntil, st.retryAt);
    if (now < readyAt) { schedule(readyAt - now); return; }
    if (st.rounds >= 3) return;
    if (st.attempt >= SWITCH_TRIES) {
      st.attempt = 0;
      st.blocked = false;
      st.rounds++;
      diagAdd('giveup', { fails: st.rounds });
      st.retryAt = now + SWITCH_RETRY_DELAY;
      schedule(SWITCH_RETRY_DELAY);
      return;
    }
    const age = now - st.firstAt;
    // 结构信号常晚一两帧出现。首屏密集复核，停留时间长时降频。
    const interval = age < 600 ? 90 : age < 2400 ? 220 : age < 12000 ? 500 : age < 60000 ? 1000 : 3000;
    if (!st.blocked && now - st.last < interval) {
      schedule(interval - (now - st.last));
      return;
    }
    st.last = now;
    st.passes++;
    const video = activeVideo(card, current);
    const t0 = performance.now();
    const reason = (liveEnabled() && liveHit(video, card)) || (enabled() && detect(video, card)) || '';
    const cost = Math.round(performance.now() - t0);
    publish(reason, cost);

    if (!reason) {
      st.attempt = 0;
      st.blocked = false;
      if (video) {
        const snap = snapOf(video);
        const key = [snap.gen, snap.vw, snap.vh, snap.dur, snap.paused, snap.same, snap.livePlayer, snap.live.join(',')].join('|');
        if (key !== lastMissKey || now - (diag.length ? diag[diag.length - 1].t : 0) > 2000) {
          lastMissKey = key;
          diagAdd('miss', Object.assign({ cost, en: enabled() ? 1 : 0, lv: liveEnabled() ? 1 : 0 }, snap));
        }
        if (age > 1200) liveStreak = 0;
      }
      schedule(interval);
      return;
    }

    if (D.safeMode || (video?.paused && !STRONG_HIT_RE.test(reason))) {
      st.blocked = false;
      st.attempt = 0;
      schedule(500);
      return;
    }
    const isLive = reason.startsWith('直播');
    const allowedAt = Math.max(lastSkip + SWITCH_MIN_GAP, isLive ? liveCooldownUntil : 0);
    if (now < allowedAt) {
      st.retryAt = allowedAt;
      st.last = 0;
      schedule(allowedAt - now);
      return;
    }
    // 给同时到达的真实滚轮 / 按键留出一个短窗口。下一轮要重新命中才能切。
    if (!st.blocked) {
      st.blocked = true;
      st.retryAt = now + 55;
      st.last = 0;
      schedule(55);
      return;
    }
    if (!st.attempt) {
      if (isLive && liveStreak >= MAX_LIVE_STREAK) {
        liveStreak = 0;
        liveCooldownUntil = now + 10000;
        diagAdd('cooldown-start', { ms: 10000 });
        schedule(10000);
        return;
      }
      liveStreak = isLive ? liveStreak + 1 : 0;
      D.log('filter: 识别到', reason, '，跳过该视频');
      diagAdd('hit', Object.assign({ reason, cost, age }, snapOf(video)));
    }
    const i = st.attempt++;
    lastSkip = now;
    st.retryAt = now + SWITCH_RECHECK;
    diagAdd('switch', { i, gen: D.gen });
    schedule(SWITCH_RECHECK);
    switchAttempt(video || card, i);
  }

  D.filter = {
    checkAd: judge,
    start() {
      D.feedPopups.start(diagAdd);
      probeUntil = Date.now() + 4000;
      schedule(0);
    },
    forceCheck() {
      st.last = 0;
      st.rounds = 0;
      judge();
    },
    applySettings() {
      if (!respectBack()) {
        byId.clear();
        bySlot = new WeakMap();
        st.returned = false;
      }
      if (!enabled() && !liveEnabled()) {
        this.reset();
        return;
      }
      st.last = 0;
      this.start();
    },
    probe() {
      const v = D.playingVideo();
      if (!v) return null;
      return {
        hit: detect(v) || null,
        live: liveEnabled() ? (liveHit(v) || null) : null,
        gen: D.gen,
        passes: st.passes,
        muted: v.muted,
        paused: v.paused
      };
    },
    // 诊断日志：popup 的「复制判定日志」通过 dyc:get-diag 消息取走
    diag() { return diag.slice(); },
    clearDiag() { diag = []; lastMissKey = ''; },
    reset() {
      clearTimeout(judgeTimer);
      judgeTimer = 0;
      watchFeed(null);
      st = freshState();
      probeUntil = 0;
      lastSkip = 0;
      liveStreak = 0;
      liveCooldownUntil = 0;
      gestureCard = null;
      gestureAt = 0;
      touchY = null;
      D.feedPopups.reset();
    }
  };
})();

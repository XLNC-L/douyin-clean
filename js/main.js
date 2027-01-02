/* 主控：页面模式、启动、新视频检测、失焦暂停、调试
 *
 * 新视频检测有两路，互为兜底：
 * 1) loadedmetadata / play / playing 事件（捕获阶段，正常路径，零开销）；
 * 2) 每秒一次的身份比对（只比 video 元素引用，不做 DOM 查询/样式读取），
 *    用于页面在事件之外切换视频的少数情况。这个开销可以忽略，但能保证功能不漏。
 */
(() => {
  const D = window.__DYC;
  if (!D) return;

  const html = document.documentElement;

  // 无条件打印版本横幅：排查"扩展已更新但页面还在跑旧代码"时，
  // 对照控制台这里的版本号与 chrome://extensions 显示的是否一致即可分辨。
  console.log('%c[抖音净播] v' + D.VER + ' 已注入', 'color:#25f4ee;font-weight:bold');
  let bootTimer = 0;
  let href = location.href;
  let lastVideo = null;
  let lastGenAt = 0;
  let lastSig = "";
  let lastCard = null;
  let lastPoster = '';
  let lastVid = '';
  let wideX = -1;
  let lastCmOpen = null;


  // 上下切换箭头不做任何位置接管：保持抖音原生位置、原生显隐与结构，
  // 面板里只提供「切换箭头」隐藏开关（CSS 直接 display:none）。

  // ---------- 窄窗口：把评论面板夹回视口 ----------
  // 真机实测（2026-12，视口 620~700）：抖音给播放器卡片一个 428px 的最小宽度，
  // 评论面板固定 300px，两者相加 728px。视口小于 728 时面板右缘直接被裁，
  // 右上角的关闭 × 与顶部按钮都跑到屏幕外（用户反馈"缩窗口按钮卡没"）。
  // 抖音自己不会重排 —— 卡片缩窄后面板仍停在原来的 left。这里用 transform 把面板
  // 整体平移到视口内：只动绘制位置，不改它的宽高与内部滚动，抖音重渲染也不会打架。
  const CM_PANEL_ATTR = 'data-dyc-cm-panel';
  // 记住当前被接管的面板节点：没有面板时 clearCmPanel 直接返回，
  // 不用每 200ms 做一次全文档属性查询（长时间刷视频时这点开销会累积）。
  let cmPanelEl = null;

  function clearCmPanel() {
    if (!cmPanelEl) return;
    cmPanelEl.style.transform = '';
    delete cmPanelEl.dataset.dycDx;
    cmPanelEl.removeAttribute(CM_PANEL_ATTR);
    cmPanelEl = null;
  }

  // ---------- 私信 / 消息抽屉：把视频向左让开 ----------
  // 真机实测（2026-12，视口 2048）：点头像右边的「消息」打开的是贴右缘的 <aside>
  // （356×938，top=56）。抖音只把它浮在视频上、不进布局，视频仍是全宽 1980，
  // 右缘被压住约 288px —— 和评论区完全不同（评论面板是抖音自己布局的一部分，会自己缩）。
  // 这里照评论区的方式自己让位：按面板实测宽度把卡片 / 播放器一起缩窄，视频左对齐。
  // 面板收起时 aside 会缩成 0 宽（实测 left=2048、w=0），自然不再命中。
  const IM_CLASS = 'dyc-im';
  let imW = 0;

  function imPanel() {
    for (const el of document.querySelectorAll('aside, [data-e2e*="im-"], [class*="chatPanel"], [class*="ChatPanel"]')) {
      const r = el.getBoundingClientRect();
      if (r.width < 280 || r.width > 560) continue;
      if (r.height < 400) continue;
      if (r.right < innerWidth - 8) continue;   // 必须贴右缘
      if (r.top > 120) continue;                // 顶栏之下、不能是整页浮层
      return r;
    }
    return null;
  }

  function syncIm() {
    // 评论区打开时抖音已经自己让过位了，再叠一层会把画面压得太窄
    const r = html.classList.contains('dyc-cm') ? null : imPanel();
    if (!r) {
      if (imW) {
        imW = 0;
        html.classList.remove(IM_CLASS);
        html.style.removeProperty('--dyc-im-w');
      }
      return;
    }
    const w = Math.round(r.width);
    if (w !== imW || !html.classList.contains(IM_CLASS)) {
      imW = w;
      html.style.setProperty('--dyc-im-w', w + 'px');
      html.classList.add(IM_CLASS);
    }
  }

  // ---------- 评论区标题栏 / 关闭 ×：不许被浮层规则带走 ----------
  // 评论面板在不同视频下挂的层级不一样（有时整个面板挂在 .slider-video 的直接子层里），
  // 那一层一旦被"浮层收起"的 opacity:0 命中，标题栏和关闭 × 会跟视频浮层一起消失。
  // 这里沿面板向上检查，把被隐形的层逐个恢复（CSS 见 [data-dyc-panel-keep]）。
  let cmKept = [];

  function clearCmKept() {
    for (const el of cmKept) el.removeAttribute(PANEL_KEEP);
    cmKept = [];
  }

  function keepCmHeader() {
    if (!html.classList.contains('dyc-cm')) { clearCmKept(); return; }
    const panel = D.sidePane;
    if (!panel) { clearCmKept(); return; }
    const need = [];
    // 旧侧栏可能仍占宽但已被站点主动隐藏，只恢复被插件收起的祖先。
    let el = panel.parentElement;
    for (let i = 0; i < 14 && el && el !== document.body; i++, el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (parseFloat(cs.opacity) < 0.99 || cs.pointerEvents === 'none' || cs.visibility === 'hidden') {
        need.push(el);
      }
      if (el.classList.contains('slider-video')) break;
    }
    for (const el of cmKept) if (need.indexOf(el) < 0) el.removeAttribute(PANEL_KEEP);
    for (const el of need) el.toggleAttribute(PANEL_KEEP, true);
    cmKept = need;
  }

  function fitCmPanel() {
    if (!html.classList.contains('dyc-cm') || innerWidth >= 780) {
      clearCmPanel();
      return;
    }
    let panel = cmPanelEl;
    if (!panel || !panel.isConnected) {
      cmPanelEl = null;
      const list = D.sidePane;
      if (!list) return;
      // 面板容器优先用抖音自己的「侧边面板框架」：实测两个分支
      // （LookModalFrameFast / LookModalFrame）都稳定带这个词，且当前视口下宽度约 300，
      // 评论列表、顶部标题栏和右上角的关闭 × 都在这个框架内 —— 平移它，× 才会跟着回到视口。
      // 只认列表自己那一层会漏掉 ×（它是列表的兄弟、绝对定位在框架右上角）。
      panel = list.closest(D.SIDE_SEL);
      if (!panel) {
        let el = list.parentElement;
        for (let i = 0; i < 8 && el && el !== document.body; i++, el = el.parentElement) {
          const r = el.getBoundingClientRect();
          if (r.width > 520) break;
          if (r.height > 200 && el.querySelector('[class*="comment-header"]')) { panel = el; break; }
        }
      }
      if (!panel) return;
      panel.setAttribute(CM_PANEL_ATTR, '');
      cmPanelEl = panel;
    }
    // getBoundingClientRect 含当前 transform，先把它加回去还原"原始位置"
    const cur = Number(panel.dataset.dycDx || 0);
    const r = panel.getBoundingClientRect();
    // 私信抽屉也贴右缘时，评论面板要停在它左边，不能被盖住
    const edge = innerWidth - 8 - (imW > 0 ? imW : 0);
    const dx = Math.max(0, Math.round(r.right + cur - edge));
    if (dx === cur) return;
    panel.style.transform = dx ? 'translateX(-' + dx + 'px)' : '';
    panel.dataset.dycDx = dx;
  }

  // ---------- 分享 / 更多面板：把它的容器从"浮层收起"状态里救出来 ----------
  // 真机实测（2026-12）：分享面板挂在右侧互动栏容器内部（面板自身 z-index 998，
  // 容器只有 50px 宽）。浮层收起时那条互动栏被 opacity:0 + pointer-events:none，
  // 挂在里面的分享面板会跟着一起"消失"——面板底部的「复制链接 / 保存本地」
  // 命中测试落到外层 xgplayer-video-info-wrap 上，表现为"看得见但点不到"。
  // opacity 是组效果，只给面板自己提权无效，必须把被隐藏的那一层容器恢复。
  const PANEL_KEEP = 'data-dyc-panel-keep';
  let keptHosts = [];           // 已经恢复的容器：单向保持，等面板消失再收回

  function syncSharePanel() {
    // 分享面板是按需挂载的：只有真正弹出时才有这个节点、且尺寸不为 0。
    // 真机复现（2026-12）：弹出后它的底部「复制链接」正好落在原生底部控制条
    // （连播 / 清晰度 / 倍速 / 音量 / 全屏）那一行上，被控制条盖住点不到 ——
    // 也就是用户说的"面板底部的复制链接等按钮被覆盖"。所以面板打开期间把控制条让开。
    let panel = null;
    for (const p of document.querySelectorAll('[class*="recommend-login-panel"]')) {
      const r = p.getBoundingClientRect();
      if (r.width > 60 && r.height > 60) { panel = p; break; }
    }
    if (!panel) {
      for (const el of keptHosts) el.removeAttribute(PANEL_KEEP);
      keptHosts = [];
      html.classList.toggle('dyc-panel-open', false);
      return;
    }
    if (!html.classList.contains('dyc-panel-open')) {
      html.classList.toggle('dyc-panel-open', true);
      D.log('overlay: 分享面板弹出，已让开底部控制条');
    }
    // 真机（2026-12）实测这条链：面板 → 分享项外框 → 分享按钮项 → 互动栏 D0ZulesG。
    // 浮层收起时 D0ZulesG 带 data-dyc-ui，被 opacity:0 + pointer-events:none；
    // opacity 是组效果 —— 只恢复面板的直接父层没用，必须把链上每一层被隐藏 /
    // 被禁用点击的容器都恢复，否则鼠标移到面板底部「复制链接」后浮层一收，
    // 整个面板跟着消失、点不到。单向保持（恢复后等到面板关闭才收回）：
    // 否则 keep 自己会把计算样式变好，下一轮又摘掉，画面来回闪。
    const chain = [];
    let el = panel.parentElement;
    for (let i = 0; i < 10 && el && el !== document.body; i++, el = el.parentElement) {
      chain.push(el);
      if (el.hasAttribute(PANEL_KEEP)) continue;
      const cs = getComputedStyle(el);
      if (parseFloat(cs.opacity) < 0.99 || cs.pointerEvents === 'none' || cs.visibility === 'hidden') {
        el.setAttribute(PANEL_KEEP, '');
      }
    }
    // 已经不在链上的旧容器（面板重建 / 换视频）收回
    for (const old of keptHosts) if (chain.indexOf(old) < 0) old.removeAttribute(PANEL_KEEP);
    keptHosts = chain.filter(h => h.hasAttribute(PANEL_KEEP));
  }
  // overlay.js 的 hide() 在移除 dyc-ui-on 后立刻调它：同一帧里把面板链补回可见，不闪
  D.syncSharePanel = syncSharePanel;

  // 窄窗口（副屏 854 等）以前会「没有标题和关闭 ×」：根因是评论面板挂在视频卡片内部，
  // 顶部「相关推荐」tab 的文案被 overlay.js 的推荐浮层规则命中、打了 data-dyc-ui，
  // 于是整条标题栏跟着视频浮层一起 opacity:0。已在 markRecommend() 里排除评论面板，
  // 现在窄窗口与宽窗口都由抖音原生 header 自己负责，扩展不再补按钮。

  // 首次打开时，私信组件可能晚于空的 aside 异步挂载。短暂等待实际面板出现。
  let panelFrame;
  document.addEventListener('click', e => {
    if (!D.settings?.ambient || !D.settings.atmosphere.messages ||
        !e.target.closest?.('[data-e2e="im-entry"]')) return;
    cancelAnimationFrame(panelFrame);
    if (document.querySelector('aside[data-dyc-ambient="messages"]')) return;
    const until = performance.now() + 900;
    panelFrame = requestAnimationFrame(function ready() {
      const dialog = document.querySelector('aside [data-e2e="im-dialog"]');
      if (dialog?.clientWidth) {
        if (!dialog.closest('[data-dyc-ambient="messages"]')) D.ambient?.sync(fillVideo());
      } else if (performance.now() < until) panelFrame = requestAnimationFrame(ready);
    });
  }, true);

  // 好友视频的工具栏与播放器并列。在弹层内定位一次，避免全站每个 div 都匹配多层 :has()。
  // 同时标记弹层本身。不要在后代通配选择器前判断 :has(#layoutSideCard …)，
  // 否则普通推荐页的播放时间文本变化也会让浏览器重新匹配整棵子树。
  let friendHead = null, friendModal = null;
  function markFriendModal(modal) {
    if (modal === friendModal) return;
    friendModal?.removeAttribute('data-dyc-friend-modal');
    friendModal = modal;
    modal?.setAttribute('data-dyc-friend-modal', '');
    // 会话有可能晚于播放事件甚至过渡观察期才挂载。
    if (modal && D.settings?.atmosphere.friendVideo) D.ambient?.queueSync();
  }

  function syncFriendHead() {
    const side = document.getElementById('layoutSideCard');
    const modal = side?.querySelector('[data-e2e="im-dialog"]') &&
      side.closest('[data-e2e="modal-video-container"]');
    markFriendModal(modal || null);
    const head = modal?.parentElement?.firstElementChild;
    const next = head?.matches('div') && head.querySelector(':scope > div:first-child > svg') ? head : null;
    if (next === friendHead) return;
    friendHead?.removeAttribute('data-dyc-friend-head');
    friendHead = next;
    next?.setAttribute('data-dyc-friend-head', '');
  }
  D.syncFriendHead = syncFriendHead;

  // 只观察活动卡片的直接子项和面板尺寸，避免为评论文本、播放时间注册全页观察。
  let panelCard, panelFrameId, panelTimer, playerTimer;
  const panelChildren = new MutationObserver(records => {
    if (records.some(r => [...r.addedNodes, ...r.removedNodes].some(el =>
      el.matches?.('#videoSideCard,#videoSideBar,#chapterVideoSideCard,aside,[data-e2e="comment-list"]')))) queuePanels();
  });
  const panelSizes = new ResizeObserver(queuePanels);
  const sized = new Set();
  function watchSidePanels(pane) {
    const card = document.querySelector('[data-e2e="feed-active-video"]');
    if (card !== panelCard) {
      panelChildren.disconnect();
      if (card) panelChildren.observe(card, { childList: true });
      panelCard = card;
    }
    const next = new Set(document.querySelectorAll('aside'));
    if (pane) next.add(pane);
    if (card) for (const el of card.children) {
      if (el.matches('#videoSideCard,#videoSideBar,#chapterVideoSideCard')) next.add(el);
    }
    for (const el of sized) if (!next.has(el)) { panelSizes.unobserve(el); sized.delete(el); }
    for (const el of next) if (!sized.has(el)) { sized.add(el); panelSizes.observe(el); }
  }
  function queuePanels() {
    if (panelFrameId || document.hidden || !D.route.player) return;
    panelFrameId = requestAnimationFrame(() => { panelFrameId = 0; syncCm(); });
  }
  function resetPanels() {
    cancelAnimationFrame(panelFrameId);
    clearTimeout(panelTimer);
    panelFrameId = panelCard = null;
    panelSizes.disconnect();
    sized.clear();
    panelChildren.disconnect();
  }
  function panelInteraction() {
    if (!D.route.player || document.hidden) return;
    queuePanels();
    clearTimeout(panelTimer);
    panelTimer = setTimeout(queuePanels, 260);
  }
  document.addEventListener('click', panelInteraction, true);
  document.addEventListener('keydown', e => { if (!e.repeat) panelInteraction(); }, true);
  window.addEventListener('resize', queuePanels);
  document.addEventListener('playing', queuePanels, true);
  function syncCm() {
    if (document.hidden || !D.route.player) return;
    syncFriendHead();
    const pane = D.findSidePane();
    watchSidePanels(pane);
    const changed = pane !== D.sidePane;
    if (changed) {
      clearCmPanel();
      clearCmKept();
      D.sidePane?.removeAttribute('data-dyc-side-pane');
      D.sidePane = pane;
      if (pane && !pane.matches('[data-e2e="comment-list"]')) pane.setAttribute('data-dyc-side-pane', '');
    }
    const open = !!pane;
    if (open !== lastCmOpen) {
      lastCmOpen = open;
      html.classList.toggle('dyc-cm', open);
    }
    try { syncIm(); } catch (e) { /* 单个面板异常不影响其他功能 */ }
    if (changed && D.settings.ambient && D.route.player) D.ambient?.sync(fillVideo());
    try { fitCmPanel(); } catch (e) { /* 同上 */ }
    try { syncSharePanel(); } catch (e) { /* 同上 */ }
    try { keepCmHeader(); } catch (e) { /* 同上 */ }
  }

  // ---------- 聊天页 / 私信 / 好友分享弹层：暂停背后的推荐流 ----------
  // 需求：在聊天页点开视频时，背后的推荐视频必须停下来，
  // 不能出现"聊天里正在看视频，背景的推荐视频还在播 / 还在出声"。
  // 这里只做一件事：前台弹层视频起播 -> 暂停信息流卡片里的视频。
  // 不参与过滤 / 清晰度 / 浮层 / 进度条，也不改信息流自己的播放逻辑。
  let overlayVideo = null;
  const modalSelector = '[data-e2e="modal-video-container"]';
  let returnFeed, returnTimer;
  function clearReturn() {
    clearTimeout(returnTimer);
    returnFeed = null;
  }
  function rememberFeed(e) {
    if (!D.route.feed || !e.target.closest?.('.MessageItemShareAwemecontainer') ||
        !e.target.closest('[data-e2e="im-dialog"]')) return;
    if (returnFeed && (returnFeed.opened || e.type === 'click')) return;
    if (document.querySelector(modalSelector)) return;
    const card = document.querySelector('[data-e2e="feed-active-video"]');
    const v = card?.querySelector('video');
    if (!v || v.ended || !focusMediaVisible(v) || skipLivePause(v)) return;
    returnFeed = { v, card, id: videoIdOf(card), src: v.currentSrc, path: location.pathname,
      playing: !v.paused, opened: false, at: performance.now() };
    checkReturn();
  }
  function checkReturn() {
    clearTimeout(returnTimer);
    const state = returnFeed;
    if (!state) return;
    if (state.path !== location.pathname || !D.route.feed) return clearReturn();
    const modal = document.querySelector(modalSelector);
    if (modal || new URLSearchParams(location.search).has('modal_id')) {
      state.opened = true;
      state.closedAt = 0;
      // 弹层存在时由路由和播放器自检接手，避免常驻轮询。
      return;
    }
    if (!state.opened) {
      if (performance.now() - state.at > 4500) return clearReturn();
      returnTimer = setTimeout(checkReturn, 180);
      return;
    }
    // 连点另一条分享时旧弹层先卸载，稍后才出现新弹层。
    if (!state.closedAt) state.closedAt = performance.now();
    if (performance.now() - state.closedAt < 360) {
      returnTimer = setTimeout(checkReturn, 380);
      return;
    }
    const { v, card, id, src, playing } = state;
    clearReturn();
    if (!v.isConnected || !card.matches(D.SEL.activeCard) || !card.contains(v) ||
        videoIdOf(card) !== id || (!id && src !== v.currentSrc) || !focusMediaVisible(v) || v.ended) return;
    if (!playing) { if (!v.paused) v.pause(); return; }
    if (!v.paused || D.playbackBlocked() || !document.hasFocus() ||
        Array.from(document.querySelectorAll('video')).some(other => other !== v && !other.paused && !other.muted)) return;
    v.play().catch(() => { /* 浏览器限制自动播放时保留暂停 */ });
  }
  window.addEventListener('pointerdown', rememberFeed, true);
  window.addEventListener('click', rememberFeed, true);
  window.addEventListener('pagehide', clearReturn);
  window.navigation?.addEventListener('currententrychange', checkReturn);

  function pauseFeedFor(v) {
    let hit = 0;
    for (const other of document.querySelectorAll('video')) {
      if (other === v || other.paused || other.ended) continue;
      if (!D.inFeedCard(other)) continue;      // 只动信息流卡片里的视频
      try { other.pause(); hit++; } catch (e) { /* 忽略 */ }
    }
    if (hit) D.log('pause: 前台弹层视频起播，已暂停背后信息流', hit, '条');
    return hit > 0;
  }

  // 不挂在 dyc-feed 上：聊天页可能是独立路由（/messages 等），
  // 那时扩展的其余功能静默，但"暂停背后视频"仍然要生效。
  for (const type of ['play', 'playing']) {
    document.addEventListener(type, e => {
      const v = e.target;
      if (!(v instanceof HTMLVideoElement)) return;
      if (!D.isOverlayVideo(v)) return;
      overlayVideo = v;
      pauseFeedFor(v);
    }, true);
  }

  // 尽早挂上页面标记，避免左侧导航先闪一下再消失
  // 能力矩阵按当前路由算一次；dyc-player 是 CSS 开关（浮层 / 进度线 / 清晰度弹层），
  // dyc-feed 只作为"可切条"的语义标记，不再被视觉规则依赖
  D.route = D.routeOf(location.pathname, location.hostname);
  html.classList.toggle('dyc-feed', D.route.feed);
  html.classList.toggle('dyc-player', D.route.player);
  // 上一次的路由能力（feed|player）。只换参数（搜索页切 tab / 翻页）时能力不变，
  // 不必推倒重来，否则浮层与进度线会跟着闪一下。
  let capsAt = (D.route.feed ? '1' : '0') + (D.route.player ? '1' : '0');

  // ---------- 搜索页：点击视频 = 暂停/继续，不再跳进全屏弹层 ----------
  // 真机（2026-11）实测：www.douyin.com/search/<kw> 页顶部的内嵌播放器，
  // 结构是 video > .douyin-player > .basePlayerContainer > .slider-video > 卡片，
  // 默认点击视频画面会被卡片行为带到 ?modal_id=<id> 的全屏沉浸播放页。
  // 需求：这一下点击只切换暂停，不跳全屏。
  //
  // 放行判据（搜索页点击拦截的回归修复）：最初只排除了 `video-player-*`，评论图标
  // （`data-e2e="feed-comment-icon"`）没被排除，点评论也被拦成暂停，评论面板打不开。
  // 更麻烦的是真机点击命中的不是按钮本身，而是一层覆盖全卡片的 `positionBox`，
  // 所以按"点击目标是谁"判断并不可靠。
  // 现在改成按坐标：点击点在任一互动按钮的矩形内就放行（评论 / 点赞 / 收藏 / 分享 /
  // 更多 / 头像 / 关注 / 控制条），只有真正落在画面空白处才当暂停区。
  const PASS_SEL = 'button, a, input, textarea, select, label, [role="button"], [contenteditable="true"]';
  const BTN_SEL = [
    '.douyin-player-controls',
    '[data-e2e="feed-comment-icon"]',
    '[data-e2e*="video-player-"]',
    '[data-e2e="video-play-more"]',
    '[data-e2e*="avatar"]',
    '[data-e2e*="follow"]'
  ].join(', ');

  // 页面上的图标按钮普遍是 <span class="semi-icon" role="img"> + <svg>，
  // 不是 button/a，所以 BTN_SEL 兜不住。搜索页图文卡片的左右翻页箭头就是这种结构，
  // 以前点它会被当成"点画面空白"拦成暂停（表现为只停了背景音乐、图片不翻页）。
  const ICON_CLS_RE = /arrow|prev|next|switch|swiper/i;

  function hitIcon(t) {
    let n = 0;
    for (let el = t; el && el.nodeType === 1 && n < 4; el = el.parentElement, n++) {
      if (el.tagName === 'SVG' || el.tagName === 'svg') return true;
      if (el.getAttribute && el.getAttribute('role') === 'img') return true;
      const cls = String(el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className || '');
      if (/semi-icon/.test(cls) || ICON_CLS_RE.test(cls)) return true;
    }
    return false;
  }

  function hitButton(card, x, y) {
    let n = 0;
    for (const el of card.querySelectorAll(BTN_SEL)) {
      if (++n > 12) break;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      if (x >= r.left - 6 && x <= r.right + 6 && y >= r.top - 6 && y <= r.bottom + 6) return true;
    }
    return false;
  }

  // 播放器里的「原始尺寸 / 智能缩放」按钮（搜索页视频卡片底部的缩放开关，
  // 抖音的横屏智能缩放 fake-screen 按钮）：文案随状态切换 —— 未缩放时显示「智能缩放」，
  // 缩放中显示「原始尺寸」。
  // 真机（2026-12）实测：结构是 div > div(svg + 文案)，既不是 button/a，也没有
  // data-e2e，类名全是哈希 —— hitButton 的选择器兜不住，点文字区域会被
  // 「点画面 = 暂停」的拦截当成空白画面吃掉（click 被 preventDefault，画面直接暂停）。
  // 这里按文案 + 坐标放行；点图标时 hitIcon 已经放行了，两条路互补。
  const TEXT_BTN_RE = /^(原始尺寸|智能缩放)$/;
  function hitTextButton(card, x, y) {
    const scope = card.querySelector('.douyin-player') || card;
    let n = 0;
    for (const el of scope.querySelectorAll('div')) {
      if (++n > 400) break;
      if (el.childElementCount > 3) continue;
      if (!TEXT_BTN_RE.test(D.textOf(el))) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 20 || r.height < 16) continue;
      if (x >= r.left - 6 && x <= r.right + 6 && y >= r.top - 6 && y <= r.bottom + 6) return true;
    }
    return false;
  }

  // ---------- 屏蔽双击点赞 ----------
  // 抖音网页版双击视频画面会点赞（飘心 + 点赞数 +1）。在捕获阶段吃掉
  // 第二次 click（detail >= 2）与 dblclick，控件区域照常放行。
  // 必须注册在搜索页「点击暂停」监听之前：否则搜索页双击会先被暂停逻辑吃掉一次，
  // 表现为"暂停一下又立刻播回去"。
  function blockDoubleLike(e) {
    if (D.settings && D.settings.noDoubleLike === false) return;
    if (!D.route.player) return;
    if (e.type === 'click' && e.detail < 2) return;
    const t = e.target;
    if (!t || t.nodeType !== 1 || !t.closest) return;
    if (t.closest(PASS_SEL)) return;
    if (t.closest('.douyin-player-controls, [class*="player-controls"]')) return;
    if (!t.closest('.slider-video, [data-e2e="feed-active-video"], [data-e2e="feed-item"], .douyin-player')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }

  document.addEventListener('click', blockDoubleLike, true);
  document.addEventListener('dblclick', blockDoubleLike, true);

  // 键盘连按两次空格同样会点赞（网页版把第二次空格当双击处理）。
  // 只吃掉 600ms 内的第二次：单击空格仍是正常的暂停 / 播放。
  // 但第一次空格已经被抖音当成"播放/暂停"执行了，只吞第二次会让用户停在暂停态
  // （真机 A/B 实测：不拦是暂停→播放、拦了只剩暂停），所以这里把第一次的副作用还原。
  let lastSpaceAt = 0;
  let spacePausedBefore = null;
  let spaceVideo = null;
  let spaceSwallow = false;
  const restoreSpace = () => {
    const before = spacePausedBefore;
    const v = (spaceVideo && spaceVideo.isConnected) ? spaceVideo : D.playingVideo();
    spacePausedBefore = null;
    spaceVideo = null;
    spaceSwallow = false;
    if (!v || before === null || v.paused === before) return;
    try {
      if (before) v.pause();
      else {
        const p = v.play();
        if (p && p.catch) p.catch(() => { /* 被播放策略拒绝时忽略 */ });
      }
    } catch (err) { /* 忽略 */ }
  };
  document.addEventListener('keydown', e => {
    if (D.settings && D.settings.noDoubleLike === false) return;
    if (!D.route.player) return;
    if (e.key !== ' ' && e.code !== 'Space') return;
    if (e.repeat) return;
    const t = e.target;
    if (t && t.nodeType === 1 && t.closest && t.closest(PASS_SEL)) return;
    const now = Date.now();
    if (spaceSwallow) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (now - lastSpaceAt < 600) {
      spaceSwallow = true;
      e.preventDefault();
      e.stopImmediatePropagation();
      // 抖音对播放状态的处理不一定是同步的，等一拍再还原
      setTimeout(restoreSpace, 120);
      return;
    }
    const cur = D.playingVideo();
    spaceVideo = cur || null;
    spacePausedBefore = cur ? cur.paused : null;
    lastSpaceAt = now;
  }, true);
  document.addEventListener('keyup', e => {
    if (!spaceSwallow) return;
    if (e.key !== ' ' && e.code !== 'Space') return;
    e.preventDefault();
    e.stopImmediatePropagation();
    setTimeout(restoreSpace, 120);
  }, true);

  document.addEventListener('click', e => {
    if (D.route.page !== 'search') return;
    const t = e.target;
    if (!t || t.nodeType !== 1) return;
    const card = t.closest('.slider-video');
    if (!card) return;
    // 键盘触发的 click（Enter / 空格）没有坐标，一律不干预
    if (!e.detail && e.clientX === 0 && e.clientY === 0) return;
    if (t.closest(PASS_SEL)) return;
    if (t.closest('.douyin-player-controls, [class*="player-controls"]')) return;
    if (hitIcon(t)) return;
    if (hitButton(card, e.clientX, e.clientY)) return;
    if (hitTextButton(card, e.clientX, e.clientY)) return;
    const v = card.querySelector('video');
    // 搜索页改版后，封面卡片在点击前不会创建 <video>。以前这里直接 return，
    // 等于放行，点击就跳进 ?modal_id 全屏。现在一律先拦住跳转，
    // 没有视频时交给抖音自己在卡片内加载播放。
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!v) return;
    if (!v.paused) {
      try { v.pause(); } catch (err) { /* 忽略 */ }
      return;
    }
    // 暂停态下继续播放：play() 是异步的，失败时只记日志，不影响后续操作
    const p = v.play();
    if (p && p.catch) p.catch(() => { /* 被播放器策略拒绝时忽略 */ });
  }, true);

  // ---------- 隐藏底部浮层后，让画面填满控制条腾出的 48px ----------
  // 抖音播放器的画面容器（.xg-video-container）默认 bottom:48px，把底部留给控制条。
  // 隐藏标题 / 作者 / 控制条，或浮层自动收起时，CSS 会把容器 bottom 拉到 0 把空间还给画面；
  // 这里只判断画面与播放器容器的宽高比：
  //   画面比容器更宽 -> 上下会留黑边，加 dyc-vcover 用 object-fit:cover 裁两侧填满；
  //   画面比容器更高 -> contain 本来就能填满高度，保持原样不裁切主体。
  // 用带布尔参数的 toggle，避免状态未变时仍触发站点对根节点 class 的监听。
  function clearVideoFill() {
    html.classList.toggle('dyc-vcover', false);
    html.classList.toggle('dyc-vfill', false);
  }

  // 当前主视频：优先活动卡片里"面积最大"的视频，其次面积最大的非弹层视频。
  // - 不能只用 active.querySelector('video')：活动卡片里可能同时有预加载 / 直播预览的
  //   video，文档序第一个不一定是正在播的那条，按它的宽高比会把主视频的 cover 去掉。
  // - 不用 D.playingVideo()：主视频暂停时旁边小预览在播会被选中，同样算错。
  // - 这里也不调用 D.isOverlayVideo()：铺满只是视觉处理，不该因为弹层启发式判定
  //   把信息流后面的卡片误认成前景弹层，导致只有第一条视频生效。
  function fillVideo() {
    const active = document.querySelector('[data-e2e="feed-active-video"]');
    if (active) {
      let best = null;
      let bestA = 0;
      for (const v of active.querySelectorAll('video')) {
        const a = D.visibleArea(v);
        if (a > bestA) { bestA = a; best = v; }
      }
      // 只认真正可见的活动卡片视频；如果 active 标记还停在旧卡片/离屏卡片上，
      // 面积是 0，继续走下面的"全页面积最大可见视频"兜底，找到真正在播的那条。
      if (bestA > 0) return best;
    }
    let best = null;
    let bestA = 0;
    for (const v of document.querySelectorAll('video')) {
      const a = D.visibleArea(v);
      if (a > bestA) { bestA = a; best = v; }
    }
    return bestA > 40000 ? best : null;
  }

  function syncVideoFill() {
    if (!D.route.player) {
      html.classList.toggle('dyc-live-video', false);
      clearVideoFill();
      return;
    }
    const v = fillVideo();
    if (D.settings.ambient) D.ambient?.sync(v);
    // 过渡 / 暂停遮挡时拿不到主视频：保留上一次状态，别把铺满类清掉（清了就会"过一会失效"）
    if (!v) return;
    // 直播页 / 直播房间不铺满；注意只按"当前这条视频"判断，不能因为页面里
    // 有直播预览就把普通视频也排除掉。
    const live = D.route.page === 'live' ||
      !!v.closest('[data-e2e="living-container"], [class*="LivePlayer_"], [class*="webcast-chatroom"]');
    if (live) {
      html.classList.toggle('dyc-live-video', true);
      clearVideoFill();
      return;
    }
    html.classList.toggle('dyc-live-video', false);
    const player = v.closest(D.PLAYER_SEL) || v.parentElement;
    if (!player) return;
    const r = player.getBoundingClientRect();
    if (!r.width || !r.height) return;      // 播放器重渲染中，保留上次状态
    html.classList.toggle('dyc-vfill', true);
    // 换流 / 换片瞬间 videoWidth 可能为 0：保留上一次 cover 判断，等尺寸就绪再更新
    if (!v.videoWidth || !v.videoHeight) return;
    const videoAspect = v.videoWidth / v.videoHeight;
    const boxAspect = r.width / r.height;
    html.classList.toggle('dyc-vcover', videoAspect > boxAspect + 0.005);
  }

  let fillRaf = 0;
  window.addEventListener('resize', () => {
    if (fillRaf) return;
    fillRaf = requestAnimationFrame(() => {
      fillRaf = 0;
      if (D.route.player) syncVideoFill();
    });
  }, { passive: true });

  function teardown() {
    cancelMediaJobs();
    resetPanels();
    D.ambient?.stop();
    markFriendModal(null);
    friendHead?.removeAttribute('data-dyc-friend-head');
    friendHead = null;
    html.classList.remove('dyc-ui-on');
    html.classList.toggle('dyc-live-video', false);
    clearVideoFill();
    D.sidePane?.removeAttribute('data-dyc-side-pane');
    D.sidePane = null;
    lastCmOpen = null;
    html.classList.remove('dyc-cm');
    clearCmPanel();
    if (imW) {
      imW = 0;
      html.classList.remove(IM_CLASS);
      html.style.removeProperty('--dyc-im-w');
    }
    clearCmKept();
    keptHosts = [];
    document.querySelectorAll('[' + PANEL_KEEP + ']').forEach(el => el.removeAttribute(PANEL_KEEP));
    html.classList.toggle('dyc-panel-open', false);
    D.overlay.reset();
    D.progress.reset();
    D.filter.reset();
    D.quality.reset();
    D.header.reset();
    D.nav.reset();
    lastVideo = null;
    lastSig = '';
    lastCard = null;
    lastPoster = '';
    lastVid = '';
  }

  function boot() {
    clearTimeout(bootTimer);
    if (!D.route.feed) {
      // 非信息流页面：不切条、不过滤，但播放器相关的（清晰度 / 进度线 / 浮层）仍要工作
      D.nav.apply();
      D.header.apply();
      if (D.live) D.live.apply();
      if (D.route.player) {
        const pv = D.playingVideo();
        if (pv && !D.isOverlayVideo(pv)) {
          lastVideo = pv;
          D.overlay.sync(pv);
          D.progress.attach(pv);
          D.quality.schedule(pv);
          syncVideoFill();
        }
        return;
      }
      teardown();
      return;
    }
    D.nav.apply();
    D.header.apply();
    D.filter.start();
    const v = D.playingVideo();
    if (v && !D.isOverlayVideo(v)) {
      lastVideo = v;
      D.overlay.sync(v);
      D.progress.attach(v);
      syncVideoFill();
    } else if (v) {
      overlayVideo = v;
      pauseFeedFor(v);
    }
  }

  function onRoute() {
    if (returnFeed) checkReturn();
    if (location.href === href) return;
    href = location.href;
    const next = D.routeOf(location.pathname, location.hostname);
    const pageChanged = D.route.page !== next.page || D.route.feed !== next.feed;
    D.route = next;
    D.ambient?.onNavigate();
    if (pageChanged || D.safeMode) D.checkRouteHealth?.();
    const caps = (next.feed ? '1' : '0') + (next.player ? '1' : '0');
    if (caps === capsAt) {
      // 能力没变（比如直播站首页 → 直播间）：导航/顶栏不用重来，
      // 但直播间的精简是按当前结构算的，仍要重算一次。
      if (D.live) D.live.apply();
      return;
    }
    capsAt = caps;
    html.classList.toggle('dyc-feed', next.feed);
    html.classList.toggle('dyc-player', next.player);
    lastVideo = null;
    if (!next.feed) {
      teardown();
      D.nav.apply();
      D.header.apply();
      if (D.live) D.live.apply();
      // 详情 / 影院 / 短剧 / 合集：只跑播放器相关能力
      if (D.route.player) bootTimer = setTimeout(boot, 350);
      return;
    }
    D.nav.apply();
    bootTimer = setTimeout(boot, 350);
  }

  // ---------- 新视频 ----------
  // 关键：抖音复用同一个 <video> 元素播放所有视频，元素引用永远不变，
  // 所以不能靠"元素变了"判断换视频，必须靠媒体事件（每次换片/换清晰度都会重新触发）。
  // 而 duration / currentSrc 都不能当身份：抖音大量视频是 MSE 流，
  // duration 常为 Infinity、currentSrc 常为空串，一撞就是全站同一个 key。
  // 因此统一用"代次" D.gen 表示当前是哪一条视频。
  // 只有"换了一张视频卡片"才算换了一条视频。
  // 抖音会把相邻视频预加载在 DOM 里、也会让短视频循环播放，它们都会反复触发
  // loadedmetadata / playing；若按事件次数计数，代次会虚增，过滤就会反复重扫同一张卡片
  // （单条视频十几秒内能重扫二十多次，白白吃 DOM 开销）。
  // 所以用"视频所在卡片元素"当身份：换片必然换卡片，循环播放 / 换清晰度都不换。
  function cardOfVideo(v) {
    return D.feedCard(v) || v.parentElement;
  }

  // 判定"换了一条视频"是整套逻辑的地基，而抖音这边几乎没有可靠的媒体字段：
  //   duration 常为 Infinity、currentSrc 常为空串、卡片 DOM 会被反复重渲染。
  // 优先级是「视频 ID > 卡片文案指纹 + 卡片元素 + 封面旁证」，都认不出时才
  // 退回"隔 6 秒算一条"的时间判定。
  function videoSig(v) {
    const card = cardOfVideo(v);
    if (card) {
      const el = card.querySelector('.video-info-detail, [data-e2e*="video-desc"], [data-e2e*="video-info"]');
      const t = el ? D.textOf(el) : '';
      if (t) return t.slice(0, 40);
    }
    const d = v.duration;
    return (d > 0 && isFinite(d)) ? 'd' + Math.round(d * 10) : '';
  }

  // 视频 ID：真机实测（2026-10）信息流卡片上带 data-e2e-vid，就是 aweme_id，
  // 例如 <div data-e2e="feed-active-video" data-e2e-vid="7702750408389720050">。
  // 这是比文案更强的身份：虚拟列表复用卡片、同文案转载都不会影响它。
  // 所以有 ID 时以 ID 为准，没有再退回"文案 + 卡片 + 封面"的旁证。
  function videoIdOf(card) {
    if (!card) return '';
    const own = card.getAttribute ? (card.getAttribute('data-e2e-vid') || '') : '';
    if (own) return own;
    const el = card.querySelector ? card.querySelector('[data-e2e-vid]') : null;
    if (el) {
      const v = el.getAttribute('data-e2e-vid') || '';
      if (v) return v;
    }
    // 兜底：详情页 / 少数卡片没有 data-e2e-vid 时，从链接的 /video/<id> 或 aweme_id 取
    const a = card.querySelector ? card.querySelector('a[href*="/video/"], a[href*="aweme_id="]') : null;
    if (!a) return '';
    const href = a.getAttribute('href') || '';
    const m = /\/video\/(\d{8,})/.exec(href) || /aweme_id=(\d{8,})/.exec(href);
    return m ? m[1] : '';
  }

  function bumpGen(v) {
    // 预加载的相邻视频一律不算（它们处于暂停状态）
    if (v.paused) return;
    const now = Date.now();
    const sig = videoSig(v);
    const card = cardOfVideo(v);
    const poster = v.poster || '';
    const vid = videoIdOf(card);

    // ① 有视频 ID：直接以 ID 为身份，同一 ID 无论换清晰度 / 循环都算同一条
    if (vid) {
      if (vid === lastVid) return;
      lastVid = vid;
      lastSig = sig;
      lastCard = card;
      if (poster) lastPoster = poster;
      D.gen++;
      lastGenAt = now;
      return;
    }

    lastVid = '';
    if (sig) {
      // 标题指纹单独用会撞车：转载 / 同文案的连续两条视频标题完全一样。
      // 补两个旁证：① 视频卡片元素换了；② 封面地址换了（同一视频换清晰度不会换封面）。
      const cardChanged = !!(card && lastCard && card !== lastCard);
      const posterChanged = !!(lastPoster && poster && poster !== lastPoster);
      if (sig === lastSig && !cardChanged && !posterChanged) return;
      lastSig = sig;
      lastCard = card;
      if (poster) lastPoster = poster;
      D.gen++;
      lastGenAt = now;
      return;
    }

    lastCard = card;
    if (poster) lastPoster = poster;
    if (now - lastGenAt < 6000) return;
    D.gen++;
    lastGenAt = now;
  }

  function onNewVideo(v) {
    if (!v) return;
    // 聊天页 / 私信抽屉 / 好友分享弹层里的视频：只负责暂停背后的信息流。
    // 以前会把它当成"换了一条信息流视频"，广告判定随后点到背后的「下一条」箭头，
    // 表现为"点开好友视频，原来的视频不暂停，反而滑到下一条"。
    if (D.isOverlayVideo(v)) {
      overlayVideo = v;
      if (!v.paused) pauseFeedFor(v);
      if (D.settings.ambient && v.closest('[data-e2e="modal-video-container"]')) D.ambient?.sync(v);
      return;
    }
    // 相邻卡片的预加载也会发媒体事件，不能接管当前视频的进度、清晰度和代次。
    if (D.route.feed && v.closest('[data-e2e="feed-video"]') && !v.closest(D.SEL.activeCard)) return;
    if (D.route.feed && D.safeMode && D.inFeedCard(v) && v !== lastVideo) D.checkRouteHealth?.();
    bumpGen(v);
    lastVideo = v;
    D.overlay.sync(v);
    D.progress.attach(v);
    syncVideoFill();
    if (D.route.feed) D.filter.checkAd();   // 只有信息流页面才做过滤 / 切条
    D.quality.schedule(v);
  }

  // 同帧的元数据与起播事件只同步一次。弹层暂停、广告判定和首帧取色走各自的即时路径。
  let queuedVideo, videoFrame, pauseSoon, pauseLater;
  function cancelMediaJobs() {
    cancelAnimationFrame(videoFrame);
    videoFrame = 0;
    queuedVideo = null;
    clearTimeout(pauseSoon);
    clearTimeout(pauseLater);
  }
  function mediaReady(e) {
    const v = e.target;
    if (!(v instanceof HTMLVideoElement) || !D.route.player) return;
    if (!D.route.feed || v.closest(modalSelector) || !D.inFeedCard(v)) return onNewVideo(v);
    if (v.closest('[data-e2e="feed-video"]') && !v.closest(D.SEL.activeCard)) return;
    queuedVideo = v;
    clearTimeout(pauseSoon);
    clearTimeout(pauseLater);
    videoFrame ||= requestAnimationFrame(() => {
      videoFrame = 0;
      const next = queuedVideo;
      queuedVideo = null;
      if (next?.isConnected && D.route.player) onNewVideo(next);
    });
  }
  document.addEventListener('loadedmetadata', mediaReady, true);
  document.addEventListener('playing', mediaReady, true);

  // 暂停后补标游戏卡片：抖音的推广卡常在暂停后才渲染，而暂停时 <video> 的矩形是 0，
  // 换片标记与 12 秒补标窗口都覆盖不到。这里在暂停后 0.4s / 1.5s 各补一次。
  document.addEventListener('pause', e => {
    const v = e.target;
    if (!(v instanceof HTMLVideoElement) || !D.route.player) return;
    if (!D.overlay || !D.overlay.hideGameNow) return;
    if (v !== lastVideo && !v.closest(D.SEL.activeCard)) return;
    clearTimeout(pauseSoon);
    clearTimeout(pauseLater);
    const gen = D.gen;
    const refresh = () => {
      if (v.isConnected && v.paused && gen === D.gen && (v === lastVideo || v.closest(D.SEL.activeCard))) D.overlay?.hideGameNow();
    };
    pauseSoon = setTimeout(refresh, 400);
    pauseLater = setTimeout(refresh, 1500);
  }, true);

  // 换片/换清晰度前 src 会被清空（emptied），此时先排一次清晰度判断
  document.addEventListener('emptied', e => {
    const v = e.target;
    if (!(v instanceof HTMLVideoElement) || !D.route.player) return;
    if (D.isOverlayVideo(v)) return;            // 聊天 / 弹层播放器不归信息流逻辑管
    if (v !== lastVideo && v !== D.playingVideo()) return;
    D.quality.schedule(v);
  }, true);

  // 身份比对看门狗：兜住事件漏掉的少数情况。
  // 注意不能用 src 当身份：抖音是 MSE 流，换清晰度/换流时 src 会自己变（甚至清空），
  // 拿它比对会每秒就误判成"换了一条视频"，把清晰度那一轮的排队任务反复作废。
  // 所以这里只比 video 引用和卡片文案指纹（和代次判定用同一把尺子）。
  function checkPlayer() {
    if (document.hidden) return;
    // 路由兜底：抖音的搜索框回车、部分站内跳转走的是 history.pushState，
    // 既没有 popstate 也没有 click，onRoute 会漏掉，结果"进了搜索页还在按首页的能力跑"
    // （表现为该页浮层 / 进度线不生效，或者反过来把搜索页当信息流去切条）。
    // 每轮比一次 href 只是字符串比较，开销可以忽略。
    if (location.href !== href) onRoute();
    else if (returnFeed) checkReturn();
    queuePanels();
    // 聊天页 / 弹层视频还在播时，背后的信息流要保持暂停：
    // 抖音的自动播放会在切回页面时把推荐视频重新拉起来，这里每轮复核一次。
    if (overlayVideo) {
      if (!overlayVideo.isConnected || overlayVideo.paused || overlayVideo.ended) overlayVideo = null;
      else pauseFeedFor(overlayVideo);
    }
    // 导航 / 顶栏精简全站生效：页面重建后要能自愈（否则"换个页面又全冒出来"）
    if (D.nav && D.nav.verify) D.nav.verify();
    if (D.header && D.header.verify) D.header.verify();
    if (D.live && D.live.verify) D.live.verify();
    if (!D.route.player) return;
    // 铺满状态自愈：不依赖 playingVideo 选到哪条（暂停时可能选到旁边的小预览），
    // 按活动卡片 / 面积最大视频算；单独 try 住，前面任何同步抛错都不会让它停摆。
    try { syncVideoFill(); } catch (e) { /* 单个同步异常不影响其他功能 */ }
    const v = D.playingVideo();
    if (v && !D.isOverlayVideo(v)) {
      const sig = v.paused ? '' : videoSig(v);
      if (v !== lastVideo || (sig && sig !== lastSig)) onNewVideo(v);
      // 播放器重渲染 / 暂停期间可能把自绘进度条清掉；这里只做幂等补挂，没有就重建
      if (D.progress) D.progress.sync(v);
    }
    // 游戏卡片 / 推荐卡片经常比视频晚一步渲染：换片时标一次会漏，这里有限次补标
    if (D.overlay && D.overlay.tick) D.overlay.tick();
    D.feedPopups.closePopups(v);        // 顺手关掉头像旁的直播/推广小窗
    // 判定调用放在最后并单独兜底：它内部要做大量 DOM 查询，
    // 一旦抛错会连带跳过下面的补标记逻辑。
    if (D.route.feed && D.filter && D.filter.checkAd) {
      try { D.filter.checkAd(); } catch (e) { /* 判定异常不影响其他同步 */ }
    }
    // 横向铺满的偏移量：swiper 按"视口 - 导航宽"算每屏宽度，隐藏导航后不重算，
    // 画面会一直停在 x=160。这里把 slide 的实际左偏移写进 CSS 变量，由 left 抵消。
    // 只在铺满规则生效的状态下算（箭头开关与布局无关）；评论区打开时播放器已交还
    // 原生布局、slide 左偏移会被临时改成 0，此时跳过更新，避免把变量写成 0 后关不掉评论。
    if (!html.classList.contains('dyc-cm') && (
      html.classList.contains('dyc-nav-hidden') ||
      html.classList.contains('dyc-nav-drawer')
    )) {
      const act = document.querySelector('[data-e2e="feed-active-video"]');
      const slide = act && act.closest('[class*="dySwiperSlide"]');
      const sx = slide ? Math.round(slide.getBoundingClientRect().left) : 0;
      if (sx !== wideX) {
        wideX = sx;
        html.style.setProperty('--dyc-sx', sx + 'px');
      }
    }
    // 搜索框 / 箭头这类"要藏外层容器"的项：抖音重渲染会换掉节点，标记跟着丢，
    // 所以每轮补一次（只在相关开关打开时才查 DOM）
    const uh = D.settings && D.settings.uiHide;
    if (D.syncWraps && uh && (uh.search || uh.arrows || uh.music)) D.syncWraps();
    if (D.syncCommentTop && uh &&
      (uh.cmai || uh.cmworks || uh.cmcomment || uh.cmmix || uh.cmrec || uh.cmhot || uh.cmsearch || uh.cmall)) {
      D.syncCommentTop();
    }
    if (D.syncRailHeight && uh) D.syncRailHeight();
  }

  function scheduleChecks() {
    resetPanels();
    clearInterval(playerTimer);
    if (document.hidden) return;
    queuePanels();
    playerTimer = setInterval(checkPlayer, 1000);
  }
  scheduleChecks();

  // ---------- 窗口焦点与鼠标进出页面 ----------
  let pausedByBlurAt = 0;
  let mouseOutside = false;
  let focusLost = false;
  const pendingResume = new Map();

  // 两个触发条件共享一次暂停。切换标签时可能先触发鼠标离开，再失焦、隐藏。
  // 所有生效的暂停条件都解除后才可以播放，换清晰度时也遵循相同规则。
  D.playbackBlocked = () => document.hidden || mouseOutside ||
    (D.settings.pause && (focusLost || !document.hasFocus()));

  // 只排除直播播放器，搜索页嵌入直播间时仍管理同页的普通视频。
  const skipLivePause = v => D.settings.excludeLivePause &&
    (v.closest('[data-e2e="living-container"]') ||
      (D.route.page === 'live' && /^\/\d+\/?$/.test(location.pathname)));

  D.syncPlaybackSettings = () => {
    const s = D.settings;
    if (!s.pause) focusLost = false;
    if (!s.pauseOnLeave) mouseOutside = false;
    for (const [v, prev] of pendingResume) {
      if (skipLivePause(v) || (prev.focus && (!s.resumeOnFocus || (prev.manual && s.excludeManualFocus))) ||
          (prev.mouse && (!s.resumeOnEnter || (prev.manual && s.excludeManualMouse)))) {
        pendingResume.delete(v);
      }
    }
  };

  function focusMediaVisible(v) {
    if (D.visibleArea(v) >= 40000) return true;
    // 图文轮播用活动卡里的 0×0 视频计时，排除普通视频旁的预加载媒体。
    const card = v.closest('[data-e2e="feed-active-video"]');
    if (!card || Array.from(card.querySelectorAll('video')).some(el => D.visibleArea(el) >= 40000)) return false;
    return Array.from(card.querySelectorAll('img')).some(img => {
      const r = img.getBoundingClientRect();
      return r.width >= 300 && r.height >= 300;
    });
  }

  function pauseActive(reason) {
    const s = D.settings;
    const mouse = reason === 'mouse';
    if (!D.route.player || !(mouse ? s.pauseOnLeave : s.pause)) return;
    const resume = mouse ? s.resumeOnEnter : s.resumeOnFocus;
    const exclude = mouse ? s.excludeManualMouse : s.excludeManualFocus;
    justResumed = null;
    const alreadyAway = mouseOutside || focusLost;
    if (mouse) mouseOutside = true;
    else focusLost = true;

    // 关闭「排除手动暂停」后也仅放行当前主视频，避免启动搜索页上其他静止的预览。
    const manualTarget = resume && !exclude && !alreadyAway ? D.playingVideo() : null;
    let hit = 0;
    for (const v of document.querySelectorAll('video')) {
      if (skipLivePause(v)) { pendingResume.delete(v); continue; }
      const prev = pendingResume.get(v);
      if (prev && v.paused) {
        prev[reason] = true;
        if (!resume || (prev.manual && exclude)) pendingResume.delete(v);
        continue;
      }
      pendingResume.delete(v);
      const manual = v.paused;
      if (manual && (v !== manualTarget || !v.readyState)) continue;
      if (v.ended || !focusMediaVisible(v)) continue;
      if (!manual) {
        try { v.pause(); } catch (e) { continue; }
        if (!v.paused) continue;
        hit++;
      }
      if (resume) {
        const card = cardOfVideo(v);
        pendingResume.set(v, {
          card, id: videoIdOf(card), path: location.pathname, at: performance.now(),
          manual, [reason]: true
        });
      }
    }
    if (hit) {
      D.log(mouse ? '鼠标离开页面，已自动暂停' : '页面失焦，已自动暂停', hit, '条');
      pausedByBlurAt = Date.now();
      html.setAttribute('data-dyc-pause', String(pausedByBlurAt));
    }
  }

  // 聚焦可能先于 pointerdown，也可能夹在按下和 click 之间。
  // 仅合并同一视频刚恢复时的第一次画面点击，不干预控件和键盘。
  let justResumed = null;
  window.addEventListener('pointerdown', e => {
    if (!justResumed || e.button !== 0) return;
    if (performance.now() - justResumed.at > 260) justResumed = null;
    else justResumed.pointer = e.pointerId;
  }, true);
  window.addEventListener('click', e => {
    if (!justResumed || e.button !== 0 || !e.detail) return;
    const { v, at, pointer, id, card, path } = justResumed;
    justResumed = null;
    const held = pointer != null && pointer === e.pointerId;
    if (performance.now() - at > (held ? 850 : 260) || v.paused || v.ended ||
        !v.isConnected || path !== location.pathname || card !== cardOfVideo(v) ||
        id !== videoIdOf(card)) return;
    const t = e.target;
    const player = v.closest(D.PLAYER_SEL + ', .slider-video') || v.parentElement;
    if (!player?.contains(t) || !t.closest || t.closest(PASS_SEL + ', ' + BTN_SEL +
        ', xg-controls, .xgplayer-controls, [role="slider"], [class*="player-controls"]')) return;
    if (t !== v && (hitIcon(t) || hitTextButton(player, e.clientX, e.clientY))) return;
    const r = v.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);

  function resumeActive() {
    if (!pendingResume.size || D.playbackBlocked()) return;
    const paused = Array.from(pendingResume);
    pendingResume.clear();
    if (!D.route.player) return;
    for (const [v, prev] of paused) {
      if (!v.isConnected || skipLivePause(v) || !v.paused || v.ended || prev.path !== location.pathname) continue;
      if (prev.card !== cardOfVideo(v) || prev.id !== videoIdOf(prev.card) ||
          v.closest('[data-e2e="feed-video"]') || !focusMediaVisible(v)) continue;
      const guard = { v, at: performance.now(), card: prev.card, id: prev.id, path: prev.path };
      justResumed = guard;
      setTimeout(() => { if (justResumed === guard) justResumed = null; }, 900);
      v.play().catch(err => {
        if (justResumed === guard) justResumed = null;
        D.log('自动播放失败', err.message);
      });
    }
  }

  function regainFocus() {
    if (!document.hidden && document.hasFocus()) focusLost = false;
    resumeActive();
  }

  window.addEventListener('blur', () => pauseActive('focus'));
  window.addEventListener('focus', regainFocus);
  document.addEventListener('visibilitychange', () => {
    scheduleChecks();
    if (document.hidden) pauseActive('focus');
    else {
      regainFocus();
      checkPlayer();
    }
  });
  // 只监听文档边界，鼠标在播放器、评论区、设置面板之间移动时不切换。
  html.addEventListener('mouseleave', e => {
    if (!e.relatedTarget && !mouseOutside) pauseActive('mouse');
  });
  html.addEventListener('mouseenter', () => {
    if (!mouseOutside) return;
    mouseOutside = false;
    resumeActive();
  });
  window.addEventListener('pagehide', () => {
    pendingResume.clear();
    mouseOutside = focusLost = false;
  });
  // 媒体被替换、播放结束或另行播放后，后续暂停由用户或播放器接管。
  for (const type of ['emptied', 'ended', 'play']) {
    document.addEventListener(type, e => {
      const prev = pendingResume.get(e.target);
      if (prev && e.timeStamp >= prev.at) pendingResume.delete(e.target);
    }, true);
  }
  // 失焦暂停后 3 秒内视频又自己播起来：说明是播放器自己续播的（不是用户点的），
  // 记一笔探针，用来区分"暂停没生效"和"暂停了又被自动恢复"。
  document.addEventListener('play', e => {
    if (!(e.target instanceof HTMLVideoElement)) return;
    if (!pausedByBlurAt || Date.now() - pausedByBlurAt > 3000 || document.hasFocus()) return;
    try { document.documentElement.setAttribute('data-dyc-replay', String(Date.now())); } catch (err) { /* 忽略 */ }
  }, true);

  // ---------- 路由（SPA 跳转） ----------
  window.addEventListener('popstate', onRoute);
  window.addEventListener('hashchange', onRoute);
  let routeTimer;
  document.addEventListener('click', () => {
    clearTimeout(routeTimer);
    routeTimer = setTimeout(onRoute, 80);
  }, { passive: true });

  // ---------- 调试：Alt+Shift+D ----------
  // （不能用 Ctrl+Shift+D：那是 Chrome"收藏所有标签页"的浏览器级快捷键，按键到不了页面）
  window.addEventListener('keydown', e => {
    if (!e.altKey || !e.shiftKey || e.key.toLowerCase() !== 'd') return;
    e.preventDefault();
    D.debug = true;
    boot();
    const v = D.playingVideo();
    const info = {
      版本: D.VER,
      页面: location.href,
      播放视频: v ? {
        w: Math.round(v.getBoundingClientRect().width),
        h: Math.round(v.getBoundingClientRect().height),
        src: (v.currentSrc || '').slice(0, 60)
      } : null,
      导航已隐藏: !!document.getElementById('douyin-navigation') &&
        getComputedStyle(document.getElementById('douyin-navigation')).display === 'none',
      浮层已标记: document.querySelectorAll('[data-dyc-ui]').length,
      进度条: D.progress.probe(),
      清晰度: D.quality.probe(),
      广告判定: D.filter.probe(),
      顶栏隐藏项: document.querySelectorAll('[data-dyc-hide]').length,
      自检: D.health || null,
      代次: D.gen
    };
    console.log('[抖音净播] 状态', info);
    // 一键把诊断 JSON 复制到剪贴板（失败时退回控制台查看 __DYC.diag()）
    if (D.diag) {
      try {
        const json = JSON.stringify(D.diag(), null, 2);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(json)
            .then(() => console.log('[抖音净播] 诊断已复制到剪贴板，可直接粘贴反馈'))
            .catch(() => console.log('[抖音净播] 诊断\n' + json));
        } else {
          console.log('[抖音净播] 诊断\n' + json);
        }
      } catch (err) { /* 忽略 */ }
    }
    setTimeout(() => {
      document.querySelectorAll('[data-dyc-hide], [data-dyc-ui]').forEach(el => {
        el.style.outline = '1px solid #25f4ee';
        setTimeout(() => { el.style.outline = ''; }, 2500);
      });
    }, 300);
  }, { passive: false });

  // ---------- 启动 ----------
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
  window.addEventListener('load', boot, { once: true });
})();

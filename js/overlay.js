/* 视频浮层自动显隐
 *
 * 隐藏对象：视频上的标题/话题文案、右侧整条互动栏（头像·点赞·评论·收藏·分享）。
 * 规则：
 *   - 鼠标从画面外进入画面 -> 立即显示；
 *   - 鼠标在画面内移动 -> 一直显示（每次移动都重置计时）；
 *   - 鼠标停下不动 2 秒 -> 自动隐藏；
 *   - 鼠标移出画面 2 秒 -> 自动隐藏（移出后不再重置计时，避免在画面外乱动导致永不隐藏）；
 *   - 视频暂停 -> 立即收起一次；之后仍按上面的规则：鼠标一动就显示，静止 2 秒再收起。
 *
 * 实测：这些浮层都是 .slider-video 卡片里、位于 .xgplayer 之外的 position:absolute 元素，
 * 而点赞按钮的祖先链是 45 → 50 → 50 → 66 宽、高度 68 → 493 → 493 → 509。
 * 所以这里用三条互相兜底的规则：
 *   1) .video-info-detail —— 按几何（与视频水平重叠、在视频下方 460px 内）挑选；
 *   2) 点赞按钮的祖先 —— 向上找"窄而高"的那一层，整条互动栏一起隐藏；
 *   3) 通用规则 —— 卡片内所有 position:absolute/fixed、有文字、面积不到视频一半的浮层。
 * 全部标记只在换视频时做一次，鼠标判定走 rAF 合并，避免刷视频掉帧。
 */
(() => {
  const D = window.__DYC;
  if (!D) return;

  let timer = 0;
  let currentVideo = null;
  let currentRect = null;
  let marked = [];
  let syncAt = 0;
  let raf = 0;
  let pending = null;
  let wasInside = false;      // 上一次判断时鼠标是否在视频画面内
  let rectAt = 0;             // currentRect 的取样时刻
  // 左下角小卡片（游戏 / 推荐）经常比视频晚一步渲染：换片时标一次会漏，
  // 由 main.js 的 2 秒看门狗调用 tick() 有限次补标。
  let gameDone = false;
  let recDone = false;
  let origLeft = 6;     // 「原始尺寸」按钮的有限次补标计数
  let tickLeft = 6;

  const html = document.documentElement;
  // popup 设置：关闭后所有浮层常显，不再标记、不再计时隐藏
  const enabled = () => !D.settings || D.settings.overlay !== false;

  function arm() {
    clearTimeout(timer);
    timer = setTimeout(hide, D.HIDE_DELAY);
  }

  function show() {
    if (!enabled()) {
      clearTimeout(timer);
      timer = 0;
      if (!html.classList.contains('dyc-ui-on')) {
        html.classList.add('dyc-ui-on');
        // 从隐藏切到显示时补挂一次进度条，避免暂停期间被播放器清掉后要等看门狗
        if (D.progress && !document.querySelector('[data-dyc-progress]')) D.progress.sync(D.playingVideo());
      }
      return;
    }
    if (!html.classList.contains('dyc-ui-on')) {
      html.classList.add('dyc-ui-on');
      if (D.progress && !document.querySelector('[data-dyc-progress]')) D.progress.sync(D.playingVideo());
    }
    arm();
  }

  function hide() {
    if (!enabled()) return;
    clearTimeout(timer);
    timer = 0;
    if (!html.classList.contains('dyc-ui-on')) return;
    html.classList.remove('dyc-ui-on');
    // 浮层刚收起：如果分享面板还开着，立刻把它所在容器链补回可见（否则面板会跟着
    // 互动栏一起 opacity:0 消失，要等下一次 800ms 轮询才恢复）。只恢复面板需要的
    // 容器，作者名 / 文案等其它浮层照常隐藏。
    if (D.syncSharePanel) D.syncSharePanel();
  }

  function clearMarks() {
    marked.forEach(el => {
      el.removeAttribute('data-dyc-ui');
      el.removeAttribute('data-dyc-instant');
    });
    marked = [];
    gameDone = false;
    recDone = false;
    origLeft = 6;
    tickLeft = 6;
  }

  // 始终隐藏的推广卡片（游戏卡片）：用 data-dyc-hide，不跟浮层显隐；
  // 单独记录，扩展关闭/切页时能恢复。
  let permanent = [];
  function hidePermanent(el) {
    if (!el || el.nodeType !== 1) return;
    el.setAttribute('data-dyc-hide', '');
    if (permanent.indexOf(el) === -1) permanent.push(el);
  }
  function clearPermanent() {
    permanent.forEach(el => el.removeAttribute('data-dyc-hide'));
    permanent = [];
  }

  // 游戏推广卡是独立开关（hideGame），不属于浮层显隐体系：
  // 用单独的 data-dyc-game 标记、单独清理。这样关掉「浮层自动隐藏」时它照样隐藏，
  // 也不会被 clearPermanent() 当成推广浮层一起恢复。
  let gameMarked = [];
  function hideGameCard(el) {
    if (!el || el.nodeType !== 1) return;
    el.setAttribute('data-dyc-game', '');
    if (gameMarked.indexOf(el) === -1) gameMarked.push(el);
  }
  function clearGameMarks() {
    gameMarked.forEach(el => el.removeAttribute('data-dyc-game'));
    gameMarked = [];
    document.querySelectorAll('[data-dyc-game]').forEach(el => el.removeAttribute('data-dyc-game'));
  }

  function mark(el) {
    if (!el || el.nodeType !== 1 || marked.indexOf(el) !== -1) return;
    el.setAttribute('data-dyc-ui', '');
    marked.push(el);
  }

  // 视频真实所在的卡片（slider-video 那一层：宽高都比 video 略大一点）
  function cardOf(v, vr) {
    const direct = v.closest('.slider-video');
    if (direct) return direct;
    // 详情页没有 .slider-video，延迟补标时也可能没有传入矩形。
    if (!vr) vr = v.getBoundingClientRect();
    if (!vr.width || !vr.height) return null;
    let node = v.parentElement;
    let best = null;
    for (let i = 0; i < 8 && node && node !== document.body; i++, node = node.parentElement) {
      const r = node.getBoundingClientRect();
      const fitW = r.width >= vr.width - 2 && r.width <= vr.width * 1.35;
      const fitH = r.height >= vr.height - 2 && r.height <= vr.height * 1.5;
      if (fitW && fitH) best = node;
      else if (best) break;
    }
    return best;
  }

  // 页面里可能同时挂着多个 [data-e2e="feed-active-video"]：搜索页会留一个 0×0 的占位，
  // querySelector 拿到的第一个常常是它 —— 图文（video 0×0）就因为这个拿不到矩形，
  // 鼠标移动永远被判成"在画面外"，浮层怎么移动都唤不出来。
  // 这里统一取"有尺寸、在视口内、离视口中心最近"的那张卡片。
  function activeCard() {
    let best = null;
    let bestD = Infinity;
    const cx = innerWidth / 2;
    const cy = innerHeight / 2;
    for (const el of document.querySelectorAll('[data-e2e="feed-active-video"]')) {
      const r = el.getBoundingClientRect();
      if (r.width < 40 || r.height < 40) continue;
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const d = Math.abs((r.left + r.right) / 2 - cx) + Math.abs((r.top + r.bottom) / 2 - cy);
      if (d < bestD) { bestD = d; best = el; }
    }
    return best;
  }

  // 当前屏幕上这张活动卡片里的视频。暂停后 D.playingVideo() 可能退回预加载卡片，
  // 用它的矩形判断鼠标位置会导致"鼠标在画面上却一直判定为画面外"。
  function activeVideo() {
    const active = activeCard();
    const v = active && active.querySelector('video');
    if (!v) return null;
    const r = v.getBoundingClientRect();
    return (r.width > 0 && r.height > 0) ? v : null;
  }

  // 暂停时 video 元素可能被隐藏（矩形为 0），但活动卡片本身仍有尺寸；
  // 用卡片矩形兜底，鼠标在画面上移动时依然能唤出浮层。
  // 图文（video 恒为 0×0）也走这条：卡片矩形就是画面区域。
  function activeRect() {
    const active = activeCard();
    if (!active) return null;
    const v = active.querySelector('video');
    const vr = v && v.getBoundingClientRect();
    if (vr && vr.width > 0 && vr.height > 0) return vr;
    const ar = active.getBoundingClientRect();
    return (ar.width > 0 && ar.height > 0) ? ar : null;
  }

  function markInfo(vr) {
    document.querySelectorAll('.video-info-detail, [data-e2e*="video-info"]').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.width < 60 || r.height < 10) return;
      const xOverlap = r.left < vr.right && r.right > vr.left;
      const nearY = r.top > vr.top - 40 && r.top < vr.bottom + 460;
      if (xOverlap && nearY) mark(el);
    });
  }

  // 抖音会把下一条视频预加载在 DOM 里，同一选择器可能命中多张卡片；
  // 取离当前画面最近的那个，避免标记到别的卡片上导致整条互动栏没被标记。
  function pickNear(sel, vr, pad) {
    let best = null;
    let bestD = Infinity;
    document.querySelectorAll(sel).forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return;
      if (!D.near(r, vr, pad)) return;
      const d = Math.abs((r.left + r.right) - (vr.left + vr.right)) +
        Math.abs((r.top + r.bottom) - (vr.top + vr.bottom));
      if (d < bestD) { bestD = d; best = el; }
    });
    return best;
  }

  // 整条右侧互动栏：优先取"点赞/评论/收藏/分享"的最近公共祖先（不依赖任何哈希类名），
  // 公共祖先过大时退回"从点赞按钮向上找窄而高的一层"。
  function markRail(vr) {
    const limitW = Math.max(160, vr.width * 0.25);
    const picks = [];
    for (const sel of [D.SEL.digg, D.SEL.commentIcon, D.SEL.collect, D.SEL.share]) {
      const el = pickNear(sel, vr, 140);
      if (el) picks.push(el);
    }

    if (picks.length >= 2) {
      const rail = D.commonAncestor(picks, document.body);
      if (rail) {
        const r = rail.getBoundingClientRect();
        if (r.width >= 8 && r.width <= limitW && r.height >= 80 && r.height <= vr.height * 1.1) {
          mark(rail);
          return;
        }
      }
    }

    const digg = pickNear(D.SEL.digg, vr, 140);
    if (!digg) return;

    let node = digg.parentElement;
    let best = null;
    for (let i = 0; i < 6 && node && node !== document.body; i++, node = node.parentElement) {
      const r = node.getBoundingClientRect();
      if (r.width >= 8 && r.width <= limitW && r.height >= 80 && r.height <= vr.height * 0.98) best = node;
      else if (best) break;
    }
    if (best) mark(best);
  }

  // 通用兜底：卡片内所有压在视频上的绝对定位浮层
  function markOverlays(v, vr) {
    // 拿不到 slider-video 时退两层（播放器容器 + 卡片层），仍能覆盖浮层
    const card = cardOf(v, vr) || (v.parentElement && v.parentElement.parentElement);
    if (!card) return;
    // 新旧播放器容器都要排除：新版是 .douyin-player，控制条也有自己的 .douyin-player-controls
    const xp = v.closest('.xgplayer, .douyin-player');
    const vArea = Math.max(1, vr.width * vr.height);
    const nodes = card.querySelectorAll('div, span, section, aside, ul, li, a, button, img');
    let n = 0;
    for (const el of nodes) {
      if (++n > 900) break;
      if (xp && xp !== el && xp.contains(el)) continue;     // 播放器控制条不动
      if (el.contains(v)) continue;
      // 评论区是手动开关的面板，里面的评论 / 商品链接不参与自动隐藏
      if (el.closest(D.SIDE_SEL + ', [data-e2e*="comment"], [class*="comment-list"], [class*="comment-panel"]')) continue;
      // 弹幕：实测新版弹幕层挂在 basePlayerContainer 下、不在 .xgplayer / .douyin-player 里，
      // 上面那条播放器排除兜不住，导致每条弹幕都被当成浮层标记，鼠标一停就整片消失。
      if (el.closest('.danmu, [class*="danmu" i], [class*="barrage" i]')) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) continue;
      if (!D.near(r, vr, 24)) continue;
      if (r.width > vr.width * 0.9) continue;
      if (r.width * r.height > vArea * 0.5) continue;      // 大面板不接管
      if (r.height > vr.height * 0.75 && r.width > 140) continue; // 评论区（手动开关，保留）
      const cs = getComputedStyle(el);
      if (cs.position !== 'absolute' && cs.position !== 'fixed') continue;
      if (!D.textOf(el) && !/^(IMG|BUTTON|A)$/.test(el.tagName)) continue;
      mark(el);
    }
  }

  // 互动栏最底部的「听抖音」和「更多（省略号）」：
  // 类名全是哈希，只有 data-e2e 和文案可靠；「听抖音」正好是「更多」的前一个兄弟节点。
  // 它们不在点赞等按钮的静态隐藏规则里，必须单独标记，否则整条互动栏藏了它还露着。
  function markExtra(v, vr) {
    let found = false;
    document.querySelectorAll('[data-e2e="video-play-more"]').forEach(more => {
      const r = more.getBoundingClientRect();
      if (r.width < 1 || r.height < 1 || !D.near(r, vr, 60)) return;
      mark(more);
      const rail = more.parentElement;
      if (!rail) return;
      for (const child of rail.children) {
        if (D.textOf(child) === '听抖音') {
          mark(child);
          found = true;
        }
      }
    });
    if (found) return;

    // 兜底：某些布局没有「更多」按钮，按文案在卡片内找一次
    const card = cardOf(v, vr) || v.parentElement;
    if (!card) return;
    let n = 0;
    for (const el of card.querySelectorAll('div')) {
      if (++n > 1200) break;
      if (D.textOf(el) !== '听抖音') continue;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1 || !D.near(r, vr, 60)) continue;
      let box = el;
      while (box.parentElement && D.textOf(box.parentElement) === '听抖音') box = box.parentElement;
      mark(box);
      break;
    }
  }

  // 画面中下方的「原始尺寸 / 智能缩放」按钮（搜索页视频卡片的横屏智能缩放开关）。
  // 文案随状态切换：未缩放时是「智能缩放」，缩放中才显示「原始尺寸」。
  // 真机（2026-12）实测：它挂在 .douyin-player 里，是 div > div(svg + 文案) 的
  // 绝对定位容器（111×38、z-index 6，内层 opacity .4）。markOverlays 把播放器容器
  // 里的元素统一跳过（控制条不动），所以它一直没被浮层体系接管 ——
  // 表现为其他浮层收起后它还单独露着。这里按文案 + 尺寸定位，标记成 data-dyc-ui，
  // 跟标题 / 互动栏一起显隐。类名全是哈希、没有 data-e2e，只能按文案找。
  function markOriginalSize(v, vr) {
    const card = (v && v.closest && v.closest('[data-e2e="feed-active-video"], [data-e2e="feed-item"]')) ||
      activeCard() || cardOf(v, vr) || (v && v.parentElement);
    if (!card) return 0;
    const scope = card.querySelector('.douyin-player') || card;
    let hits = 0;
    let n = 0;
    for (const el of scope.querySelectorAll('div')) {
      if (++n > 400) break;
      if (el.childElementCount > 3) continue;
      const t = D.textOf(el);
      if (t !== '原始尺寸' && t !== '智能缩放') continue;
      const r = el.getBoundingClientRect();
      if (r.width < 20 || r.height < 16 || r.width > 420 || r.height > 80) continue;
      if (vr && vr.width && !D.near(r, vr, 60)) continue;
      // 向上收拢到按钮外框（外层定位容器与内层同尺寸），整体隐藏不留空位
      let box = el;
      while (box.parentElement && box.parentElement !== scope) {
        const p = box.parentElement;
        const pr = p.getBoundingClientRect();
        if (pr.width > 420 || pr.height > 80) break;
        if (Math.abs(pr.width - r.width) > 40 || Math.abs(pr.height - r.height) > 24) break;
        box = p;
      }
      mark(box);
      hits++;
    }
    return hits;
  }

  // 画面左下角的游戏卡片。文案随版本变，实测至少三种：
  //   「游戏 原神 · 评分高达9.3」「游戏 原神 · 免下载立即玩」「秒玩小游戏」
  // 以前只认"评分高达"，所以带"免下载立即玩"的那版会一直露在画面上。
  // 现在统一按"以『游戏』开头 或 带游戏推广话术"识别，再用小尺寸 + 位置排除标题 / 评论。
  const GAME_TEXT_RE = /^(游戏|小游戏)|(评分高达|免下载|立即玩|秒玩|玩游戏|游戏中心|打开游戏|一键玩)/;
  const isGameText = t => !!t && t.length <= 60 && GAME_TEXT_RE.test(t);

  // 类名同样是哈希，按小尺寸 + 固定文案定位；直接永久隐藏，避免跟着浮层切换时慢半拍。
  function markGame(v, vr) {
    // 面板开关：关掉后游戏卡片原样显示
    if (D.settings && D.settings.hideGame === false) return;
    // 优先用整张活动卡：游戏卡片可能挂在播放器外层，cardOf 只到 .slider-video 会漏
    const card = v.closest('[data-e2e="feed-active-video"], [data-e2e="feed-item"]') ||
      cardOf(v, vr) || v.parentElement;
    if (!card) return;

    const near = el => {
      const r = el.getBoundingClientRect();
      // 宽度随游戏名变长（实测「游戏 绝区零 · 评分高达9.1」314px），上限留足余量
      if (r.width < 40 || r.height < 12 || r.width > 420 || r.height > 48) return null;
      if (vr.width && !D.near(r, vr, 48)) return null;
      if (el.closest(D.SIDE_SEL + ', [data-e2e*="comment"], [class*="comment-list"], [class*="comment-panel"]')) return null;
      if (el.closest('.video-info-detail, [data-e2e*="video-info"]')) return null;
      return r;
    };

    // 1) 明确的 game anchor 语义（如果当前版本带这类标记）
    let n = 0;
    for (const el of card.querySelectorAll('[class*="game-anchor" i], [data-e2e*="game-anchor" i], [class*="gameAnchor" i]')) {
      if (++n > 6) break;
      if (near(el)) { hideGameCard(el); gameDone = true; return; }
    }

    // 2) 按文案找小卡片；向上取到包含它的最大小容器，连图标一起藏
    n = 0;
    for (const el of card.querySelectorAll('div, span, a, section')) {
      if (++n > 900) break;
      if (!isGameText(D.textOf(el)) || !near(el)) continue;
      let box = el;
      while (box.parentElement && box.parentElement !== card) {
        const p = box.parentElement;
        if (!near(p)) break;
        if (!isGameText(D.textOf(p))) break;
        box = p;
      }
      hideGameCard(box);
      gameDone = true;
      return;
    }
  }

  // 游戏推广卡的独立同步入口：不经过 enabled()，
  // 所以关掉「浮层自动隐藏」后它仍然按 hideGame 开关隐藏。
  function syncGameCard(force) {
    if (!D.route.player) return;
    if (D.settings && D.settings.hideGame === false) {
      clearGameMarks();
      gameDone = false;
      return;
    }
    if (!force && (gameDone || tickLeft <= 0)) return;
    const v = activeVideo() || currentVideo || D.playingVideo();
    if (!v || !v.isConnected || D.isOverlayVideo(v)) return;
    let vr = v.getBoundingClientRect();
    // 暂停 / 图文时 <video> 矩形为 0，退回整张卡片
    if (!vr.width || !vr.height) {
      const card = v.closest('[data-e2e="feed-active-video"], [data-e2e="feed-item"]');
      vr = card ? card.getBoundingClientRect() : vr;
    }
    if (!vr.width || !vr.height) return;
    if (!force) tickLeft--;
    markGame(v, vr);
  }

  // 画面里内嵌的「直播小窗」：一个 337×189 的推荐窗，内部叠 <video> + <canvas>，
  // 文案是「直播加载中」，外层 <a> 带 LiveLinkA，根节点是 <div data-e2e="feed-live">。
  // 真机记录（2026-11）证实它和热播头像浮窗是两个独立元素，需要分别处理。
  // 用 feed-live / LiveLinkA 两个标识，配合尺寸与「内部必须有 video 或 canvas」避免
  // 误伤真正的直播间页面（真实直播间播放器远大于这个尺寸）。
  function markLiveWindow() {
    let n = 0;
    for (const el of document.querySelectorAll('[data-e2e="feed-live"], a[class*="LiveLinkA"]')) {
      if (el.hasAttribute('data-dyc-hide')) continue;
      // 关键区分：内嵌直播小窗是"叠在视频上的独立浮层"，
      // 而搜索页 / 信息流的视频卡片本身也在 .slider-video / .douyin-player 里。
      // 不排除的话会把整张视频卡片 display:none，表现为视频区域空白、高度为 0。
      if (el.closest('.slider-video, .douyin-player, [data-e2e="feed-item"]')) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 120 || r.height < 80 || r.width > 480 || r.height > 300) continue;
      if (!el.querySelector('video')) continue;
      if (!el.querySelector('canvas')) continue;
      hidePermanent(el);
      n++;
      // 只隐藏内层会留下一个黑底空框：向上找尺寸接近、且自己有背景色的容器一并隐藏。
      let host = el.parentElement;
      for (let i = 0; i < 2 && host && host !== document.body; i++, host = host.parentElement) {
        if (host.closest('.slider-video, .douyin-player, [data-e2e="feed-item"]')) break;
        const hr = host.getBoundingClientRect();
        if (hr.width > 480 || hr.height > 300) break;
        if (Math.abs(hr.width - r.width) > 60 || Math.abs(hr.height - r.height) > 60) break;
        const cs = getComputedStyle(host);
        if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.backgroundImage !== 'none') {
          hidePermanent(host);
          n++;
          break;
        }
      }
    }
    return n;
  }

  // 推广类浮层的统一入口：热播头像浮窗 + 内嵌直播小窗
  function markPromos() {
    return markLivePromo() + markLiveWindow();
  }

  // 画面右侧「作者正在直播」的头像浮窗。
  // 真机结构（2026-11）：<a data-e2e="web_homepage_hot"> 内部同时有
  //   ① 头像本体 SPAN.semi-avatar-wrapper —— 必须保留
  //   ② 红色脉冲圈 SPAN.semi-avatar-additionalBorder —— 隐藏
  //   ③ 左上角红底「直播」角标（底图 avatar-live.png）—— 隐藏
  //   ④ 头像下方的关注红加号 —— 隐藏
  // 早期整块隐藏会把头像一起干掉、只剩一个红加号，所以改为只标这三样，
  // 并用 mark() 跟其他浮层信息一起显隐，而不是永久隐藏。
  // 它会跟着换片重新挂载，因此除换片时标一次，看门狗 tick 也要补标。
  function markLivePromo() {
    let n = 0;
    for (const a of document.querySelectorAll('a[data-e2e="web_homepage_hot"]')) {
      const box = a.getBoundingClientRect();
      if (box.width < 20 || box.width > 140) continue;
      // 整个浮窗（含头像本体）跟随其他浮层信息显隐，不再常驻
      mark(a);
      a.setAttribute('data-dyc-instant', '');   // 去掉直播头像的呼吸缩放动画
      n++;
      // 红圈、「直播」角标、关注加号永久隐藏：头像保留，但不该再像"正在直播"
      for (const el of a.querySelectorAll('[class*="additionalBorder"]')) {
        hidePermanent(el);
        n++;
      }
      for (const img of a.querySelectorAll('img[src*="avatar-live"]')) {
        hidePermanent(img.closest('div') || img);
        n++;
      }
      for (const el of a.querySelectorAll('[class*="semi-icon"], [class*="follow"], [class*="Follow"]')) {
        const r = el.getBoundingClientRect();
        if (r.width < 8 || r.width > 40 || r.height < 8 || r.height > 40) continue;
        hidePermanent(el);
        n++;
      }
    }
    // 兜底：抖音有时换掉外层 data-e2e，或头像浮窗从别的入口挂载，
    // 这时按「直播」角标底图反推整个浮窗，不依赖固定选择器。
    for (const img of document.querySelectorAll('img[src*="avatar-live"]')) {
      hidePermanent(img.closest('div') || img);
      let host = img.parentElement;
      for (let i = 0; i < 5 && host && host !== document.body; i++, host = host.parentElement) {
        const r = host.getBoundingClientRect();
        if (r.width >= 20 && r.width <= 140 && r.height >= 20 && r.height <= 140) {
          mark(host);
          host.setAttribute('data-dyc-instant', '');
          break;
        }
      }
      n++;
    }
    return n;
  }

  // 「推荐」类浮层统一处理（v1.9.11 重做）。
  // 这一类在抖音上有三种形态，以前只认了前两种、而且尺寸下限写死 40px：
  //   ① 左下角「某某 推荐」卡片（带图标，通常 40px 以上宽）；
  //   ② 作者名字上方的小「推荐」标签（常常只有 20~40px 宽，直接被 40px 下限挡掉）；
  //   ③ 「1.2万人推荐」这种人气推荐条（文案更长，位置可能贴着标题上方）。
  // 它们唯一的共同点：文本以「推荐」结尾，并且是压在画面上的小尺寸元素。
  // 所以这里统一按"文本 + 小尺寸 + 靠近画面"识别，用"排除标题 / 评论 / 大容器"防误伤，
  // 标记方式与「某某 推荐」完全一致（data-dyc-ui + data-dyc-instant），
  // 也就是跟标题 / 互动栏一起出现、一起隐藏。
  const RECOMMEND_RE = /推荐$/;
  const REC_W = 340;      // 单条推荐卡片的最大宽度
  const REC_H = 64;       // 最大高度

  function markInstant(el) {
    if (!el || el.nodeType !== 1) return;
    el.setAttribute('data-dyc-instant', '');
    mark(el);
  }

  function markRecommend(v, vr) {
    const card = v.closest('[data-e2e="feed-active-video"], [data-e2e="feed-item"]') ||
      cardOf(v, vr) || v.parentElement;
    if (!card) return 0;

    let hits = 0;
    let n = 0;

    // ① 先按语义容器整条标记：播放器自带的「共 N 人推荐」条（.xgplayer-recommend-tag）。
    //    它内部的文案在指针悬停时会切成「点击推荐」之类，只按"文本以推荐结尾"匹配
    //    只能命中静止态，整条标记容器后，里面怎么换文案都会一起隐藏。
    for (const tag of card.querySelectorAll('[class*="recommend-tag"]')) {
      if (++n > 4) break;
      const tr = tag.getBoundingClientRect();
      if (!tr.width || tr.height > 120) continue;
      if (vr.width && tr.width > vr.width * 1.2) continue;
      if (tag.hasAttribute('data-dyc-ui')) continue;
      markInstant(tag);
      hits++;
    }

    n = 0;
    for (const el of card.querySelectorAll('div, span, a, section, p, i, em, b, button')) {
      if (++n > 1200) break;
      if (el.childElementCount > 8 || el.contains(v)) continue;
      const t = D.textOf(el);
      if (!t || t.length > 24 || !RECOMMEND_RE.test(t)) continue;
      if (el.closest('[data-dyc-ui]')) continue;   // 已被上面整条标记的容器覆盖
      // 评论面板整块跳过：它通常挂在视频卡片内部，而顶部 tab 里有「相关推荐」，
      // 文案正好以「推荐」结尾、尺寸又小，会被当成推荐浮层标记 ——
      // 结果评论区的标题栏 / 关闭 × 跟着视频浮层一起显隐（真机复现：
      // LookModalFrameFast 里的 tab 栏被打上 data-dyc-ui，浮层收起时 opacity 变 0）。
      // 只有带「相关推荐」tab 的视频才会中招，所以表现为"有的视频标题栏会消失"。
      if (el.closest(D.SIDE_SEL + ', [id*="relatedVideoCard"], [data-e2e*="comment"], [class*="comment-list"], [class*="comment-panel"], [class*="comment-header"], [class*="comment-input"], [class*="comment-mainContent"]')) continue;

      // 已经在信息块里的推荐条：信息块收起时它自然跟着收起，不必单独标记。
      // 否则标题「好物推荐」这类文案会白占"最多 3 条"的名额，把真正的推荐卡片挤掉。
      const info = el.closest('.video-info-detail, [data-e2e*="video-info"]');
      if (info && info.hasAttribute('data-dyc-ui')) continue;

      const r = el.getBoundingClientRect();
      if (r.width < 14 || r.height < 10) continue;
      // 标题也可能以「推荐」结尾（例如「好物推荐」）：靠尺寸挡掉 ——
      // 标题 / 话题块通常又宽又高，远超这里的上限。
      if (r.width > REC_W || r.height > REC_H) continue;
      if (vr.width && !D.near(r, vr, 60)) continue;

      // 向上收拢到"包含图标 / 背景"的同一文案小容器
      let box = el;
      while (box.parentElement && box.parentElement !== card) {
        const p = box.parentElement;
        const pr = p.getBoundingClientRect();
        if (pr.width > REC_W || pr.height > REC_H) break;
        if (D.textOf(p) !== t) break;
        box = p;
      }
      if (box.hasAttribute('data-dyc-ui')) continue;   // 已经被上一层收拢标记过
      markInstant(box);
      if (++hits >= 3) break;                          // 一张卡片最多 3 个，防止误伤成片
    }
    return hits;
  }

  // 文案下方的 AI 按钮（当前文案「识别画面」，以后会随视频变）。
  // 真机结构：[data-e2e="video-info"] > div > [作者行, 标题, 「AI 按钮行」, 作者声明…]。
  // 文案下方那一行现在常有两个胶囊按钮（2026-12 实测）：
  //   ① 延伸阅读 / 相关搜索：文案随视频变化（如「1973年协和机追日食咋操作」），部分视频才有；
  //   ② 「识别画面」：大部分视频都有，暂停时更常见。
  // 两者在同一行、类名全是哈希，所以按「标题之后、整行宽、高度 28~80」定位行，
  // 再按行内胶囊按钮的文案区分（识别画面固定，其余算延伸阅读），不依赖具体文案。
  // 只在信息行或开关变化时重新测量，避免每秒先显示再隐藏同一排按钮。
  let aiInfo, aiMode, aiDirty = true;
  const aiObserver = new MutationObserver(() => { aiDirty = true; });
  function syncAi() {
    const uh = (D.settings && D.settings.uiHide) || {};
    const onRead = uh.ai === true;
    const onRecog = uh.aiRecog === true;
    const mode = Number(onRead) + 2 * Number(onRecog);
    if (!mode && !aiInfo) return;
    // 页面里有多张卡片，每张都有 video-info；取第一个会标到视口外的卡片上
    // （表现为"勾了 AI 但当前视频的按钮 / 相关搜索没被隐藏"）。优先当前播放卡片。
    const card = document.querySelector('[data-e2e="feed-active-video"]');
    const info = (card && card.querySelector('[data-e2e="video-info"]')) || document.querySelector('[data-e2e="video-info"]');
    if (aiInfo === info && aiMode === mode && !aiDirty) return;
    aiObserver.disconnect();
    aiInfo?.querySelectorAll('[data-dyc-ai-hide]').forEach(el => el.removeAttribute('data-dyc-ai-hide'));
    aiInfo = mode ? info : null;
    aiMode = mode;
    if (!aiInfo) return;
    aiObserver.observe(info, { childList: true, subtree: true, characterData: true });
    const ir = info.getBoundingClientRect();
    aiDirty = !ir.width || !ir.height;
    if (!ir.width || !ir.height) return;
    const box = info.firstElementChild;
    if (!box) return;
    const kids = Array.from(box.children);
    // 文案下方的附加卡片（AI 按钮 / 相关搜索 / 音乐卡）都排在标题之后；
    // 作者行在标题之前。按「标题之后」筛选，天然排除作者，不依赖类名哈希。
    const ti = kids.findIndex(el => /title/i.test(String(el.className || '')));
    for (let i = kids.length - 1; i > ti; i--) {
      const row = kids[i];
      const r = row.getBoundingClientRect();
      if (r.width < 120 || r.height < 28 || r.height > 80) continue;
      if (r.width > ir.width + 4) continue;
      if (row.matches('[class*="account"]') || row.querySelector('[data-e2e*="nickname"], [data-e2e*="avatar"], [data-e2e*="follow"]')) continue;
      const t = String(row.textContent || '').trim();
      if (!t) continue;
      // 两个都关：整行收掉（只单独藏子按钮会留一条 48px 空行）
      if (onRead && onRecog) {
        row.setAttribute('data-dyc-ai-hide', 'row');
        return;
      }
      // 只关一项：定位行内的胶囊按钮
      let hit = false;
      for (const b of row.children) {
        const bt = String(b.textContent || '').trim();
        if (!bt) continue;
        const br = b.getBoundingClientRect();
        if (br.height < 20 || br.height > 56 || br.width < 40) continue;
        if (/识别画面/.test(bt)) {
          if (onRecog) { b.setAttribute('data-dyc-ai-hide', 'recog'); hit = true; }
        } else if (onRead) {
          b.setAttribute('data-dyc-ai-hide', 'read');
          hit = true;
        }
      }
      if (hit) return;
    }
  }

  function sync(video) {
    if (!enabled()) {
      clearTimeout(timer);
      timer = 0;
      if (!html.classList.contains('dyc-ui-on')) html.classList.add('dyc-ui-on');
      clearMarks();
      clearPermanent();
      // 浮层总开关关掉时，游戏推广卡与 AI 卡片仍按各自开关隐藏
      syncGameCard(true);
      try { syncAi(); } catch (e) { /* 忽略 */ }
      currentVideo = null;
      currentRect = null;
      return;
    }

    const v = video || D.playingVideo();
    if (!v) return;
    // 聊天页 / 弹层里的播放器不参与信息流浮层标记
    if (D.isOverlayVideo(v)) return;
    const vr = v.getBoundingClientRect();
    if (!vr.width || !vr.height) {
      // 图文：卡片里没有可见的 <video>（矩形为 0），抖音把轮播挂在一个 0×0 的视频上。
      // 视频专用的信息区 / 互动栏没有参照，这里只做清理 + 游戏 / 推荐卡片标记，
      // 否则整段直接 return，图片内容上的「游戏 XX」推广卡会一直露着。
      const card = v.closest('[data-e2e="feed-active-video"], [data-e2e="feed-item"]');
      const cr = card ? card.getBoundingClientRect() : null;
      if (!cr || !cr.width || !cr.height) return;
      currentVideo = v;
      syncAt = performance.now();
      currentRect = cr;
      clearMarks();
      syncAi();
      markGame(v, cr);
      markPromos();
      markOriginalSize(v, cr);
      recDone = markRecommend(v, cr) > 0;
      if (v.paused || !wasInside) hide();
      D.log('overlay: 图文卡片，仅补标游戏 / 推荐卡片');
      return;
    }

    // 同一个视频 500ms 内只重新标记一次，避免事件密集时反复查 DOM
    const now = performance.now();
    if (v === currentVideo && now - syncAt < 500) return;

    currentVideo = v;
    currentRect = vr;
    syncAt = now;
    rectAt = now;

    clearMarks();
    syncAi();
    markInfo(vr);
    markRail(vr);
    markOverlays(v, vr);
    markExtra(v, vr);
    markGame(v, vr);
    markPromos();
    markOriginalSize(v, vr);
    recDone = markRecommend(v, vr) > 0;
    // 新视频默认保持干净；但鼠标还在画面里时不要突然隐藏，
    // 否则会表现为"刚动一下就瞬间消失"，和 2 秒延迟的规则不一致。
    // 暂停的视频例外：切过去先立即收起一次。
    if (v.paused || !wasInside) hide();
    D.log('overlay: 已标记浮层', marked.length, '个');
  }

  function onMove() {
    raf = 0;
    const e = pending;
    pending = null;
    if (!enabled()) return;
    if (!e || !D.route.player) return;

    // 评论区是独立面板：鼠标落在面板里时不唤出浮层（并立刻收起）。
    // 只按坐标判断，不整段屏蔽 —— 评论区开着时鼠标回到画面，浮层照常显示
    // （头像 / 文案 / 控制条 / 箭头都要能唤出来）。
    const pane = D.sidePane;
    const pr = pane && pane.getBoundingClientRect();
    const overPane = !!(pr && pr.width > 200 && pr.height > 100 &&
      e.clientX >= pr.left && e.clientX <= pr.right &&
      e.clientY >= pr.top && e.clientY <= pr.bottom);
    if (overPane) {
      if (wasInside) wasInside = false;
      hide();
      return;
    }

    // 画面矩形按需刷新：最多每 250ms 读一次布局，既不会用到换视频/开评论后的旧尺寸，
    // 也不会给每帧增加布局开销。
    const now = performance.now();
    if (!currentRect || now - rectAt > 250) {
      // 优先当前活动卡片里的视频：暂停 / 切广告后 currentVideo 可能是预加载卡片
      const v = activeVideo() || currentVideo || D.playingVideo();
      if (v && v !== currentVideo) currentVideo = v;
      const ar = activeRect();
      if (ar) {
        currentRect = ar;
        rectAt = now;
      } else if (v) {
        currentRect = v.getBoundingClientRect();
        rectAt = now;
      }
      if (!currentRect) return;
      // 缓存的元素被播放器重渲染移出 DOM 时，矩形会是 0；退回当前在播的视频重取
      if (!currentRect.width || !currentRect.height) {
        const live = D.playingVideo();
        if (live && live !== currentVideo) {
          currentVideo = live;
          currentRect = live.getBoundingClientRect();
          rectAt = now;
        }
      }
    }

    const r = currentRect;
    const pad = 4;
    const inside = e.clientX > r.left - pad && e.clientX < r.right + pad &&
      e.clientY > r.top - pad && e.clientY < r.bottom + pad;

    if (inside) {
      // 进入或内部移动：立即显示，并不断重置 2 秒计时 -> 只要还在动就一直显示
      wasInside = true;
      show();
    } else if (wasInside) {
      // 从画面内移到画面外：不再重置计时，2 秒后自然隐藏
      wasInside = false;
      arm();
    }
    // 一直在画面外移动时什么都不做，避免无限推迟隐藏
  }

  // 用捕获阶段：评论面板内部可能 stopPropagation，冒泡到 document 就收不到，
  // 表现为"在评论里动鼠标仍然弹出浮层"。
  document.addEventListener('pointermove', e => {
    if (!D.route.player) return;
    pending = e;
    if (raf) return;
    raf = requestAnimationFrame(onMove);
  }, { passive: true, capture: true });

  // 滚轮不会触发 pointermove；指针停在画面上滑动滚轮时也让浮层显示
  document.addEventListener('wheel', e => {
    if (!D.route.player) return;
    pending = e;
    if (raf) return;
    raf = requestAnimationFrame(onMove);
  }, { passive: true });

  // 暂停 / 恢复由播放器事件驱动，不轮询。
  // 只认当前在播的那条视频，预加载的相邻视频暂停不会影响当前画面。
  // 暂停瞬间立即收起一次；之后鼠标移动照常显示，静止 2 秒照常收起。
  document.addEventListener('pause', e => {
    if (!(e.target instanceof HTMLVideoElement) || !D.route.player) return;
    const v = currentVideo || D.playingVideo();
    if (e.target !== v) return;
    hide();
  }, true);
  document.addEventListener('play', e => {
    if (!(e.target instanceof HTMLVideoElement) || !D.route.player) return;
    const v = currentVideo || D.playingVideo();
    if (e.target !== v) return;
    // 鼠标还停在画面上时，恢复播放也把浮层带回来
    if (wasInside) show();
  }, true);

  // 视口变化时刷新缓存矩形（只做一次，不循环）
  window.addEventListener('resize', () => {
    currentRect = null;
    aiDirty = true;
    if (D.route.player) sync();
  }, { passive: true });

  D.overlay = {
    sync,
    // 暂停时补标游戏卡片：抖音的推广卡常在暂停后才渲染，而且此时 <video> 被暂停层
    // 盖住、矩形为 0，用所在卡片的矩形作参照（由 main.js 的 pause 监听调用）。
    hideGameNow() {
      if (!D.route.player) return;
      if (enabled()) {
        try { markPromos(); } catch (err) { /* 忽略 */ }
      }
      syncGameCard(true);
    },
    // 周期性补标（main.js 的 2 秒看门狗调用）：游戏卡片 / 推荐卡片经常比视频晚一步渲染，
    // 只在换片时标一次会漏。这里只扫左下角两类小卡片，每个视频最多补 6 次（约 12 秒）。
    tick() {
      if (!D.route.player) return;
      if (!enabled()) {
        // 浮层总开关关闭时，只补标有独立开关的游戏推广卡与 AI 卡片
        try { syncGameCard(); } catch (err) { /* 忽略 */ }
        try { syncAi(); } catch (err) { /* 忽略 */ }
        return;
      }
      // 新浮窗由下方观察器处理，避免每秒全页扫描。
      // AI 按钮随换片重渲染，没勾选时这里只是廉价清理
      try { syncAi(); } catch (err) { /* 忽略 */ }
      // 「原始尺寸」按钮常比 video 晚挂载：换片时标一次会漏，这里有限次补标
      if (origLeft > 0) {
        const ov = activeVideo() || currentVideo || D.playingVideo();
        if (ov && ov.isConnected && !D.isOverlayVideo(ov)) {
          if (markOriginalSize(ov, null) > 0) origLeft = 0;
          else origLeft--;
        }
      }
      if (gameDone && recDone) return;
      if (tickLeft <= 0) return;
      const v = activeVideo() || currentVideo || D.playingVideo();
      if (!v || !v.isConnected || D.isOverlayVideo(v)) return;
      let vr = v.getBoundingClientRect();
      // 暂停时 <video> 的矩形是 0，退回卡片矩形，否则整段补标直接 return
      if (!vr.width || !vr.height) {
        const card = v.closest('[data-e2e="feed-active-video"], [data-e2e="feed-item"]');
        vr = card ? card.getBoundingClientRect() : vr;
      }
      if (!vr.width || !vr.height) return;
      tickLeft--;
      if (!gameDone) markGame(v, vr);
      if (!recDone) recDone = markRecommend(v, vr) > 0;
    },
    applySettings() {
      // 游戏卡片开关独立于浮层显隐：关掉立即恢复，开着立即补标
      try { syncGameCard(true); } catch (e) { /* 忽略 */ }
      // AI 开关独立于浮层显隐，勾选状态一变就立即重标 / 清标
      try { syncAi(); } catch (e) { /* 忽略 */ }
      if (!D.route.player) {
        clearMarks();
        clearPermanent();
        return;
      }
      if (!enabled()) {
        clearTimeout(timer);
        timer = 0;
        if (!html.classList.contains('dyc-ui-on')) html.classList.add('dyc-ui-on');
        clearMarks();
        clearPermanent();
        currentVideo = null;
        currentRect = null;
        return;
      }
      // 从"关闭"切回"开启"时，强制重新标记一次，别被 500ms 去重挡住
      currentVideo = null;
      currentRect = null;
      syncAt = 0;
      sync();
    },
    reset() {
      aiObserver.disconnect();
      aiDirty = true;
      clearMarks();
      clearPermanent();
      clearGameMarks();
      hide();
      currentVideo = null;
      currentRect = null;
      wasInside = false;
      rectAt = 0;
    }
  };
  // 头像浮窗 / 内嵌直播小窗经常在换片后临时挂载、几秒后又被整体重建。
  // 只靠 2 秒轮询会漏（标签页不可见时 main.js 的看门狗还会直接跳过），
  // 所以这里监听新增节点，浮窗一出现就立刻补标。
  //
  // 性能：抖音每秒会新增几十上百个节点（弹幕、评论、骨架屏），
  // 原先在回调里对每个新增节点做 matches + querySelector 全树查询，
  // 弹幕一多就明显掉帧。现在回调只安排一次合并检查，真正的查询最多每 150ms 一次。
  // 再进一步：只有新增节点里**真的出现**直播小窗 / 热播头像浮窗的特征时才安排检查，
  // 弹幕、评论、点赞数这类高频节点直接忽略 —— 长时间刷视频的卡顿主要来自这里。
  let promoTimer = 0;
  function schedulePromos() {
    if (promoTimer) return;
    promoTimer = setTimeout(() => {
      promoTimer = 0;
      markPromos();
    }, 150);
  }
  const PROMO_SEEN_SEL = '[data-e2e="feed-live"], a[data-e2e="web_homepage_hot"], [class*="LiveLinkA"], img[src*="avatar-live"]';
  try {
    const mo = new MutationObserver(list => {
      if (promoTimer) return;
      for (const rec of list) {
        if (rec.addedNodes.length && rec.target.matches?.(PROMO_SEEN_SEL)) { schedulePromos(); return; }
        for (const node of rec.addedNodes) {
          if (!node || node.nodeType !== 1) continue;
          if (node.matches && node.matches(PROMO_SEEN_SEL)) { schedulePromos(); return; }
          if (node.querySelector && node.querySelector(PROMO_SEEN_SEL)) { schedulePromos(); return; }
        }
      }
    });
    const observe = () => mo.observe(document.body, { childList: true, subtree: true });
    if (document.body) observe();
    else document.addEventListener('DOMContentLoaded', observe, { once: true });
  } catch (e) { /* 忽略 */ }
})();

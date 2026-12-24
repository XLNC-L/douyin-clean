/* 仅处理信息流里的直播预览和推广小窗，不参与主视频切换。 */
(() => {
  const D = window.__DYC;
  if (!D) return;

  let observing = false;
  let diagAdd;
  // ---------- 头像旁弹出的直播 / 推广小窗 ----------
  const BTN_SEL = '[aria-label*="关闭"], [aria-label*="close" i], [title*="关闭"], [title*="close" i], [class*="close" i]';
  const tries = new WeakMap();      // 关闭按钮 -> 已尝试次数
  let lastScan = 0;
  let lastClose = 0;

  function btnUsable(el) {
    if (!el || (tries.get(el) || 0) >= 2) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 6 || r.height < 6) return false;
    if (r.width > 56 || r.height > 56) return false;     // 大的不是小窗关闭按钮
    if (r.bottom < 0 || r.top > window.innerHeight) return false;
    return true;
  }

  // 在小窗范围内找关闭按钮：先认语义标记，再认"只有一颗 ×"的按钮
  function closeBtnIn(scope) {
    if (!scope || !scope.querySelectorAll) return null;
    let n = 0;
    for (const el of scope.querySelectorAll(BTN_SEL)) {
      if (++n > 30) break;
      if (btnUsable(el)) return el;
    }
    n = 0;
    for (const el of scope.querySelectorAll('div, span, i, b, button, a')) {
      if (++n > 240) break;
      if (el.children.length) continue;
      if (!btnUsable(el)) continue;
      const t = D.textOf(el);
      if (t.length > 2 || !/^[×✕✖✗╳xX]$/.test(t)) continue;
      return el;
    }
    return null;
  }

  // 小尺寸、可见、不是正在播放的视频 -> 顺着祖先找关闭按钮（最多 5 层，越往上越像整页就停）
  function closeBtnOfMini(v, main) {
    const r = v.getBoundingClientRect();
    if (r.width < 120 || r.width > 720) return null;
    if (r.height < 80 || r.height > 520) return null;
    if (r.right < 0 || r.left > window.innerWidth) return null;
    if (r.bottom < 0 || r.top > window.innerHeight) return null;
    if (main) {
      const mr = main.getBoundingClientRect();
      if (r.width * r.height >= mr.width * mr.height * 0.6) return null;
    }

    let node = v.parentElement;
    for (let i = 0; i < 5 && node && node !== document.body; i++, node = node.parentElement) {
      const br = node.getBoundingClientRect();
      if (br.width > 780 || br.height > 660) break;      // 已经不是小窗了
      const btn = closeBtnIn(node);
      if (btn) return btn;
    }
    return null;
  }

  // ---------- 头像旁直播小窗：结构快照 ----------
  // 这种小窗只显示几秒就自动消失，等开发者来看时早就没了。
  // 这里在它出现的那一刻把结构记进诊断日志（popup 一键复制），
  // 之后按真实结构补关闭逻辑，不用再靠猜。
  const POPUP_SEL = '[class*="live" i], [data-e2e*="live" i], [class*="preview" i], [class*="float" i], canvas, iframe';
  const popupSeen = new Map();          // 结构签名 -> 最近一次记录时间
  let popupScanAt = 0;

  function popupChainOf(el) {
    const chain = [];
    let node = el;
    for (let i = 0; i < 5 && node && node !== document.body; i++, node = node.parentElement) {
      const cls = String(node.className || '').trim().split(/\s+/).slice(0, 2).filter(Boolean).join('.');
      const e2e = node.getAttribute('data-e2e') || '';
      chain.push(node.tagName + (cls ? '.' + cls : '') + (e2e ? '[' + e2e + ']' : ''));
    }
    return chain;
  }

  // 只扫"画面右侧、小尺寸、可见"的节点，并限制候选数量；
  // 同一结构 10 秒内只记一次，避免小窗常驻时把日志刷满。
  function scanLivePopups(main) {
    const now = Date.now();
    if (now - popupScanAt < 900) return;
    popupScanAt = now;
    let n = 0;
    for (const el of document.querySelectorAll(POPUP_SEL)) {
      if (++n > 60) break;
      if (main && (el === main || el.contains(main) || main.contains(el))) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 60 || r.width > 380) continue;
      if (r.height < 60 || r.height > 480) continue;
      if (r.left < window.innerWidth * 0.55) continue;    // 头像旁 / 画面右侧
      if (r.bottom < 0 || r.top > window.innerHeight) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') < 0.1) continue;
      const sig = el.tagName + '|' + String(el.className || '').slice(0, 50) + '|' +
        Math.round(r.width) + 'x' + Math.round(r.height);
      if (now - (popupSeen.get(sig) || 0) < 10000) continue;
      popupSeen.set(sig, now);
      if (popupSeen.size > 60) {
        for (const [k, t] of popupSeen) if (now - t > 60000) popupSeen.delete(k);
      }
      diagAdd('live-popup', {
        rect: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)],
        tag: el.tagName,
        txt: D.textOf(el).slice(0, 60),
        v: el.querySelector('video') ? 1 : 0,
        img: el.querySelector('img') ? 1 : 0,
        cv: el.querySelector('canvas') ? 1 : 0,
        ifr: el.querySelector('iframe') ? 1 : 0,
        btn: closeBtnIn(el.parentElement || el) ? 1 : 0,
        chain: popupChainOf(el)
      });
    }
  }

  // 头像旁 / 右侧的直播预览小窗（实测 166×296）：只显示几秒，露着干扰观看。
  // 这类小窗不能当成"当前视频是直播"去跳过（那会误伤正常视频），
  // 所以单独处理：直接隐藏，并把结构记进诊断日志备查。
  // 只认 [data-e2e="feed-live"] 且小尺寸，全屏直播（1980×871）不受影响。
  let miniScanAt = 0;
  let miniHidden = [];
  let miniDiagAt = 0;

  // 小窗一插进 DOM 就标记，不等 1 秒轮询 —— 否则会先露出来几百毫秒再消失，
  // 这段时间正好压住右侧互动栏，鼠标移上去不出点赞/评论。
  function markMiniNow(el) {
    if (!el || el.nodeType !== 1 || !el.matches) return;
    if (!el.matches('[data-e2e="feed-live"]')) return;
    requestAnimationFrame(() => {
      if (!observing || !el.isConnected || el.hasAttribute('data-dyc-mini-hide')) return;
      const r = el.getBoundingClientRect();
      if (r.width < 60 || r.width > 420) return;
      if (r.height < 60 || r.height > 640) return;
      el.setAttribute('data-dyc-mini-hide', '');
      miniHidden.push(el);
      // 外层白框同样要收，否则会剩一圈白底 + 右上角的 ×
      const box = miniBoxOf(el);
      if (box) {
        closeMiniBox(box);
        box.setAttribute('data-dyc-mini-hide', '');
        miniHidden.push(box);
      }
      diagAdd('live-mini-hide', {
        why: 'observer',
        rect: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)],
        box: box ? [Math.round(box.getBoundingClientRect().width), Math.round(box.getBoundingClientRect().height)] : null,
        chain: popupChainOf(el)
      });
    });
  }

  const miniMo = new MutationObserver(muts => {
    for (const m of muts) {
      if (m.type !== 'childList' || !m.addedNodes.length) continue;
      for (const node of m.addedNodes) {
        if (node.nodeType !== 1) continue;
        if (node.matches('[data-e2e="feed-live"]')) markMiniNow(node);
        else if (node.querySelector) {
          const inner = node.querySelector('[data-e2e="feed-live"]');
          if (inner) markMiniNow(inner);
        }
      }
    }
  });


  // 小窗外面那层卡片（白底 + 右上角关闭按钮）。内层 feed-live 透明后，
  // 这层白框仍会留在画面上，所以必须一起处理。
  // 实测这层自己 background 是透明的（白色来自伪元素 / 内层装饰），
  // 所以不能按背景色判断，只能按"比小窗略大、紧包着它"来认。
  function miniBoxOf(el) {
    const er = el.getBoundingClientRect();
    let node = el.parentElement;
    for (let i = 0; i < 3 && node && node !== document.body; i++, node = node.parentElement) {
      const r = node.getBoundingClientRect();
      if (r.width < er.width - 2 || r.width > er.width + 90) continue;
      if (r.height < er.height - 2 || r.height > er.height + 110) continue;
      if (r.width < 80 || r.height < 80) continue;
      return node;
    }
    return null;
  }

  // 优先点卡片自带的关闭按钮：抖音会自己把整张卡片移除，比我们打标记更彻底。
  function closeMiniBox(box) {
    if (!box) return false;
    const br = box.getBoundingClientRect();
    let n = 0;
    const sel = 'button, [role="button"], [class*="close" i], [aria-label*="关闭"], [title*="关闭"]';
    for (const b of box.querySelectorAll(sel)) {
      if (++n > 10) break;
      const r = b.getBoundingClientRect();
      if (r.width < 8 || r.height < 8 || r.width > 60 || r.height > 60) continue;
      // 关闭按钮一般在右上角；不在右上角的不点，避免误触播放 / 跳转
      if (r.left < br.right - 110 || r.top > br.top + 90) continue;
      try { b.click(); return true; } catch (e) { /* 忽略 */ }
    }
    return false;
  }

  function hideLiveMini(main) {
    const now = Date.now();
    if (now - miniScanAt < 500) return 0;
    miniScanAt = now;
    // 先复核已隐藏的：抖音会复用这个容器，一旦放大成全屏直播间必须立刻恢复，
    // 否则直播间会被"透明化"，既不显示也跳不过去。
    miniHidden = miniHidden.filter(el => {
      if (!el.isConnected) return false;
      const r = el.getBoundingClientRect();
      if (r.width > 420 || r.height > 640) {
        el.removeAttribute('data-dyc-mini-hide');
        return false;
      }
      return true;
    });
    let n = 0;
    let scanned = 0;
    let skip = null;
    const list = document.querySelectorAll('[data-e2e="feed-live"]');
    for (const el of list) {
      // 上限从 6 提到 40：抖音会给每张预加载卡片都挂一个 feed-live 占位，
      // 真正的小窗经常排在第 7 个之后，之前直接被截断、永远轮不到。
      if (++n > 40) break;
      if (el.hasAttribute('data-dyc-mini-hide')) {
        // 外层卡片可能在小窗插入的瞬间还没撑开，导致上一轮 box 找不到。
        // 这里每轮补一次，撑开后就能补标上。
        const late = miniBoxOf(el);
        if (late && !late.hasAttribute('data-dyc-mini-hide')) {
          late.setAttribute('data-dyc-mini-hide', '');
          miniHidden.push(late);
          diagAdd('live-mini-hide', {
            why: 'late-box',
            rect: [Math.round(late.getBoundingClientRect().width), Math.round(late.getBoundingClientRect().height)],
            chain: popupChainOf(el)
          });
        }
        continue;
      }
      const r = el.getBoundingClientRect();
      if (r.width < 60 || r.width > 420 || r.height < 60 || r.height > 640) {
        if (!skip) skip = { why: 'size', rect: [Math.round(r.width), Math.round(r.height)] };
        continue;
      }
      if (r.right < 0 || r.left > window.innerWidth || r.bottom < 0 || r.top > window.innerHeight) {
        if (!skip) skip = { why: 'offscreen', rect: [Math.round(r.left), Math.round(r.top)] };
        continue;
      }
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') {
        if (!skip) skip = { why: 'css-hidden', rect: [Math.round(r.width), Math.round(r.height)] };
        continue;
      }
      scanned++;
      if (main && el.contains(main)) {
        if (!skip) skip = { why: 'contains-main', rect: [Math.round(r.width), Math.round(r.height)] };
        continue;
      }
      el.setAttribute('data-dyc-mini-hide', '');
      miniHidden.push(el);
      // 外层的白色卡片一起收掉：只处理内层会留下一圈白底和右上角的 ×
      const box = miniBoxOf(el);
      if (box) {
        closeMiniBox(box);
        box.setAttribute('data-dyc-mini-hide', '');
        miniHidden.push(box);
      }
      diagAdd('live-mini-hide', {
        rect: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)],
        box: box ? [Math.round(box.getBoundingClientRect().left), Math.round(box.getBoundingClientRect().top),
          Math.round(box.getBoundingClientRect().width), Math.round(box.getBoundingClientRect().height)] : null,
        chain: popupChainOf(el),
        html: el.outerHTML.replace(/\s+/g, ' ').slice(0, 500)
      });
    }
    // 每 4 秒留一条现场快照：页面上到底有几个 feed-live、为什么一个都没藏成。
    // 没有这条就只能靠猜（例如全部被 visibility:hidden 挡掉、或根本不在全局选择器里）。
    if (now - miniDiagAt > 4000) {
      miniDiagAt = now;
      diagAdd('mini-scan', { total: list.length, hid: miniHidden.length, skip });
    }
    return scanned;
  }

  function closePopups(video) {
    if (!observing || !D.route.feed || document.hidden) return;
    const now = Date.now();

    const main = (video instanceof HTMLVideoElement) ? video : D.playingVideo();
    scanLivePopups(main);
    hideLiveMini(main);
    if (now - lastClose < 800) return;                   // 关得太密容易误伤别的东西
    let hit = null;

    let n = 0;
    for (const v of document.querySelectorAll('video')) {
      if (++n > 12) break;
      if (v === main) continue;
      hit = closeBtnOfMini(v, main);
      if (hit) break;
    }

    // 少数小窗没有预览画面、只有文案：低频兜底一次（10 秒最多一次）
    if (!hit && now - lastScan > 10000) {
      lastScan = now;
      let k = 0;
      for (const btn of document.querySelectorAll(BTN_SEL)) {
        if (++k > 16) break;
        if (!btnUsable(btn)) continue;
        let box = btn.parentElement;
        for (let i = 0; i < 5 && box && box !== document.body; i++, box = box.parentElement) {
          const br = box.getBoundingClientRect();
          if (br.width < 120 || br.height < 80) continue;
          if (br.width > 780 || br.height > 660) break;
          if (!/直播|LIVE/i.test(D.textOf(box))) continue;
          hit = btn;
          break;
        }
        if (hit) break;
      }
    }

    if (!hit) return;
    // 私信/消息抽屉里的关闭按钮不是"直播小窗"，别去点它
    if (hit.closest('aside')) return;
    // 登录弹层的关闭按钮也不碰（部分版本没有 aria-label，只靠 class 命中）
    if (hit.closest('#login-full-panel, [id^="login-full-panel"]')) return;
    // 别去点正在播放的主播放器自己的按钮；新旧播放器容器都要判
    const mainBox = main ? main.closest('.xgplayer, .douyin-player') : null;
    const hitBox = hit.closest('.xgplayer, .douyin-player');
    if (mainBox && hitBox === mainBox) return;

    tries.set(hit, (tries.get(hit) || 0) + 1);
    lastClose = now;
    try { hit.click(); } catch (e) { /* 忽略 */ }
    D.log('filter: 已关闭头像旁的直播/推广小窗');
  }

  function reset() {
    miniMo.disconnect();
    observing = false;
    lastScan = lastClose = miniScanAt = 0;
    miniHidden.forEach(el => el.removeAttribute('data-dyc-mini-hide'));
    miniHidden = [];
    popupSeen.clear();
  }

  D.feedPopups = {
    closePopups,
    reset,
    start(log) {
      if (!D.route.feed || D.settings?.filter === false) return reset();
      if (observing) return;
      diagAdd = log;
      observing = true;
      miniMo.observe(document.documentElement, { childList: true, subtree: true });
    }
  };
})();

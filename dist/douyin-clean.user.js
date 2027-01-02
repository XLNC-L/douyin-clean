// ==UserScript==
// @name         抖音净播 · Douyin Clean
// @namespace    https://github.com/XLNC-L/douyin-clean
// @version      3.3.1
// @description  为网页版抖音自动选择清晰度、跳过广告和直播。可自定义氛围背景、播放与暂停、视频浮层、进度细线和导航布局。
// @author       XLNC-L
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAFSUlEQVR4nN2aW2wUVRjHf2fO7G633bKtLa0QQCBcTCPFGrzfEhUw+GQQ5cknY4IanggPJpKgIUqID2hIjIlEHwxqjMGooTE+iHJJCDE+KA0Xa6EoKKX0Qrvt7pz5zDk7bRalKtvdpeVLvt2Z3bn8/+e7njMDV4ou2F4KbAUOA71ACEiFNIzueTjCsHQCjFcFXw/sBAYqCFj+QwciTPUTkRj7YQVwsuDEADAVHn0psIKJMIz9djLCeAWJsY22glHPXifQ8i9ksgXWaCvE7gF1QGd0QG4KAJYJdAxbZ4TZYnfy1jQAL3/DaDE7WQRkrqOvSxHuZCLMi6wJngWqoj8VpRClQGvw8hbWSqFLdGnyGCXCbLFzpICVTBM1EeYjlk0fkC6JBezIi6Dr66hqu4Ns9xlyv3RyX/ImfBSHhnsIxN5m0iIR1v6xndKo1u67+rFH5DYRad79rtv/Y/lTIsuelpTni4dyWqp7eqUYjn+Oj5AzWapXrSTZ0sKF7m4knmRj42JCe19l819pYsKjHKI88ATd0MCCr7+kbv0T0NPDtqZWts++HSXiiGjrclOSgAsHhUhIormZ5K6XUW+8hGjYnF7C/sUraUnMwMjkSZTNhRQe2ZOnMD0X0SZkZP1qej98DRpquF+nObxkNWtqZzkSk3Gn8hAIDQqfoX3tdD66mlzXWQKTY13LXPbu2gRxzQzx+Gz+g7Ql6xAEr0hLlM2FrOjaFJePdTC4bhOJo8e5GAQ817qYzQ8sINd3iUSsitebl7l0kv+YYgQwoavGeiDD6IZtcPwUTeKzY/ks3uw57urGXckGGv2EC2o15QhYCUOorSH47Rz9ez5BlKKxeTbvjZzF5EZI6xiNOu4OVUVQKD+BMRK+T3Cm23mKNoaLGAbDnAvg3CSqc2UIWLEgbYNnDCMn7MQK4p7P+SDD74FtLG0YyBQl4PrHkKo7V6C1ZnDv5yz0ElRXpdk3eJ5MaFw9KMYOPpUQE+KlUgzs+Zjc6V+RI0c5o+Js7jrIV/1n3SHFelFlCNjClkgwfPAAQwcPOINckCw7/jw2fojrkaZ6DHh+HOXnx8yS8FUxeaecFrDVNKqoqkDHJQyRMBifUgUlmBuUhoDNLhZMkAenRdxiTlaKySuVJmDnvcbO8CCWTpPzFIO+T8peXMcYVV5R6bEyBCz4MKTm8VU0vLCBkWUttPoxns9keQihZuYiemc9zM1+ksHsSNENW3kIROAbt75C05atDBCwJpvlHeWTcANu48EjFasBpTFlsoJfzElKa8QYUmufZOaWVxke6GEO8LZfRYIcgQnR8YTjYCTEL7JRKxsBO9Oy2aZ+44uoMMuQCM/EEqSUcsFr06Mb8JydF1hRDIfGVdxSi3fNZ1hwoeDVpojNvwUJRlHaYz75ViAPOD9xl44uQjv/9Tw6RgfISlh0y1DyQia5AAkCh9Vl0LF1Dtd5xqCvD9n/A2EyjieK3Ze63HmldiWv2K5SMhky336HTtTiGcP3Qc59e77GVCUJdn6EnD5HoraeL3o7+bS/27XOJVrYukKufUFJKae6uUnmftMut4ajslAC2SNGzKU+ke0fiCxZK0Hrenl/zt1S7fliPSqKjJKqKno2Gi0jWkneew/+vHkMDfaz9McOWs5fxk/X8lOmj59H3OrfePtQalGTum4BiYnEuo2UsRarSS/uWhKe5xayXNtsu86IVCjFt8n/d3HXBvGJAp+6drFgjXEZyRa3MAxdoFotE3gK8J6wBNrL6KLlEokwt0/7R0zcCA/5vOn+mFVP9wfd0/5VgxviZQ+u8se0eN3mL9k9m1fKFsTLAAAAAElFTkSuQmCC
// @homepageURL  https://github.com/XLNC-L/douyin-clean
// @supportURL   https://github.com/XLNC-L/douyin-clean/issues
// @updateURL    https://raw.githubusercontent.com/XLNC-L/douyin-clean/main/dist/douyin-clean.user.js
// @downloadURL  https://raw.githubusercontent.com/XLNC-L/douyin-clean/main/dist/douyin-clean.user.js
// @match        https://www.douyin.com/*
// @match        https://live.douyin.com/*
// @run-at       document-start
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @connect      raw.githubusercontent.com
// ==/UserScript==

/* 抖音净播 · 油猴版 v3.3.1
 * 由 scripts/build-userscript.mjs 从扩展源码生成，请勿手改；
 * 改功能请改 js/ 与 css/ 下的源文件后重新运行构建脚本。
 */
(function initDouyinClean() {
  'use strict';

  // 个别脚本管理器在 html 节点出现前就执行 document-start。
  if (!document.documentElement) {
    const observer = new MutationObserver(() => {
      if (!document.documentElement) return;
      observer.disconnect();
      initDouyinClean();
    });
    observer.observe(document, { childList: true });
    return;
  }

  // ===== 1. chrome.* 兼容层（用油猴 GM_* 实现，内容脚本源码无需改动）=====
  const __VERSION = '3.3.1';
  const __syncPrefix = 'dyc.sync.';
  const __localPrefix = 'dyc.local.';
  const __storageListeners = [];
  const __messageListeners = [];
  const __watched = {};

  function __fullKey(area, key) {
    return (area === 'sync' ? __syncPrefix : __localPrefix) + key;
  }

  function __emitStorage(area, key, oldValue, newValue) {
    if (oldValue === newValue) return;
    const changes = {};
    changes[key] = { oldValue, newValue };
    for (const fn of __storageListeners) {
      try { fn(changes, area); } catch (e) { /* 单个监听异常不影响其它 */ }
    }
  }

  function __watchKey(area, key) {
    const id = area + ':' + key;
    if (__watched[id]) return;
    __watched[id] = true;
    try {
      if (typeof GM_addValueChangeListener !== 'function') return;
      GM_addValueChangeListener(__fullKey(area, key), (name, oldValue, newValue, remote) => {
        // 本页自己写入由 __setKey 直接广播；这里只处理其它标签页的改动
        if (!remote) return;
        __emitStorage(area, key, oldValue, newValue);
      });
    } catch (e) { /* 忽略 */ }
  }

  function __getKey(area, key) {
    __watchKey(area, key);
    try {
      const v = GM_getValue(__fullKey(area, key), undefined);
      return v === undefined ? undefined : v;
    } catch (e) {
      return undefined;
    }
  }

  function __setKey(area, key, value) {
    __watchKey(area, key);
    const old = __getKey(area, key);
    try { GM_setValue(__fullKey(area, key), value); } catch (e) { /* 忽略 */ }
    __emitStorage(area, key, old, value);
  }

  function __makeArea(area) {
    function read(keys) {
      const out = {};
      if (keys == null) return out;
      if (typeof keys === 'string') {
        const v = __getKey(area, keys);
        if (v !== undefined) out[keys] = v;
        return out;
      }
      if (Array.isArray(keys)) {
        for (const k of keys) {
          const v = __getKey(area, k);
          if (v !== undefined) out[k] = v;
        }
        return out;
      }
      for (const k of Object.keys(keys)) {
        const v = __getKey(area, k);
        out[k] = v === undefined ? keys[k] : v;
      }
      return out;
    }
    return {
      get(keys, cb) {
        const p = new Promise(resolve => { setTimeout(() => resolve(read(keys)), 0); });
        if (typeof cb === 'function') { p.then(cb); return; }
        return p;
      },
      set(items, cb) {
        const p = new Promise(resolve => {
          setTimeout(() => {
            for (const k of Object.keys(items || {})) __setKey(area, k, items[k]);
            resolve();
          }, 0);
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      },
      remove(keys, cb) {
        const list = typeof keys === 'string' ? [keys] : (Array.isArray(keys) ? keys : Object.keys(keys || {}));
        const p = new Promise(resolve => {
          setTimeout(() => {
            for (const k of list) __setKey(area, k, undefined);
            resolve();
          }, 0);
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      }
    };
  }

  const chrome = {
    storage: {
      sync: __makeArea('sync'),
      local: __makeArea('local'),
      onChanged: { addListener(fn) { if (typeof fn === 'function') __storageListeners.push(fn); } }
    },
    runtime: {
      lastError: undefined,
      getManifest() { return { version: __VERSION }; },
      onMessage: { addListener(fn) { if (typeof fn === 'function') __messageListeners.push(fn); } }
    },
    tabs: {
      query() { return Promise.resolve([{ id: 1, url: location.href }]); },
      sendMessage(id, msg) {
        return new Promise(resolve => {
          let done = false;
          const sendResponse = r => { if (!done) { done = true; resolve(r); } };
          for (const fn of __messageListeners) {
            try { fn(msg, {}, sendResponse); } catch (e) { /* 忽略 */ }
          }
          if (!done) resolve(undefined);
        });
      },
      create(opts) {
        try { window.open(opts && opts.url, '_blank', 'noopener'); } catch (e) { /* 忽略 */ }
      }
    }
  };

  // ===== 2. 内容样式（与扩展版 css/content.css 同一份）=====
  try {
    if (typeof GM_addStyle === 'function') GM_addStyle("/* 抖音净播 v3.3.1\n * 全部视觉改动都在这一份静态 CSS 里完成：进入页面后运行时零成本。\n * 除左侧导航（dyc-nav-hidden / data-dyc-nav-hide）与顶栏精简（data-dyc-hide）外，\n * 其余规则都以 html.dyc-player 为前提：只要有播放器就生效（信息流、视频详情、影院、\n * 短剧、合集），不再限定\"只有刷视频页面\"。dyc-feed 保留为\"可切条\"的语义标记。\n * html.dyc-ui-on 由 JS 按鼠标状态切换：进入视频画面或在画面上移动即显示，\n * 停止移动 2 秒 / 移出画面 2 秒后移除，浮层随即淡出。\n */\n\n/* ========== 1. 左侧导航 ========== */\n/* 只动抖音自己的左侧导航容器，不能写 aside —— 私信抽屉等右侧面板也是 aside，\n * 整类隐藏会把它们一起藏掉，表现为\"点消息没反应\"。\n * 1.6.1 起支持三种模式：整条隐藏（dyc-nav-hidden）/ 逐项保留（data-dyc-nav-hide）/ 保持原样。 */\nhtml.dyc-nav-hidden #douyin-navigation {\n  display: none !important;\n}\n\n/* 抽屉模式：侧栏整条收起到左侧之外，只在左边缘留一条 12px 热区；\n   鼠标移到热区或侧栏上时滑出，移开自动缩回。\n   覆盖式：用 fixed 脱离文档流，主内容宽度不变 —— 侧栏滑出时视频不会跟着缩窄/重排，\n   只盖在画面上层。位置和宽度由 nav.js 写入 CSS 变量（--dyc-nav-top / -w / -bg）。 */\nhtml.dyc-nav-drawer #douyin-navigation {\n  position: fixed !important;\n  left: 0 !important;\n  top: var(--dyc-nav-top, 60px) !important;\n  bottom: auto !important;\n  /* 抖音给侧栏写了 height:100vh，fixed 后从 top 算起就会超出视口 60px，\n     底部（下载卡片 / 备案）看不见、也滚不到。这里改成\"视口高 - top\"，\n     内部内容超出时由 overflow 滚动补齐。 */\n  height: calc(100vh - var(--dyc-nav-top, 60px)) !important;\n  box-sizing: border-box !important;\n  width: var(--dyc-nav-w, 180px) !important;\n  min-width: 0 !important;\n  max-width: none !important;\n  /* 只压住页面内容（实测播放器 z-index 为 11），不能用 2147482800 ——\n     那样会把抖音自己的设置面板 / 弹窗一起盖住，表现为\"抽屉打开后设置项点不到\"。 */\n  z-index: 100 !important;\n  overflow-x: hidden !important;\n  overflow-y: auto !important;\n  /* 底部按钮（设置 / 反馈 …）原来紧贴视口下沿，只剩 6px，\n     窗口未最大化或任务栏自动隐藏时会被压住点不到。这里留出呼吸空间。 */\n  padding-bottom: 14px !important;\n  background: var(--dyc-nav-bg, #161823);\n  box-shadow: 2px 0 16px rgba(0, 0, 0, .45);\n  transform: translateX(-100%);\n  opacity: 0;\n  visibility: hidden;\n  transition: transform .24s cubic-bezier(.4, 0, .2, 1), opacity .22s ease, visibility .24s;\n}\nhtml.dyc-nav-drawer #douyin-navigation:hover,\nhtml.dyc-nav-drawer:has(.dyc-nav-zone:hover) #douyin-navigation {\n  transform: translateX(0);\n  opacity: 1;\n  visibility: visible;\n}\nhtml.dyc-nav-drawer .dyc-nav-zone {\n  position: fixed;\n  left: 0;\n  top: 0;\n  bottom: 0;\n  width: 12px;\n  z-index: 99;\n  background: transparent;\n}\n\n/* 备案与工具栏共用固定底板，让左侧氛围画布直接透出。 */\n#douyin-navigation[data-dyc-ambient=\"side\"] :has(> [data-e2e=\"nav-compliance-summary\"]) {\n  background: transparent !important;\n}\n\n/* 逐项保留：JS 只给\"要隐藏的入口行\"打标记，保留项（例如「我的」）不受影响 */\n#douyin-navigation [data-dyc-nav-hide] {\n  display: none !important;\n}\n\n/* 「AI 抖音」入口无条件隐藏：不参与逐项保留，三种导航模式下都不显示。\n * 用独立属性，避免 clearMarks() 清理逐项标记时把它一起摘掉。 */\n#douyin-navigation [data-dyc-nav-force] {\n  display: none !important;\n}\n\n/* ========== 2. 视频浮层：左下文案 + 右侧互动栏 ========== */\n/* 过渡只加在需要淡入淡出的元素上 */\nhtml.dyc-player .video-info-detail,\nhtml.dyc-player [data-e2e=\"video-player-digg\"],\nhtml.dyc-player [data-e2e=\"feed-comment-icon\"],\nhtml.dyc-player [data-e2e=\"video-player-collect\"],\nhtml.dyc-player [data-e2e=\"video-player-share\"],\nhtml.dyc-player .xgplayer-controls,\nhtml.dyc-player .douyin-player-controls,\nhtml.dyc-player .slider-video [data-e2e*=\"avatar\"],\nhtml.dyc-player .slider-video [data-e2e*=\"follow\"],\nhtml.dyc-player .slider-video > *,\nhtml.dyc-player [data-dyc-ui],\nhtml.dyc-player [data-e2e=\"video-play-more\"],\nhtml.dyc-player :has(+ [data-e2e=\"video-play-more\"]) {\n  transition: opacity 0.18s ease !important;\n}\n\n/* 「某某 推荐」这类卡片要求跟信息同步，不要额外的淡入淡出/动画，避免慢半拍 */\nhtml.dyc-player [data-dyc-instant],\nhtml.dyc-player [data-dyc-instant] * {\n  transition: none !important;\n  animation: none !important;\n}\n\n/* 需要自动隐藏的浮层，下面几组规则互相兜底：\n *   ① 播放卡片里\"不含 video 的直接子层\"（浮层一般挂在卡片这一层；含 video 的是播放器，绝不能动）；\n *   ② 左下文案 .video-info-detail；\n *   ③ 右侧互动按钮本身（按 data-e2e 定位，类名被哈希化也不受影响）；\n *   ④ 作者头像 / 关注按钮（评论输入框里的头像排除在外）；\n *   ⑤ 底部播放控制条（含最右侧的省略号）——抖音自己要等 5~8 秒才收，这里统一到 2 秒；\n *   ⑥ JS 精确标记过的 [data-dyc-ui]；\n *   ⑦ 互动栏末尾的「更多」省略号，以及紧跟它前面的「听抖音」按钮。\n *      这两个挂在互动栏最底部，类名全是哈希；点赞等按钮有静态规则兜底，\n *      它们没有，所以这里按 data-e2e 和相邻关系直接命中，不依赖 JS 标记。\n * 评论区是用户手动开关的，用 [data-e2e=\"comment-list\"] 从①里排除掉。 */\nhtml.dyc-player:not(.dyc-ui-on) .slider-video > *:not(:has(video)):not(.dyc-ambient-layer, [data-dyc-side-pane], #videoSideBar, #chapterVideoSideCard, #videoSideCard, #relatedVideoCard, #chapterVideoCard, [class*=\"LookModalFrame\"]):not(:has([data-dyc-side-pane], #videoSideBar, #chapterVideoSideCard, #videoSideCard, [class*=\"LookModalFrame\"], [data-e2e=\"comment-list\"], [data-e2e*=\"comment-panel\"], [class*=\"comment-list\"], [class*=\"comment-panel\"])):not([class*=\"basePlayerContainer\"]):not([class*=\"playerContainer\"]):not([class*=\"xgplayer\"]),\nhtml.dyc-player:not(.dyc-ui-on) .video-info-detail,\nhtml.dyc-player:not(.dyc-ui-on) [data-e2e=\"video-player-digg\"],\nhtml.dyc-player:not(.dyc-ui-on) [data-e2e=\"feed-comment-icon\"],\nhtml.dyc-player:not(.dyc-ui-on) [data-e2e=\"video-player-collect\"],\nhtml.dyc-player:not(.dyc-ui-on) [data-e2e=\"video-player-share\"],\nhtml.dyc-player:not(.dyc-ui-on) .slider-video :not([data-e2e*=\"comment\"]) [data-e2e*=\"avatar\"],\nhtml.dyc-player:not(.dyc-ui-on) .slider-video :not([data-e2e*=\"comment\"]) [data-e2e*=\"follow\"],\nhtml.dyc-player:not(.dyc-ui-on) .xgplayer-controls,\nhtml.dyc-player:not(.dyc-ui-on) .douyin-player-controls,\nhtml.dyc-player:not(.dyc-ui-on) [data-e2e=\"video-play-more\"],\nhtml.dyc-player:not(.dyc-ui-on) :has(+ [data-e2e=\"video-play-more\"]),\nhtml.dyc-player:not(.dyc-ui-on) [data-dyc-ui] {\n  opacity: 0 !important;\n  pointer-events: none !important;\n}\n\n/* 播放器自带的「共 N 人推荐」条（.xgplayer-recommend-tag）：\n * 容器类名是稳定的，内部文案会随指针悬停切成「点击推荐」之类，按容器整条收起最稳。\n * 它与上面的 JS 标记互为兜底：标记没赶上（换片较晚渲染）时，这条 CSS 仍然生效。 */\nhtml.dyc-player:not(.dyc-ui-on) [class*=\"recommend-tag\"] {\n  opacity: 0 !important;\n  pointer-events: none !important;\n}\n\n/* 分享 / 更多 面板弹出时，它所在的互动栏容器必须恢复可见可点。\n * 抖音把分享面板挂在 50px 宽的互动栏容器里，浮层收起时整条 opacity:0 +\n * pointer-events:none，面板会跟着一起隐藏，底部「复制链接 / 保存本地」命中测试\n * 落到外层 xgplayer-video-info-wrap 上（真机复现：按钮 rect 正确但点不到）。\n * opacity 是组效果，所以由 main.js 精确定位\"被隐藏的那一层\"并打这个属性。 */\nhtml.dyc-player:not(.dyc-ui-on) [data-dyc-panel-keep],\nhtml.dyc-player [data-dyc-panel-keep] {\n  opacity: 1 !important;\n  pointer-events: auto !important;\n}\n\n/* 分享面板打开期间让开底部控制条。\n * 真机截图（2026-12）：隐藏「更多」后分享面板会落到控制条所在的一行，\n * 面板底部的「复制链接 / 下载」被控制条盖住、点不到；把控制条临时收起最稳，\n * 面板关闭（main.js 的 syncSharePanel 收回）后控制条自动回来。\n * 真机（2026-12）又发现：只给 .douyin-player-controls 设 pointer-events:none 不够 ——\n * 里面的 .douyin-player-controls-left / -right 自己写了 pointer-events:auto，\n * 透明的控制条仍然能命中：鼠标移到「复制链接」上实际 hover 到的是控制条上的设置项\n * （elementFromPoint 命中 douyin-player-setting-title），面板会被抖音直接关掉。\n * 所以连所有后代一起禁用命中。 */\nhtml.dyc-panel-open .xgplayer-controls,\nhtml.dyc-panel-open .douyin-player-controls,\nhtml.dyc-panel-open .xgplayer-controls *,\nhtml.dyc-panel-open .douyin-player-controls * {\n  opacity: 0 !important;\n  pointer-events: none !important;\n}\n\n/* ========== 3. 顶栏多余图标 ========== */\n[data-dyc-hide] {\n  display: none !important;\n}\n\n/* 左下角「游戏 XX · 评分高达 9.1」推广卡：独立开关（hideGame），\n * 不参与浮层显隐 —— 即使关掉「浮层自动隐藏」，这张卡也照常隐藏。 */\n[data-dyc-game] {\n  display: none !important;\n}\n\n/* 头像旁 / 右侧的直播预览小窗（实测 166×296）：只闪几秒又出现，直接隐藏。\n * 只由 JS 打到小尺寸 [data-e2e=\"feed-live\"] 容器上，全屏直播不走这里。\n * 用 opacity 而不是 display:none —— 抖音会复用这个容器放大成全屏直播间，\n * 保留布局才能继续量到尺寸，一旦变大立刻恢复显示。 */\n[data-dyc-mini-hide] {\n  opacity: 0 !important;\n  pointer-events: none !important;\n}\n\n/* ========== 4. 清晰度弹层：脚本切换档位时临时展开 ========== */\n/* 抖音的档位列表只在真实鼠标悬停时才显示，合成事件打不开。\n * 因此脚本先给组件加 .dyc-open：整条链强制 display/visibility/pointer-events，\n * 保证每个档位都有真实的屏幕坐标（否则 getBoundingClientRect 全为 0，点不到），\n * 同时把透明度压到 0.01（肉眼不可见），点完立即移除。\n * 新版组件类名是 douyin-player-playclarity-setting，旧版是 xgplayer-playclarity-setting，\n * 两者都以 playclarity-setting 结尾，用属性选择器一并覆盖。 */\nhtml.dyc-player [class*=\"playclarity-setting\"].dyc-open,\nhtml.dyc-player [class*=\"playclarity-setting\"].dyc-open .gear,\nhtml.dyc-player [class*=\"playclarity-setting\"].dyc-open .virtual {\n  display: block !important;\n  visibility: visible !important;\n  pointer-events: auto !important;\n  opacity: 0.01 !important;\n  height: auto !important;\n  max-height: none !important;\n  overflow: visible !important;\n  z-index: 2147483000 !important;\n}\n\nhtml.dyc-player [class*=\"playclarity-setting\"].dyc-open * {\n  visibility: visible !important;\n  pointer-events: auto !important;\n}\n\n/* ========== 5. 视频底部进度细线 ========== */\n/* 线条挂在播放器根节点（.xgplayer / .douyin-player）里贴底，随播放器缩放、开评论、全屏自动对齐。\n * 默认不显示，只有 html.dyc-progress-on 时才出现；直播 / 时长未知时由 JS 打 data-dyc-unknown 隐藏。\n * 填充部分由 progress.js 按播放位置更新缩放动画（合成层，不触发重排）。 */\nhtml.dyc-player.dyc-progress-on .dyc-progress {\n  display: block;\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 3px;\n  z-index: 2147482000;\n  pointer-events: none;\n  background: rgba(255, 255, 255, .16);\n  box-shadow: 0 0 6px rgba(0, 0, 0, .22);\n}\n\nhtml.dyc-player.dyc-progress-on .dyc-progress-fill {\n  position: absolute;\n  inset: 0;\n  transform-origin: 0 50%;\n  will-change: transform;\n  transform: scaleX(0);\n  background: var(--dyc-progress-color, #fe2c55);\n}\n\n/* 进度条与视频信息\"相对\"显隐：\n *   信息显示时（原生控制条自带进度）-> 隐藏自绘线条，避免重复；\n *   信息收起后（原生控制条也收起）-> 显示自绘线条，保证画面上始终有进度指示。 */\nhtml.dyc-player .dyc-progress {\n  transition: opacity .18s ease;\n}\n\nhtml.dyc-player.dyc-ui-on .dyc-progress {\n  opacity: 0 !important;\n}\n\n/* 「控制条」开关打开后，原生控制条（含它自带的进度）被整条隐藏，\n * 此时自绘进度线不再有重复问题：无论浮层开没开（dyc-ui-on 是否常驻），\n * 都要常显在画面底部，否则关掉浮层后底部就完全没有进度指示了。 */\nhtml.dyc-player.dyc-progress-on.dyc-h-controls .dyc-progress {\n  opacity: 1 !important;\n}\n\n/* 直播 / MSE 流拿不到 duration：整条隐藏，而不是一直停在 0 */\nhtml.dyc-player.dyc-progress-on .dyc-progress[data-dyc-unknown] {\n  display: none;\n}\n\n/* ========== 6. 直播 / 广告 ========== */\n/* 不在这里做视觉处理：命中后由 JS 直接切下一条。\n * 删除卡片节点会破坏抖音的滚动吸附与虚拟列表，那才是刷视频卡顿的根源。 */\n\n/* ========== 7. 直播间精简 ========== */\n/* 只隐藏 js/live.js 打上标记的区域（礼物栏 / 榜单入口 / 观众榜），\n * 保留画面、主播信息条、聊天区与播放器控制。用 display:none 让布局真正塌陷。 */\nhtml.dyc-live [data-dyc-live-hide] {\n  display: none !important;\n}\n\n/* ========== 8. 推荐视频页 · 页面元素开关 ========== */\n/* 全部由 popup 的「页面元素」控制：html 上挂 dyc-h-<key> 时才隐藏。\n * 只做视觉隐藏（display:none），不删除节点、不拦截事件，\n * 因此播放、切条、评论、点赞等实际功能不受影响；关掉开关立即恢复。 */\n\n/* 顶栏整条：实测主顶栏是页面里唯一的 header */\nhtml.dyc-h-topbar header {\n  display: none !important;\n}\n\n/* 隐藏顶栏只隐藏 header，不再上移 / 撑高播放器。\n * 之前用 top:-56 + height:100vh 想把顶栏占掉的 56px 视觉上补回来，\n * 但播放卡片（video_xxx sliderVideo）自带 overflow:hidden，且整条路由从 y=56 开始，\n * 上移的 56px 与拉高的 67px 都被裁掉 —— 视频按容器重新 contain/放大，\n * 表现为\"画面变大、上下内容显示不全\"。保持原生位置与高度最稳：画面完整，\n * 顶栏位置留一条背景色，不再出现裁切。 */\n/* 横向铺满只跟随「整条隐藏 / 抽屉」：这两种模式把左侧导航整个拿掉了，\n * 抖音不会自己重算，必须接管宽度；同时松手后箭头仍独立于互动栏。\n * 右侧固定留出 68px（--dyc-arrow-gap）给抖音原生的上下切换箭头：\n * 拉到满 100vw 会把互动栏推到视口最右缘，和箭头完全重叠（实测两者都在\n * 1996~2032）。留出这 68px 后，画面仍比原生宽 160px，箭头保持原生的画面外位置。 */\n/* 只对推荐流（html.dyc-feed）铺满。搜索页 / 详情页的播放器是抖音自己居中的\n * 单张卡片（实测 2048 视口下 x=246、宽 1980），强行改成 100vw 会让右缘超出视口\n * 178px，互动栏整个跑到屏幕外；开评论时 dyc-cm 撤销铺满、关评论后恢复，\n * 看起来就是\"关掉评论区画面右移\"。 */\nhtml.dyc-feed.dyc-nav-hidden:not(.dyc-cm) .slider-video,\nhtml.dyc-feed.dyc-nav-drawer:not(.dyc-cm) .slider-video {\n  width: calc(100vw - var(--dyc-arrow-gap, 68px)) !important;\n  max-width: none !important;\n}\n/* 抖音的 swiper 用的是\"每屏宽 = 视口 - 导航宽\"的固定计算，\n * 隐藏导航后它不会重算，画面就停在 x=160。这里把实测偏移量写成变量，\n * 让播放器左移同样的距离，效果等同于刷新后的布局。 */\nhtml.dyc-feed.dyc-nav-hidden:not(.dyc-cm) .slider-video,\nhtml.dyc-feed.dyc-nav-drawer:not(.dyc-cm) .slider-video {\n  left: calc(-1 * var(--dyc-sx, 0px)) !important;\n}\n/* 自定义保留 / 保持原样：保持抖音原生宽度（「视口 - 导航 - 68」），\n * 不再向右补满。补满会把右侧互动栏推到视口最右缘，正好压住抖音原生的\n * 上下切换箭头（实测补满后互动栏 1982~2032、箭头 1996~2032）。\n * 原生宽度下互动栏在 1914~1964，箭头独立显示在画面外，与官方一致。 */\n/* 评论面板打开时（html.dyc-cm）临时取消铺满：铺满状态下抖音会按 100vw 的播放器\n * 右缘定位面板，面板整个落到视口外（表现为\"打不开评论\"）。取消铺满后回到原生\n * 1980 宽，抖音自己会把视频缩到面板左侧（实测 1414 + 面板 566），不干预最稳。 */\n\n\n/* 评论区打开时，播放器必须整体缩到面板左侧，否则画面被面板压住。\n * <video> 常被抖音写成 100vw 的内联宽度，只夹容器不够，这里一并夹住；\n * 互动栏是 absolute right:0 挂在 basePlayerContainer 上，\n * base 缩窄后它会自动跟到视频右缘。 */\nhtml.dyc-cm [class*=\"basePlayerContainer\"] {\n  width: 100% !important;\n  max-width: 100% !important;\n  left: auto !important;\n}\nhtml.dyc-cm video {\n  max-width: 100% !important;\n}\n\n/* 私信 / 消息抽屉打开（html.dyc-im）：抖音只把约 356px 的 <aside> 浮在视频上，\n * 视频照旧按全宽渲染，右缘被压住两百多像素 —— 和评论区完全不同（评论面板是\n * 抖音自己布局的一部分，它会自己把视频缩窄）。这里照评论区的做法自己让位：\n * 卡片 / 播放器 / swiper slide 一起缩到「视口 - 箭头留白 - 面板宽」，视频左对齐。\n * 面板宽度由 main.js 实测后写进 --dyc-im-w，面板收起（宽度变 0）时整组失效。 */\n/* 注意优先级：上面的铺满规则（html.dyc-feed.dyc-nav-*:not(.dyc-cm)）同样是 4 个\n * class + 1 个 !important，所以这里再带上 .dyc-player 提到 5 个，才能稳赢它。 */\nhtml.dyc-feed.dyc-player.dyc-im:not(.dyc-cm) .slider-video,\nhtml.dyc-feed.dyc-player.dyc-im:not(.dyc-cm) .xgplayer,\nhtml.dyc-feed.dyc-player.dyc-im:not(.dyc-cm) .xg-video-container,\nhtml.dyc-feed.dyc-player.dyc-im:not(.dyc-cm) [class*=\"dySwiperSlide\"] {\n  width: calc(100vw - var(--dyc-arrow-gap, 68px) - var(--dyc-im-w, 0px)) !important;\n  max-width: none !important;\n}\n\n/* 卡片缩窄后播放器内部不会自己重算：basePlayerContainer 与 <video> 常被写成 100vw\n * 的内联宽度，不一起夹住就会「卡片窄了、画面没窄」，右侧被 overflow 裁掉，\n * 互动栏（absolute right:0 挂在 base 上）还会跑到卡片外面。 */\nhtml.dyc-feed.dyc-player.dyc-im:not(.dyc-cm) [class*=\"basePlayerContainer\"] {\n  width: 100% !important;\n  max-width: 100% !important;\n  left: auto !important;\n}\n\nhtml.dyc-feed.dyc-player.dyc-im:not(.dyc-cm) video {\n  width: 100% !important;\n  max-width: 100% !important;\n}\n\n/* 窄窗口（真机 620~700 实测）：抖音给播放器卡片 428px 的最小宽度，评论面板固定 300px，\n * 两者相加 728px，视口小于这个数时面板右缘被裁，右上角的关闭 × 与顶部按钮看不见。\n * 这里只夹上限（不用 width 强制），抖音已经把卡片缩小的时候不覆盖它；\n * 面板本身由 main.js 的 fitCmPanel() 平移到视口内。 */\n@media (max-width: 779px) {\n  html.dyc-cm:not(.dyc-feed) .slider-video {\n    max-width: calc(100vw - 300px) !important;\n  }\n}\nhtml.dyc-feed.dyc-nav-hidden:not(.dyc-cm) .xgplayer,\nhtml.dyc-feed.dyc-nav-hidden:not(.dyc-cm) .xg-video-container,\nhtml.dyc-feed.dyc-nav-drawer:not(.dyc-cm) .xgplayer,\nhtml.dyc-feed.dyc-nav-drawer:not(.dyc-cm) .xg-video-container {\n  width: calc(100vw - var(--dyc-arrow-gap, 68px)) !important;\n  max-width: none !important;\n}\nhtml.dyc-feed.dyc-nav-hidden:not(.dyc-cm) [class*=\"dySwiperSlide\"],\nhtml.dyc-feed.dyc-nav-drawer:not(.dyc-cm) [class*=\"dySwiperSlide\"] {\n  width: calc(100vw - var(--dyc-arrow-gap, 68px)) !important;\n  max-width: none !important;\n  overflow: visible !important;\n}\n/* 播放器默认带圆角，铺满后四角会露出页面底色（浅色主题下是白角） */\nhtml.dyc-feed.dyc-nav-hidden .slider-video,\nhtml.dyc-feed.dyc-nav-hidden .xgplayer,\nhtml.dyc-feed.dyc-nav-hidden .xg-video-container,\nhtml.dyc-feed.dyc-nav-hidden [class*=\"dySwiperSlide\"],\nhtml.dyc-feed.dyc-nav-drawer .slider-video,\nhtml.dyc-feed.dyc-nav-drawer .xgplayer,\nhtml.dyc-feed.dyc-nav-drawer .xg-video-container,\nhtml.dyc-feed.dyc-nav-drawer [class*=\"dySwiperSlide\"] {\n  border-radius: 0 !important;\n}\n\n/* 上下切换箭头不做任何位置接管：保持抖音原生位置、原生显隐与结构，\n * 面板里只提供「切换箭头」隐藏开关（见下方 dyc-h-arrows 规则）。 */\n\n/* 顶栏搜索框：隐藏但保留占位（opacity 而不是 display:none）。\n * 用 display:none 会让顶栏塌成一条细线，压缩整个头部的间距；\n * 保留盒子高度、只把内容透明化并禁用点击，视觉上等于消失。\n * 勾「顶栏」时整条 header 消失，这个开关同时变灰（popup 里联动）。 */\nhtml.dyc-h-search [data-e2e=\"searchbar-input\"],\nhtml.dyc-h-search [data-e2e=\"searchbar-button\"],\nhtml.dyc-h-search [data-dyc-wrap=\"search\"] {\n  opacity: 0 !important;\n  pointer-events: none !important;\n}\n\n/* 左下作者：头像 / 昵称 / 时间 / 关注 */\nhtml.dyc-h-author .account {\n  display: none !important;\n}\n\n/* 左下标题与话题，以及「作者声明」那一行 */\nhtml.dyc-h-desc [data-e2e=\"video-desc\"],\nhtml.dyc-h-desc .d4U78Bp2 {\n  display: none !important;\n}\n\n/* 左下商品 / 购物卡（不同版本类名不同，按 data-e2e 与常见类名兜底） */\nhtml.dyc-h-product [data-e2e*=\"product\" i],\nhtml.dyc-h-product [data-e2e*=\"shop\" i],\nhtml.dyc-h-product [data-e2e*=\"goods\" i],\nhtml.dyc-h-product [class*=\"product-card\" i],\nhtml.dyc-h-product [class*=\"shop-card\" i] {\n  display: none !important;\n}\n\n/* 右侧互动栏逐项开关。实测每条按钮外面还包了一层不带 class 的 div，\n * 那才是 flex column 的真实子项；只隐藏里面的 data-e2e 元素，外层仍占位，\n * 下面的项就不会上移。所以这里用 :has(> …) 精确命中\"直接父级\"，\n * 隐藏后 flex 会自动把其余项排上来，中间不留空。 */\n/* 互动栏单项隐藏：全部由 JS 打 [data-dyc-rail-hide] 标记。\n * 不能再按「含某个按钮的 div」上溯 —— 收藏、更多、听抖音在部分版本里\n * 直接挂在整条互动栏下面，上溯会把右边全部藏掉。 */\n[data-dyc-rail-hide] {\n  display: none !important;\n}\n\n/* 兜底：万一某版结构没有外层包装，直接隐藏元素本身。\n * 「更多」和「听抖音」就挂在互动栏同一层，所以只能隐藏自身，\n * 用 :has 上溯会命中整条互动栏，把右边全部藏掉。 */\nhtml.dyc-h-digg [data-e2e=\"video-player-digg\"],\nhtml.dyc-h-comment [data-e2e=\"feed-comment-icon\"],\nhtml.dyc-h-collect [data-e2e=\"video-player-collect\"],\nhtml.dyc-h-share [data-e2e=\"video-player-share\"],\nhtml.dyc-h-more [data-e2e=\"video-play-more\"],\nhtml.dyc-h-music [data-dyc-wrap=\"music\"],\nhtml.dyc-h-avatar .slider-video :not([data-e2e*=\"comment\"]) [data-e2e*=\"avatar\"],\nhtml.dyc-h-avatar .slider-video :not([data-e2e*=\"comment\"]) [data-e2e*=\"follow\"] {\n  display: none !important;\n}\n\n/* 头像上方的 AI 入口。真实结构（Firefox DevTools 实测，2026-12）：\n * .slider-video > … > div.G3RBOn14.ai-douyin-entry[aria-describedby][data-popupid] > svg.qwWZ7wks，\n * 入口自身就是互动栏的弹性项目，只折叠它（及旧结构里只包着它的弹层容器），保留互动栏。 */\nhtml.dyc-h-aiEntry .slider-video .ai-douyin-entry,\nhtml.dyc-h-aiEntry .slider-video [data-popupid]:has(> .ai-douyin-entry:only-child) {\n  display: none !important;\n}\n\n/* 「共 N 人推荐」 */\nhtml.dyc-h-recommend [class*=\"recommend-tag\"] {\n  display: none !important;\n}\n\n/* 底部播放控制条（含倍速 / 清屏 / 清晰度 / 音量 / 全屏） */\nhtml.dyc-h-controls .xgplayer-controls,\nhtml.dyc-h-controls .douyin-player-controls,\nhtml.dyc-h-controls .xg-inner-controls {\n  display: none !important;\n}\n\n/* 播放器原生进度条 */\nhtml.dyc-h-progress .xgplayer-progress,\nhtml.dyc-h-progress [class*=\"xgplayer-progress\"],\nhtml.dyc-h-progress [class*=\"mini-progress\"] {\n  display: none !important;\n}\n\n/* 好友视频的关闭键和搜索框挂在弹层的兄弟节点。只淡化各自的固定定位层，保留原有层级。 */\nhtml.dyc-player [data-dyc-friend-head] > div:first-child,\nhtml.dyc-player [data-dyc-friend-head] div:has(> div > input[data-e2e=\"searchbar-input\"]) {\n  transition: opacity .18s ease !important;\n}\nhtml.dyc-player:not(.dyc-ui-on) [data-dyc-friend-head]:not(:focus-within) > div:first-child,\nhtml.dyc-player:not(.dyc-ui-on) [data-dyc-friend-head]:not(:focus-within) div:has(> div > input[data-e2e=\"searchbar-input\"]) {\n  opacity: 0 !important;\n}\nhtml.dyc-player:not(.dyc-ui-on) [data-dyc-friend-head]:not(:focus-within) * {\n  pointer-events: none !important;\n}\n\n/* 好友视频弹层的翻页控件位于播放器内，随浮层收起，避免透明按钮拦截点击。 */\nhtml.dyc-player [data-e2e=\"modal-video-container\"][data-dyc-friend-modal] .xgplayer-playswitch {\n  transition: opacity 0.18s ease !important;\n}\nhtml.dyc-player:not(.dyc-ui-on) [data-e2e=\"modal-video-container\"][data-dyc-friend-modal] .xgplayer-playswitch {\n  opacity: 0 !important;\n}\nhtml.dyc-player:not(.dyc-ui-on) [data-e2e=\"modal-video-container\"][data-dyc-friend-modal] .xgplayer-playswitch,\nhtml.dyc-player:not(.dyc-ui-on) [data-e2e=\"modal-video-container\"][data-dyc-friend-modal] .xgplayer-playswitch * {\n  pointer-events: none !important;\n}\nhtml.dyc-h-arrows [data-e2e=\"modal-video-container\"][data-dyc-friend-modal] .xgplayer-playswitch {\n  display: none !important;\n}\n\n/* 左右切换箭头：外层那个带边框 / 圆角的空框由 JS 打标记一起隐藏，\n * 只藏箭头本身会留下一个方框（实测 x≈1996 处 36×40 的箭头包在更大的圆角容器里）。 */\nhtml.dyc-h-arrows [data-e2e^=\"video-switch-\"],\nhtml.dyc-h-arrows [data-dyc-wrap=\"arrows\"] {\n  display: none !important;\n}\n\n/* 评论入口：隐藏右侧评论按钮（入口）。已打开的评论面板与底部输入框不动 ——\n * 评论功能本身不受影响，仍可正常查看与发表评论。 */\nhtml.dyc-h-comment [data-e2e=\"feed-comment-icon\"] {\n  display: none !important;\n}\n\n/* 关闭控制条后，把文案/作者与右侧互动栏一起下沉 48px（原控制条高度），\n * 填上腾出来的底部空间。不改播放器高度 —— 之前用 height:100% 补齐会把\n * 卡片一路撑到 927（视口 938，卡片从 56 起 → 底边 983 已超出视口 45px），\n * 文案与最后一行话题会被挤出屏幕。 */\nhtml.dyc-h-controls .player-position-box-bottom {\n  top: auto !important;\n  bottom: 0 !important;\n}\n\n/* 隐藏标题 / 作者 / 控制条（或浮层自动收起）后，把控制条占用的底部 48px 让给画面：\n * 抖音的 .xg-video-container 默认 bottom:48px（实测详情页/信息流播放器都一样），\n * 控制条隐藏后这一截会变成一条空白。这里把容器拉到播放器底部。\n * 画面比容器更宽（上下有黑边）时，JS 会给 html 加 dyc-vcover，用 cover 裁两侧填满；\n * 竖屏 / 4:3 这类比容器更高的视频继续 contain，只放大到占满高度，不裁切主体。 */\nhtml.dyc-player:not(.dyc-live-video):is(.dyc-h-author, .dyc-h-desc, .dyc-h-product, .dyc-h-ai, .dyc-h-aiRecog, .dyc-h-controls) .xg-video-container,\nhtml.dyc-player:not(.dyc-live-video):not(.dyc-ui-on) .xg-video-container {\n  bottom: 0 !important;\n}\n\nhtml.dyc-player:not(.dyc-live-video).dyc-vcover:is(.dyc-h-author, .dyc-h-desc, .dyc-h-product, .dyc-h-ai, .dyc-h-aiRecog, .dyc-h-controls) .xg-video-container video,\nhtml.dyc-player:not(.dyc-live-video).dyc-vcover:not(.dyc-ui-on) .xg-video-container video {\n  object-fit: cover !important;\n}\n\n/* 兜底：新版 .douyin-player / 其他播放器变体的视频容器类名可能不是 .xg-video-container。\n * 直接把\"播放器根节点下、包含 video 的直接子层\"拉到底（同样只在隐藏 / 浮层收起时）。 */\nhtml.dyc-player:not(.dyc-live-video):is(.dyc-h-author, .dyc-h-desc, .dyc-h-product, .dyc-h-ai, .dyc-h-aiRecog, .dyc-h-controls) :is(.xgplayer, .douyin-player, [class*=\"basePlayerContainer\"]) > :has(video),\nhtml.dyc-player:not(.dyc-live-video):not(.dyc-ui-on) :is(.xgplayer, .douyin-player, [class*=\"basePlayerContainer\"]) > :has(video) {\n  bottom: 0 !important;\n}\n\nhtml.dyc-player:not(.dyc-live-video).dyc-vcover:is(.dyc-h-author, .dyc-h-desc, .dyc-h-product, .dyc-h-ai, .dyc-h-aiRecog, .dyc-h-controls) :is(.xgplayer, .douyin-player, [class*=\"basePlayerContainer\"]) > :has(video) video,\nhtml.dyc-player:not(.dyc-live-video).dyc-vcover:not(.dyc-ui-on) :is(.xgplayer, .douyin-player, [class*=\"basePlayerContainer\"]) > :has(video) video {\n  object-fit: cover !important;\n}\n\n/* 右侧评论占用宽度时优先保留完整画面。保留 vcover 判定，关评论即恢复。 */\nhtml.dyc-player:not(.dyc-live-video).dyc-cm.dyc-fit-on-comment.dyc-vfill .xg-video-container video,\nhtml.dyc-player:not(.dyc-live-video).dyc-cm.dyc-fit-on-comment.dyc-vfill :is(.xgplayer, .douyin-player, [class*=\"basePlayerContainer\"]) > :has(video) video {\n  object-fit: contain !important;\n}\n\n/* 文案下方的 AI 按钮（同一行两个胶囊）：\n *   read  = 延伸阅读 / 相关搜索（文案随视频变化，部分视频才有）；\n *   recog = 「识别画面」（大部分视频都有）；\n *   row   = 两个开关都勾时整行收掉，避免只藏子按钮留下一条 48px 空行。\n * 没有稳定的 data-e2e，标记全部由 overlay.js 按几何位置 + 文案打。 */\nhtml.dyc-h-ai [data-dyc-ai-hide=\"read\"],\nhtml.dyc-h-aiRecog [data-dyc-ai-hide=\"recog\"],\nhtml.dyc-h-ai [data-dyc-ai-hide=\"row\"],\nhtml.dyc-h-aiRecog [data-dyc-ai-hide=\"row\"] {\n  display: none !important;\n}\n\n/* 上面那组依赖 JS 事后打标记，按钮会先渲染出来、下一拍才消失（用户看到\"闪一下\"）。\n * 这里补一组纯 CSS 的结构兜底，让按钮在第一次绘制前就不显示：\n * 真机结构是 [data-e2e=\"video-info\"] > div > [作者行, .title, AI 按钮行, …]，\n * AI 行紧跟在标题后面（.title + div），行内每个胶囊都是一个直接子 div。\n *   · 两个都勾：整行收掉；\n *   · 只勾延伸阅读：只在行内有两个按钮时收第一个（单按钮时那个是「识别画面」）；\n *   · 只勾识别画面：收行内最后一个（只有一个时它就是识别画面）。\n * JS 标记继续保留，结构变化（类名 / 层级调整）时兜底。 */\nhtml.dyc-h-ai.dyc-h-aiRecog [data-e2e=\"video-info\"] .title + div:has(> div) {\n  display: none !important;\n}\n\nhtml.dyc-h-ai:not(.dyc-h-aiRecog) [data-e2e=\"video-info\"] .title + div > div:first-child:has(+ div) {\n  display: none !important;\n}\n\nhtml.dyc-h-aiRecog:not(.dyc-h-ai) [data-e2e=\"video-info\"] .title + div > div:last-child {\n  display: none !important;\n}\n\n/* 信息流侧栏快速滚动时，逐行跳过再恢复布局会反复改变滚动高度。\n * 仅在非信息流播放器延迟渲染屏外评论，悬停和键盘操作时允许菜单溢出。 */\nhtml.dyc-player:not(.dyc-feed) [data-e2e=\"comment-list\"] > div:has(> [data-e2e=\"comment-item\"]):not(:hover):not(:focus-within) {\n  content-visibility: auto;\n  contain-intrinsic-block-size: auto 160px;\n}\n\n/* 评论区顶部：AI / TA的作品 / 评论 / 合集 / 相关推荐 / 热点 / 大家都在搜\n * 每个元素各自独立开关（右上角关闭按钮始终保留）。\n * tab 的文案与顺序会变（AI 那个只有图标），所以由 JS 按文案打 data-dyc-cm-tab。 */\nhtml.dyc-h-cmsearch [class*=\"comment-header-with\"] {\n  display: none !important;\n}\nhtml.dyc-h-cmai [data-dyc-cm-tab=\"cmai\"],\nhtml.dyc-h-cmworks [data-dyc-cm-tab=\"cmworks\"],\nhtml.dyc-h-cmcomment [data-dyc-cm-tab=\"cmcomment\"],\nhtml.dyc-h-cmmix [data-dyc-cm-tab=\"cmmix\"],\nhtml.dyc-h-cmrec [data-dyc-cm-tab=\"cmrec\"],\nhtml.dyc-h-cmhot [data-dyc-cm-tab=\"cmhot\"],\nhtml.dyc-h-cmall [data-dyc-cm-tab=\"cmall\"] {\n  display: none !important;\n}\n/* 只有全部隐藏时才把整条顶部容器摘出文档流：评论列表随之上移贴顶，\n * 关闭按钮浮在面板右上角原位（右 8px、顶 12px，按实测缝隙补偿）。 */\nhtml.dyc-cm-allhidden div:has(> div > [role=\"tablist\"]) {\n  position: absolute !important;\n  top: 12px !important;\n  right: 8px !important;\n  width: auto !important;\n  height: auto !important;\n  min-height: 0 !important;\n  padding: 0 !important;\n  background: transparent !important;\n  z-index: 20 !important;\n}\n\n\n/* 好友分享先出现空壳，再装入播放器。正常画布接管后立即撤下。 */\nhtml.dyc-opening-share [data-e2e=\"modal-video-container\"] {\n  background: linear-gradient(120deg, #293650, #402e45) !important;\n}\nhtml.dyc-opening-share [data-e2e=\"modal-video-container\"] > .dyc-previous-color {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  z-index: -1;\n  pointer-events: none;\n}\n/* 独立背景层只放在选中的容器内部，不覆盖视频、控件或文字。 */\n[data-dyc-ambient] { isolation: isolate; }\n[data-dyc-amb-static] { position: relative !important; }\n/* 推荐页私信抽屉只透出外框和页面底色，保留气泡、搜索框和菜单。 */\naside[data-dyc-ambient=\"messages\"] :has([data-e2e=\"im-dialog\"]),\naside[data-dyc-ambient=\"messages\"] [data-e2e=\"im-dialog\"],\naside[data-dyc-ambient=\"messages\"] [data-e2e=\"im-dialog\"] :is(.imContainer, .StackLayoutpagespageRoot, .StackLayoutStackTitleBartitleBar) {\n  background-color: transparent !important;\n}\n/* 私信页按打开顺序叠放，透明背景下只显示最上层。返回时自动恢复上一层。 */\naside[data-dyc-ambient=\"messages\"] [data-e2e=\"im-dialog\"] .StackLayoutStackLayoutV2stackLayer:has(~ .StackLayoutStackLayoutV2stackLayer) {\n  visibility: hidden !important;\n  pointer-events: none !important;\n}\naside[data-dyc-ambient=\"messages\"] img.dyc-im-avatar {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 50%;\n  pointer-events: none;\n}\n[data-dyc-ambient=\"bars\"] > video { background-color: transparent !important; }\n[data-dyc-ambient] > canvas.dyc-ambient-layer {\n  position: absolute !important;\n  inset: 0 !important;\n  width: 100% !important;\n  height: 100% !important;\n  z-index: -1 !important;\n  pointer-events: none !important;\n  border-radius: inherit;\n}\n\n/* 抽屉或隐藏导航时，顶栏仍保留左侧导航占位。背景和紧随 header 的原生渐变层一起向左延伸。 */\nhtml:is(.dyc-nav-drawer, .dyc-nav-hidden) #douyin-header [data-dyc-ambient=\"top\"] > canvas.dyc-ambient-layer,\nhtml:is(.dyc-nav-drawer, .dyc-nav-hidden) #douyin-header header[data-dyc-ambient=\"top\"] + div:empty:last-child {\n  pointer-events: none !important;\n  left: auto !important;\n  right: 0 !important;\n  width: 100vw !important;\n  max-width: none !important;\n}\n\n/* 好友视频弹层与底下的推荐流共用全局铺满类，避免竖屏视频误用底片的裁切比例。 */\nhtml.dyc-player.dyc-fit-on-comment [data-e2e=\"modal-video-container\"][data-dyc-friend-modal] [data-e2e=\"feed-active-video\"] [data-dyc-ambient=\"bars\"] > video {\n  object-fit: contain !important;\n}\n\n/* 外层卡片也会裁剪子元素，内层播放器去圆角后仍需处理这一层。 */\nhtml.dyc-player [data-e2e=\"feed-active-video\"],\nhtml.dyc-player [data-e2e=\"feed-active-video\"] :is(.playerContainer, .slider-video, .basePlayerContainer, .xgplayer, .xg-video-container, video, [data-dyc-side-pane], #videoSideBar, #chapterVideoSideCard, #videoSideCard),\nhtml.dyc-player [data-dyc-ambient=\"bars\"],\nhtml.dyc-player [data-dyc-ambient=\"bars\"] > video {\n  border-radius: 0 !important;\n}\n\n/* 精选弹层会把渐变直接画在文案外框上，即使子遮罩隐藏仍残留 16px 黑边。\n * 控制条收起或当前播放器使用氛围背景时清除两层渐变，保留进度与交互。 */\nhtml.dyc-player:is(.dyc-h-controls, :not(.dyc-ui-on)) :is(.xgplayer-video-info-wrap, .douyin-player-video-info-wrap),\nhtml.dyc-player :is(.xgplayer, .douyin-player, .slider-video):has([data-dyc-ambient=\"bars\"], [data-dyc-ambient=\"controls\"]) :is(.xgplayer-video-info-wrap, .douyin-player-video-info-wrap) {\n  background-image: none !important;\n}\nhtml.dyc-player :is(.xgplayer, .douyin-player, .slider-video):has([data-dyc-ambient=\"bars\"], [data-dyc-ambient=\"controls\"]) .video-info-detail {\n  text-shadow: 0 1px 3px rgba(0, 0, 0, .8);\n}\nhtml.dyc-player :is(.xgplayer, .douyin-player, .slider-video):has([data-dyc-ambient=\"bars\"], [data-dyc-ambient=\"controls\"]) :is(.xgplayer-video-info-wrap, .douyin-player-video-info-wrap) > .video-info-mask,\nhtml.dyc-player:is(.dyc-h-controls, :not(.dyc-ui-on)) :is(.xgplayer-video-info-wrap, .douyin-player-video-info-wrap) > .video-info-mask {\n  display: none !important;\n}\n\n/* 仅替换原生控制栏的黑色底板，保留轨道、缓存、进度、拖动及悬停预览。 */\nhtml.dyc-player :is(.xgplayer, .douyin-player, .slider-video) :is(.xgplayer-controls, .douyin-player-controls, xg-controls)[data-dyc-ambient=\"controls\"],\nhtml.dyc-player [data-dyc-ambient=\"controls\"] {\n  background: transparent !important;\n  box-shadow: none !important;\n}\nhtml.dyc-player [data-dyc-ambient=\"controls\"] :is(.xg-inner-controls, .douyin-player-controls) {\n  background: transparent !important;\n}\nhtml.dyc-player [data-dyc-ambient=\"controls\"] .xgplayer-progress-inner {\n  background-color: rgba(255, 255, 255, .28) !important;\n}\nhtml.dyc-player [data-dyc-ambient=\"controls\"] .xgplayer-progress-played {\n  background-color: rgba(255, 255, 255, .9) !important;\n}\n\n/* 原生按钮在非悬停时仅有 30% 不透明度，明亮背景下保留文字和图标对比。 */\nhtml.dyc-player [data-dyc-ambient=\"controls\"] :is(.xg-left-grid, .xg-right-grid) > xg-icon:not([aria-disabled=\"true\"]):not([disabled]):not(:hover) {\n  opacity: .92 !important;\n  text-shadow: 0 1px 3px rgba(0, 0, 0, .75);\n}\n\n/* 翻页按钮有时由播放器移到 slidelist 外，仍与推荐流共用页面背景。 */\n[data-dyc-ambient=\"comments\"] .comment-input-inner-container,\n[data-dyc-ambient=\"surround\"] .xgplayer-playswitch-tab,\n.parent-route-container:has(> [data-dyc-ambient=\"surround\"]) > .recommend-out-switch-btn .xgplayer-playswitch-tab {\n  background-color: rgba(12, 14, 24, .32) !important;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .18);\n}\n[data-dyc-ambient=\"comments\"] .comment-input-inner-container:focus-within {\n  background-color: rgba(12, 14, 24, .48) !important;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .45);\n}\n[data-dyc-ambient=\"comments\"] .comment-input-linear-bg {\n  background-image: none !important;\n}\n[data-dyc-ambient=\"comments\"] .comment-input-inner-container .public-DraftEditorPlaceholder-inner {\n  color: rgba(255, 255, 255, .75) !important;\n}\nhtml[light] [data-dyc-ambient=\"comments\"] .comment-input-inner-container,\nhtml[light] [data-dyc-ambient=\"surround\"] .xgplayer-playswitch-tab,\nhtml[light] .parent-route-container:has(> [data-dyc-ambient=\"surround\"]) > .recommend-out-switch-btn .xgplayer-playswitch-tab {\n  background-color: rgba(255, 255, 255, .48) !important;\n  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .15);\n}\nhtml[light] [data-dyc-ambient=\"comments\"] .comment-input-inner-container:focus-within {\n  background-color: rgba(255, 255, 255, .68) !important;\n  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .32);\n}\nhtml[light] [data-dyc-ambient=\"comments\"] .comment-input-inner-container .public-DraftEditorPlaceholder-inner {\n  color: rgba(0, 0, 0, .65) !important;\n}\n\n/* AI 侧栏独立渲染，挂载容器、应用根和对话区各有一层不透明底色。\n * 仅处理通往对话区的背景层，保留答案高亮、图片和操作按钮。 */\n[data-dyc-ambient=\"comments\"] :has(.flower-chatbot-sidecard),\n[data-dyc-ambient=\"comments\"] .flower-chatbot-sidecard,\n[data-dyc-ambient=\"comments\"] .flower-chatbot-sidecard .flower-chat-panel {\n  background: transparent !important;\n}\n[data-dyc-ambient=\"comments\"] .flower-chatbot-sidecard .douyin-chat-input-container {\n  background-color: rgba(20, 22, 32, .44) !important;\n}\n[data-dyc-ambient=\"comments\"] .flower-chatbot-sidecard .round-answer {\n  text-shadow: 0 1px 3px rgba(0, 0, 0, .7);\n}\n");
  } catch (e) { /* 忽略 */ }

  // ===== 3. 内容脚本模块（与扩展版同一份源码，按 manifest 顺序）=====

  /* ---------- js/core.js ---------- */
/* 抖音净播 · 核心配置与公共工具
 *
 * 性能红线（下面所有模块都必须遵守）：
 * 1) 视觉改动全部交给静态 CSS；运行时唯一的样式写入是底部进度条的
 *    transform: scaleX() 与一次性的颜色变量，前者走合成层，不触发重排；
 * 2) 不轮询整张列表。过滤只观察轮播区域的活动标记，小窗清理只在信息流开关开启时运行。
 *    主控定期核对当前视频，在媒体事件之外补上换片检测。
 * 3) 刷视频的时机只来自媒体事件（loadedmetadata / play 捕获阶段），事件驱动；
 *    进度条用 requestAnimationFrame 逐帧读 currentTime，同样不是定时器；
 * 4) 鼠标事件 passive，且每帧最多处理一次，只切换一个 class；
 * 5) 扫描类操作只在启动时做一次，并且有数量上限。
 */
(() => {
  'use strict';

  // 当前站点的标签页会话开关。刷新后只保留恢复入口，其他模块见不到 D。
  const bypass = 'dyc.disabled.v1';
  let suspended = false;
  try { suspended = sessionStorage.getItem(bypass) === '1'; } catch { /* 存储受限时正常启动 */ }
  try {
    chrome.runtime.onMessage.addListener((msg, sender, reply) => {
      if (msg?.type === 'dyc:get-state' && suspended) return reply({ suspended: true });
      if (msg?.type !== 'dyc:suspend' || typeof msg.value !== 'boolean') return;
      try {
        if (msg.value) sessionStorage.setItem(bypass, '1');
        else sessionStorage.removeItem(bypass);
        reply({ ok: true });
        setTimeout(() => location.reload(), 80);
      } catch { reply({ ok: false }); }
    });
  } catch { /* 扩展失效 */ }
  if (suspended) return;

  const D = (window.__DYC = {
    VER: '3.3.1',
    debug: false,

    // 视频代次：每换一条视频 +1。
    // 抖音大量视频的 duration 是 Infinity、currentSrc 是空串（MSE 流），
    // 用它们当"视频身份"会全部撞成一个 key，导致过滤/清晰度只对第一条生效。
    // 所以统一用这个由 main.js 在"新视频事件"里递增的代次当身份。
    gen: 0,

    // 浮层静止 / 移出视频画面后多久自动隐藏（毫秒）
    HIDE_DELAY: 2000,
    // 新视频开始播放后延迟多久去切清晰度
    // （要等播放器把这一条的档位表请求回来，太早读到的是上一条的旧表）
    QUALITY_DELAY: 1600,

    QUALITY_RANK: ['4K', '蓝光', '2K', '超清', '高清', '标清', '智能', '流畅'],

    KEEP_RE: /(通知|消息|私信|notification|message|inbox|im-entry|avatar)/i,
    BLOCK_WORDS: ['广告', '推广', '赞助'],

    SEL: {
      aside: 'aside',
      feedWrap: '[data-e2e="slideList"]',
      feedItem: '[data-e2e="feed-item"]',
      activeCard: '[data-e2e="feed-active-video"]',
      infoBox: '.video-info-detail',
      digg: '[data-e2e="video-player-digg"]',
      commentIcon: '[data-e2e="feed-comment-icon"]',
      collect: '[data-e2e="video-player-collect"]',
      share: '[data-e2e="video-player-share"]',
      qualityBtn: '.xgplayer-playclarity-setting, .douyin-player-playclarity-setting, .xgplayer-quality-selector, [class*="clarity-setting"], [class*="quality-selector"]',
      qualityItem: '.xgplayer-quality-item, [class*="quality-item"], [class*="clarity-item"], [class*="playclarity-item"]',
      nextArrow: '[data-e2e="video-switch-next-arrow"]',
      badge: '[data-e2e*="badge"], [class*="badge"], [class*="Badge"]'
    }
  });

  // ---------- 路由能力矩阵 ----------
  // 旧版只有一个 isShell 布尔：非信息流页面全部静默，而视频详情页又被当成信息流
  // （会去点"下一条"箭头，但详情页根本没有这个结构）。
  // 现在按"这个页面能做什么"声明能力，模块只依赖能力，不再各自判断某个 class：
  //   feed   - 竖向信息流，可以切下一条（广告过滤 / 切条）
  //   player - 有播放器，可以做清晰度 / 进度线 / 浮层显隐（详情页、影院、短剧、合集）
  // 左侧导航与顶栏精简本来就是全站生效，不需要额外能力。
  const FEED_ROOTS = new Set(['recommend', 'follow', 'following', 'friend', 'discover', 'hot', 'channel']);
  const PLAYER_ROOTS = new Set([
    'video', 'theater', 'cinema', 'movie', 'film',
    'series', 'drama', 'playlet', 'shortplay',
    'collection', 'mix',
    // 放映厅（/vs）与 AI 搜索页也可能带播放器
    'vs', 'aisearch',
    // 搜索结果 / 用户主页也有播放器（卡片里点开就播），浮层与进度线同样需要工作
    'search', 'user', 'jingxuan'
  ]);

  D.routeOf = (path, host) => {
    const p = path || '/';
    const h = String(host || (typeof location !== 'undefined' ? location.hostname : ''));
    // 直播站是独立域名（live.douyin.com），结构完全不同：没有信息流卡片，不能切条
    if (h.indexOf('live.douyin.com') >= 0) return { page: 'live', feed: false, player: true };
    // 推荐页顶部的搜索框打开的是 /root/search/<关键词>（不是 /search/<关键词>），
    // 真正的页面类型在 root 之后的第二段；只取第一段会把整页认成 other，
    // 于是浮层显隐与进度线全都不工作。
    const segs = p.split('/').filter(Boolean).map(s => s.toLowerCase());
    const seg = (segs[0] === 'root' && segs[1]) ? segs[1] : (segs[0] || '');
    if (p === '/' || FEED_ROOTS.has(seg)) return { page: 'feed', feed: true, player: true };
    if (PLAYER_ROOTS.has(seg)) return { page: seg, feed: false, player: true };
    return { page: 'other', feed: false, player: false };
  };

  D.route = D.routeOf(
    typeof location !== 'undefined' ? location.pathname : '/',
    typeof location !== 'undefined' ? location.hostname : ''
  );

  // 兼容旧调用：isShell 等价于"是信息流页面"
  D.isShell = () => D.route.feed;

  D.log = (...args) => {
    if (D.debug) console.log('%c[抖音净播]', 'color:#25f4ee;font-weight:bold', ...args);
  };

  // 多个元素的最近公共祖先，用来从"点赞/评论/收藏/分享"反推右侧互动栏容器
  D.commonAncestor = (nodes, root) => {
    const list = (nodes || []).filter(Boolean);
    if (!list.length) return null;
    let cur = list[0];
    while (cur && cur !== root) {
      if (list.every(n => cur.contains(n))) return cur;
      cur = cur.parentElement;
    }
    return null;
  };

  // 任务丢到空闲时段执行，避免和播放器抢主线程
  D.idle = fn => {
    if ('requestIdleCallback' in window) requestIdleCallback(fn, { timeout: 1500 });
    else setTimeout(fn, 80);
  };

  D.sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  // 当前正在播放的视频元素：取"在播 + 可见面积最大"的那个，兼容任何页面布局。
  // 关键：必须按"与视口的交集面积"排序，不能按 rect 的宽高。
  // 抖音会把相邻视频预加载在 DOM 里，它们与当前视频尺寸完全一样（rect 面积相同），
  // 按 rect 面积排序时 `sort` 会选中先出现的那条 —— 常常是滚出屏幕的预加载视频，
  // 于是过滤 / 清晰度 / 进度条 / 浮层全部作用在错误的对象上，表现为"时好时坏"。
  D.playingVideo = () => {
    // 单次遍历，避免排序比较器反复读取同一播放器的布局。
    let playing = null, visible = null, playingArea = -1, visibleArea = 40000;
    for (const v of document.querySelectorAll('video')) {
      const active = !v.paused && v.readyState >= 2;
      if (!active && playingArea >= 10000) continue;
      const area = D.visibleArea(v);
      if (active && area > playingArea) { playing = v; playingArea = area; }
      if (area > visibleArea) { visible = v; visibleArea = area; }
    }
    return playingArea >= 10000 ? playing : visible || playing;
  };

  D.textOf = el => (el && el.textContent ? el.textContent.replace(/\s+/g, '').trim() : '');

  // ---------- 信息流视频 / 前台弹层视频 ----------
  // 抖音复用同一个 <video> 元素播放所有视频，但"信息流卡片里的视频"和
  // "聊天页 / 私信抽屉 / 好友分享弹层里的视频"必须区别对待：
  // 后者一旦被当成信息流视频，就会出现"点开好友视频，原来的推荐视频不暂停，
  // 反而被广告判定点到背后的下一条箭头"。
  D.FEED_CARD_SEL = '[data-e2e="feed-item"], [data-e2e="feed-active-video"], .slider-video';

  // 优先取外层卡片。内层 .slider-video 常常只有播放器，没有视频 ID 和作者信息。
  D.feedCard = v => v?.closest('[data-e2e="feed-active-video"], [data-e2e="feed-video"], [data-e2e="feed-item"]') ||
    v?.closest('.slider-video') || null;

  // 文案详情、评论、章节等是播放器旁并列的容器，关闭后仍可能保留内容。
  // 先检查前台卡片的布局，再兼容没有卡片外框的旧版评论区。
  const SIDE_HOST = '#videoSideBar, #videoSideCard, #chapterVideoSideCard';
  const SIDE_FRAME = SIDE_HOST + ', #relatedVideoCard, #chapterVideoCard, [class*="LookModalFrame"]';
  D.SIDE_SEL = SIDE_FRAME + ', [data-dyc-side-pane]';

  function paneVisible(el, r) {
    // 导航隐藏时初次展开的侧栏可能暂时在视口右边，需要先让位。
    if (r.width <= 200 || r.height <= 100 || r.right <= 0 || r.left >= innerWidth + 600 ||
        r.bottom <= 0 || r.top >= innerHeight || el.closest('[aria-hidden="true"], [data-e2e="feed-video"]')) return false;
    const style = getComputedStyle(el);
    return style.visibility === 'visible' && Number(style.opacity) > 0;
  }

  D.findSidePane = () => {
    if (!D.route.player) return null;
    const cards = document.querySelectorAll('[data-e2e="feed-active-video"]');
    // 精选弹层与底下的列表可能同时保留活动卡片，优先最上层的可见播放器。
    let active = null;
    for (let i = cards.length - 1; i >= 0; i--) {
      const card = cards[i];
      if (!D.visibleArea(card) || card.closest('[aria-hidden="true"]')) continue;
      if (!active) active = card;
      if (card.closest('[data-e2e="modal-video-container"]')) { active = card; break; }
    }
    if (active) {
      const player = active.querySelector(':scope > .playerContainer, :scope > .slider-video, :scope > .basePlayerContainer');
      const box = player?.getBoundingClientRect();
      const panes = [];
      for (const el of active.children) {
        if (el === player || el.tagName === 'CANVAS') continue;
        const r = el.getBoundingClientRect();
        if (!paneVisible(el, r)) continue;
        if (el.matches(SIDE_HOST)) { panes.push(el); continue; }
        // 未知入口也按布局识别。要求紧贴播放器右缘、等高且和卡片右边对齐，
        // 避免把全屏背景、浮动工具条和小窗误认为侧栏。
        if (box && box.width > 0 && Math.abs(r.left - box.right) < 12 &&
            Math.abs(r.top - box.top) < 12 && Math.abs(r.bottom - box.bottom) < 12 &&
            Math.abs(r.right - active.getBoundingClientRect().right) < 12) panes.push(el);
      }
      // 章节可叠在合集或评论之上，过渡期间两层都可能有宽度和透明度。
      if (panes.length === 1) return panes[0];
      if (panes.length > 1) {
        const r = panes[panes.length - 1].getBoundingClientRect();
        const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return panes.find(el => el.contains(top)) || panes[panes.length - 1];
      }
    }
    for (const el of document.querySelectorAll(SIDE_FRAME + ', [data-e2e="comment-list"]')) {
      const owner = el.closest('[data-e2e="feed-active-video"]');
      if (owner && owner !== active) continue;
      const host = el.closest(SIDE_HOST);
      if (host && el !== host) continue;
      if (el.matches('[data-e2e="comment-list"]') &&
          (el.closest(SIDE_FRAME) || el.closest('[data-e2e="video-detail"]'))) continue;
      if (!paneVisible(el, el.getBoundingClientRect())) continue;
      if (!host && !el.matches('#relatedVideoCard, #chapterVideoCard') &&
          el.querySelector('[data-e2e="feed-active-video"], .xgplayer')) continue;
      return el;
    }
    return null;
  };

  // 播放器根节点。真机（2026-10）上抖音详情页的播放器根是
  // 「xgpUb0ay basePlayerContainer ...」这类哈希类名，**不带 .xgplayer / .douyin-player**，
  // 只按旧选择器会退回到 <video> 的父节点，进度线/控制条的位置就不对了。
  D.PLAYER_SEL = '.xgplayer, .douyin-player, [class*="basePlayerContainer" i], [class*="playerContainer" i]';

  // 聊天页 / 私信抽屉 / 弹层容器。只用来判断"这条视频是不是压在信息流上面的前台播放器"，
  // 不参与隐藏逻辑（aside 里还有右侧面板，不能整类动）。
  D.CHAT_HOST_SEL = [
    'aside',
    '[role="dialog"]',
    '[data-e2e*="chat" i]',
    '[data-e2e*="message" i]',
    '[data-e2e*="conversation" i]',
    '[data-e2e*="session" i]',
    '[class*="chat" i]',
    '[class*="conversation" i]',
    '[class*="message" i]',
    '[class*="session" i]',
    '[class*="drawer" i]',
    '[class*="modal" i]'
  ].join(', ');

  // 视频在视口内的可见面积（滚出视口的旧视频算 0）
  D.visibleArea = v => {
    if (!v || !v.getBoundingClientRect) return 0;
    const r = v.getBoundingClientRect();
    const w = Math.min(r.right, window.innerWidth) - Math.max(r.left, 0);
    const h = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
    return (w > 0 && h > 0) ? w * h : 0;
  };

  // 是否在信息流卡片里（预加载的相邻视频也算，它们本来就在卡片里）
  D.inFeedCard = v => !!(v && v.closest && v.closest(D.FEED_CARD_SEL));

  // 背后是否还有信息流视频：只有存在信息流时，"暂停背后的推荐视频"才有意义
  D.hasFeedVideo = () => !!document.querySelector(
    '[data-e2e="feed-item"] video, [data-e2e="feed-active-video"] video, .slider-video video');

  // 聊天页 / 私信 / 好友分享弹层里的前台视频。
  // 判据刻意保守，宁可不生效也不能把信息流视频误判成前台弹层
  // （误判的后果是过滤、清晰度、浮层、进度条全部不工作）：
  //   ① 在信息流卡片里的一律不是；
  //   ② 明确的聊天 / 弹层容器里，且视频有实际尺寸 -> 是（聊天页里的小视频也算）；
  //   ③ 没有明确容器时，只有"背后确实还有信息流视频"+ 这条足够大（占屏幕 30% 以上）
  //      才认，避免鼠标划过右侧悬停预览就把信息流暂停。
  D.isOverlayVideo = v => {
    if (!v || !v.isConnected) return false;
    if (D.inFeedCard(v)) return false;
    const area = D.visibleArea(v);
    if (area < 120 * 90) return false;          // 小预览 / 缩略图一律不算
    const host = v.closest(D.CHAT_HOST_SEL);
    // 抽屉导航会给 html 添加 dyc-nav-drawer，根节点永远不是消息浮层。
    if (host && host !== document.documentElement && host !== document.body) {
      // aside 也可能是右侧面板 / 悬停预览：要求够大才算前台
      if (host.tagName === 'ASIDE' && area < 280 * 200) return false;
      return true;
    }
    if (!D.hasFeedVideo()) return false;
    return area >= window.innerWidth * window.innerHeight * 0.3;
  };

  // 两个矩形是否相邻/相交（pad 为额外容差）
  D.near = (a, b, pad = 40) => !!a && !!b &&
    a.left < b.right + pad && a.right > b.left - pad &&
    a.top < b.bottom + pad && a.bottom > b.top - pad;
})();



  /* ---------- js/defaults.js ---------- */
/* 设置默认值与归一化：内容脚本与 popup 共用同一份 schema，避免两边漂移。
 * 只挂到全局，不做任何 DOM / storage 操作。
 */
(() => {
  'use strict';
  const ambientDefaults = {
    mode: 'classic', animationFps: 60, speed: 50, vivid: true, intensity: 70, blur: 80, brightness: 35, saturation: 120, edge: 45, smooth: 65, fps: 6,
    bars: true, controls: true, comments: true, top: true, side: true, messages: true, friendVideo: true, surround: true
  };
  function normalizeAmbient(raw) {
    const out = { ...ambientDefaults };
    for (const [k, fallback] of Object.entries(out)) {
      const value = raw?.[k];
      if (typeof fallback === 'boolean') out[k] = value !== false;
      else if (k === 'mode') out[k] = value === 'flow' ? 'flow' : fallback;
      else if (k === 'animationFps') out[k] = [30, 60, 90, 120].includes(value) ? value : fallback;
      else if (k === 'fps') out[k] = [2, 4, 6, 8, 12].includes(value) ? value : fallback;
      else if (Number.isFinite(value)) out[k] = Math.min(k === 'saturation' ? 400 : 100, Math.max(0, Math.round(value)));
    }
    return out;
  }
  const DEFAULTS = {
    ambient: false,
    atmosphere: ambientDefaults,
    quality: true,          // 自动最高清晰度
    // 清晰度上限：'max' 不限 / '1080' 最高 1080P / '720' 最高 720P。
    // 默认最高；弱网或低配机可以压到 1080，避免 4K 换流带来的卡顿。
    qualityCap: 'max',
    fitOnComment: true,     // 右侧评论展开时等比显示完整画面
    filter: true,           // 广告 / 带货过滤 + 直播小窗清理
    live: true,             // 推荐流中的直播间自动跳过
    respectBack: true,      // 手动滑回后，当前页面刷新前放行这一条广告或直播
    pause: true,            // 失焦自动暂停
    resumeOnFocus: false,   // 聚焦后自动播放
    excludeManualFocus: true,
    pauseOnLeave: false,    // 鼠标离开页面时暂停
    resumeOnEnter: false,   // 开启鼠标暂停时默认同时开启
    excludeManualMouse: true,
    excludeLivePause: true,
    overlay: true,          // 标题 / 互动栏自动隐藏
    hideGame: true,         // 隐藏左下角游戏推广卡片（暂停时出现的也一起隐藏）
    noDoubleLike: true,     // 屏蔽双击视频画面点赞
    liveClean: true,        // 直播间精简（礼物栏 / 榜单 / 观众榜等）
    // 直播间精简的分区开关，面板里可以逐项取消
    liveParts: {
      head: true,           // 直播站顶栏的推广入口（充钻石 / 客户端 / 壁纸 / 投稿）
      gifts: true,          // 直播间底部礼物栏（含更多 / 充值）
      ranks: true,          // 顶部榜单入口（小时榜 / 游戏榜 / 展位横幅）
      footer: true,         // 直播站首页页脚
      promo: true,          // 「手机在看的直播？」这类下载 App 浮卡
      activity: true,       // 左上角活动挂件（福袋 / 红包 倒计时入口）
      anchor: true          // 左上角主播信息条（头像 / 昵称 / 关注 / 更多）
    },
    // 上下切换箭头只提供「隐藏」开关（uiHide.arrows），不做位置接管。
    progress: true,         // 视频底部进度细线
    progressColor: '#fe2c55', // 进度细线颜色（6 位 hex）
    header: {
      mode: 'simple',       // simple=默认精简（头像/通知/消息）| custom=自定义保留 | off=保持原样
      keep: ['通知', '消息'] // custom 模式下要保留的图标文案
    },
    nav: {
      mode: 'hide',         // hide=整条隐藏 | drawer=抽屉（左边缘悬停滑出）| custom=逐项保留 | off=保持原样
      drawerKeep: null,     // null 沿用完整抽屉，数组独立保存抽屉勾选项
      keep: ['我的']        // custom 模式下要保留的导航项文案
    },
    // 推荐视频页可隐藏元素。true = 隐藏（默认全部显示，保持抖音原样）。
    // 每一项对应 html 上的 dyc-h-<key>，CSS 只做视觉隐藏，不影响播放与切条。
    uiHide: {
      topbar: false,        // 整条顶栏（含搜索框，隐藏后画面同时上移撑满）
      search: false,        // 顶栏搜索框（只灰显禁用，不塌陷）
      author: false,        // 左下作者头像 / 昵称 / 时间
      desc: false,          // 左下标题与话题
      product: false,       // 左下商品 / 购物卡
      digg: false,          // 互动栏：点赞
      comment: false,       // 互动栏：评论入口（只藏按钮，评论功能与面板不受影响）
      collect: false,       // 互动栏：收藏
      share: false,         // 互动栏：分享
      more: false,          // 互动栏：更多
      music: false,         // 互动栏：听抖音
      related: false,       // 互动栏：看相关（部分视频才有）
      aiEntry: false,       // 互动栏：头像上方的 AI 按钮
      avatar: false,        // 互动栏：作者头像与关注
      recommend: false,     // 「共 N 人推荐」标签
      controls: false,      // 底部播放控制条
      progress: false,      // 播放器原生进度条
      arrows: false,        // 左右切换箭头
      ai: false,            // 文案下方的 AI 延伸阅读（内容随视频变化，部分视频才有）
      aiRecog: false,       // 文案下方的「识别画面」按钮（大部分视频都有）
      // 评论区顶部：每一项独立开关（右上角关闭按钮始终保留）
      cmai: false,          // 顶部 tab：AI
      cmworks: false,       // 顶部 tab：TA的作品
      cmcomment: false,     // 顶部 tab：评论
      cmmix: false,         // 顶部 tab：合集
      cmrec: false,         // 顶部 tab：相关推荐
      cmhot: false,         // 顶部 tab：热点
      cmsearch: false,      // 「大家都在搜：xxx」推荐行
      cmall: false          // 「全部评论(N)」标题行
    }
  };

  // 存储里的值可能缺字段、类型不对，统一收敛到已知 schema
  function normalize(raw) {
    const r = (raw && typeof raw === 'object') ? raw : {};
    const nav = (r.nav && typeof r.nav === 'object') ? r.nav : {};
    const mode = (nav.mode === 'custom' || nav.mode === 'off' || nav.mode === 'drawer')
      ? nav.mode : 'hide';
    const labels = items => items.filter(s => typeof s === 'string' && s && s.length <= 24).slice(0, 40);
    const drawerKeep = Array.isArray(nav.drawerKeep) ? labels(nav.drawerKeep) : null;
    const keep = Array.isArray(nav.keep) ? labels(nav.keep).slice(0, 30) : DEFAULTS.nav.keep.slice();

    // header 旧版是布尔值：true=默认精简、false=保持原样，这里做兼容迁移
    const hdr = r.header;
    const h = (hdr && typeof hdr === 'object') ? hdr : {};
    const headerMode = hdr === false ? 'off'
      : hdr === true ? 'simple'
        : (h.mode === 'custom' || h.mode === 'off') ? h.mode : 'simple';
    const headerKeep = Array.isArray(h.keep)
      ? h.keep
        .filter(s => typeof s === 'string' && s && s.length <= 24)
        .slice(0, 20)
      : DEFAULTS.header.keep.slice();

    // 颜色只接受 6 位 hex，避免把任意字符串写进 CSS 变量
    const rawColor = typeof r.progressColor === 'string' ? r.progressColor.trim().toLowerCase() : '';
    const progressColor = /^#[0-9a-f]{6}$/.test(rawColor)
      ? rawColor
      : DEFAULTS.progressColor;

    const lp = (r.liveParts && typeof r.liveParts === 'object') ? r.liveParts : {};

    const cap = ['max', '1080', '720'].indexOf(r.qualityCap) !== -1 ? r.qualityCap : 'max';

    const uh = (r.uiHide && typeof r.uiHide === 'object') ? r.uiHide : {};
    const uiHide = {};
    for (const k of Object.keys(DEFAULTS.uiHide)) uiHide[k] = uh[k] === true;
    // 旧版「评论区顶部」是单个总开关（commenttop），现在拆成 7 个独立项：
    // 旧值为 true 且新字段没设置过时，一次性全部打开。
    if (uh.commenttop === true) {
      for (const k of ['cmai', 'cmworks', 'cmcomment', 'cmmix', 'cmrec', 'cmhot', 'cmsearch', 'cmall']) {
        if (uh[k] === undefined) uiHide[k] = true;
      }
    }

    return {
      ambient: r.ambient === true && r.atmosphere?.feed !== false,
      atmosphere: normalizeAmbient(r.atmosphere),
      quality: r.quality !== false,
      qualityCap: cap,
      fitOnComment: r.fitOnComment !== false,
      filter: r.filter !== false,
      live: r.live !== false,
      pause: r.pause !== false,
      resumeOnFocus: r.pause !== false && r.resumeOnFocus === true,
      excludeManualFocus: r.excludeManualFocus !== false,
      pauseOnLeave: r.pauseOnLeave === true,
      resumeOnEnter: r.pauseOnLeave === true && r.resumeOnEnter !== false,
      excludeManualMouse: r.excludeManualMouse !== false,
      excludeLivePause: r.excludeLivePause !== false,
      overlay: r.overlay !== false,
      hideGame: r.hideGame !== false,
      noDoubleLike: r.noDoubleLike !== false,
      respectBack: r.respectBack !== false,
      liveClean: r.liveClean !== false,
      liveParts: {
        head: lp.head !== false,
        gifts: lp.gifts !== false,
        ranks: lp.ranks !== false,
        footer: lp.footer !== false,
        promo: lp.promo !== false,
        activity: lp.activity !== false,
        anchor: lp.anchor !== false
      },
      progress: r.progress !== false,
      progressColor,
      header: { mode: headerMode, keep: headerKeep },
      nav: { mode, keep, drawerKeep },
      uiHide
    };
  }

  if (typeof window !== 'undefined') {
    window.__DYC_DEFAULTS = DEFAULTS;
    window.__DYC_NORMALIZE = normalize;
  }
})();



  /* ---------- js/settings.js ---------- */
/* 扩展设置：读取 / 归一化 / 广播
 *
 * 设置保存在 chrome.storage.sync，popup 与内容脚本共用同一份 schema。
 * 默认值 = 1.6.0 的行为（导航整条隐藏、所有功能开启），升级后不改变老用户观感。
 *
 * 载入时机：document_start，排在所有功能模块之前，模块在 IIFE 里就能读到 D.settings；
 * 异步读取完成后调用 apply()，把变化实时广播给各模块，无需刷新页面。
 */
(() => {
  'use strict';
  const D = window.__DYC;
  if (!D) return;

  const DEFAULTS = window.__DYC_DEFAULTS;
  const normalize = window.__DYC_NORMALIZE;
  if (!DEFAULTS || !normalize) {
    D.log('settings: defaults.js 未加载');
    return;
  }

  D.DEFAULT_SETTINGS = DEFAULTS;
  D.normalizeSettings = normalize;
  D.settings = normalize(DEFAULTS);

  const html = document.documentElement;

  // 先用默认值挂上「整条隐藏」，document_start 时导航还没解析出来，不会闪。
  // 全站生效（不只是刷视频页面），否则切到「我的 / 收藏」会先看到完整侧栏再消失。
  // 读取到用户设置后若为 custom / off，再把这个 class 摘掉。
  html.classList.add('dyc-nav-hidden');

  // 有些项要隐藏的是"带背景 / 边框的那一层容器"，纯 CSS 上溯会漏（类名是哈希、
  // 层级也会变），所以运行时向上找到真正有皮肤的一层，打 data-dyc-wrap 交给 CSS。
  function wrapOf(el, maxUp, maxW, maxH) {
    let node = el;
    let best = null;
    for (let i = 0; i < maxUp && node && node !== document.body; i++, node = node.parentElement) {
      const r = node.getBoundingClientRect();
      if (r.width > maxW || r.height > maxH) break;
      const cs = getComputedStyle(node);
      const skin = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' ||
        parseFloat(cs.borderTopWidth) > 0 ||
        parseFloat(cs.borderRadius) > 0;
      if (skin) best = node;
    }
    return best;
  }

  function syncWraps() {
    const uh = D.settings.uiHide || {};
    // 先读布局，再一次性提交变化。隐藏的箭头没有尺寸，保留仍包住它的原节点。
    const next = new Map();
    if (uh.search) {
      const inp = document.querySelector('[data-e2e="searchbar-input"]');
      const box = inp && wrapOf(inp, 5, 900, 90);
      if (box) next.set(box, 'search');
    }
    if (uh.arrows) {
      const a = document.querySelector('[data-e2e="video-switch-next-arrow"]');
      const box = a && (a.closest('[data-dyc-wrap="arrows"]') || wrapOf(a, 4, 240, 240));
      if (box) next.set(box, 'arrows');
    }
    // 「听抖音」没有 data-e2e，是「更多」前面那个兄弟节点（文案固定）。
    // 页面里同时有好几张卡片、每张各有一份互动栏，必须逐个 rail 标；
    // 只取第一个 querySelector 会把标记打到视口外的卡片上，当前视频就一直露着。
    if (uh.music) {
      document.querySelectorAll('[data-e2e="video-play-more"]').forEach(more => {
        const rail = more.parentElement;
        if (!rail) return;
        for (const child of rail.children) {
          if (String(child.textContent || '').trim() === '听抖音') {
            next.set(child, 'music');
            break;
          }
        }
      });
    }
    for (const el of document.querySelectorAll('[data-dyc-wrap]')) {
      if (!next.has(el)) el.removeAttribute('data-dyc-wrap');
    }
    for (const [el, kind] of next) {
      if (el.dataset.dycWrap !== kind) el.dataset.dycWrap = kind;
    }
  }
  D.syncWraps = syncWraps;

  // 互动栏是"贴底"布局：隐藏哪一项，剩余项就自然重排、整条向下贴底。
  // 不再用 min-height 顶住原高度 —— 那样隐藏越多，上方空得越多，整条会停在半空。
  const RAIL_ITEMS = [
    ['digg', '[data-e2e="video-player-digg"]'],
    ['comment', '[data-e2e="feed-comment-icon"]'],
    ['collect', '[data-e2e="video-player-collect"]'],
    ['share', '[data-e2e="video-player-share"]'],
    ['more', '[data-e2e="video-play-more"]']
  ];

  // 每一项要隐藏的层级不一样：多数版本按钮外面还包一层无 class 的 div（那才是
  // 真正的 flex 子项），但收藏 / 更多 / 听抖音有时直接挂在整条互动栏下。
  // 所以向上找一层，只有它不是 rail 时才连包装一起标记 —— 否则会把整栏藏掉。
  function markRailItems(rail, uh) {
    for (const [key, sel] of RAIL_ITEMS) {
      const el = document.querySelector(sel);
      if (!el) continue;
      let box = el;
      const p = el.parentElement;
      if (p && p !== rail) box = p;
      box.toggleAttribute('data-dyc-rail-hide', uh[key] === true);
    }
    if (uh.music === true) {
      const m = rail.querySelector('[data-dyc-wrap="music"]');
      m?.toggleAttribute('data-dyc-rail-hide', true);
    } else {
      rail.querySelectorAll('[data-dyc-wrap="music"]').forEach(m => m.removeAttribute('data-dyc-rail-hide'));
    }
    // 「看相关」也没有 data-e2e / 固定类名：它是互动栏里文案正好为「看相关」的那个
    // 直接子项（图标 + 文字，和「听抖音」一样只在部分视频出现），按文案逐个标。
    for (const child of rail.children) {
      if (D.textOf(child) !== '看相关') continue;
      child.toggleAttribute('data-dyc-rail-hide', uh.related === true);
    }
  }

  // 评论区顶部的元素：tab 的文案会变（AI 那个只有图标），按文案打标记，
  // CSS 再按开关隐藏。只有全部隐藏时，才给 html 挂 dyc-cm-allhidden ——
  // 那条规则负责把整条顶部摘出文档流，让评论列表上移贴顶。
  const CM_TABS = [
    ['cmworks', 'TA的作品'],
    ['cmcomment', '评论'],
    ['cmmix', '合集'],
    ['cmrec', '相关推荐'],
    ['cmhot', '热点']
  ];
  const CM_KEYS = ['cmai', 'cmworks', 'cmcomment', 'cmmix', 'cmrec', 'cmhot', 'cmsearch', 'cmall'];

  function syncCommentTop() {
    const uh = D.settings.uiHide || {};
    // 页面里同时存在多个 [role="tablist"]（评论面板、上一帧残留的面板、部分详情区）。
    // 以前只取 querySelector 的第一个，某些视频下取到的不是评论面板，
    // 整排 tab 一个都没打标记 —— 表现为「评论区顶部的 AI 按钮有时不隐藏」（真机采样第 2 条）。
    // 现在遍历全部 tablist，逐个按文案打标记。
    for (const bar of document.querySelectorAll('[role="tablist"]')) {
      for (const tab of bar.querySelectorAll('[role="tab"]')) {
        const t = String(tab.textContent || '').trim();
        let key = '';
        // AI 那个 tab 只有图标、没有文案；少数版本会给它写「AI」「AI 搜索」。
        if (!t || /^AI/i.test(t)) key = 'cmai';
        else {
          for (const [k, text] of CM_TABS) {
            if (t === text) { key = k; break; }
          }
        }
        if (key) {
          if (tab.dataset.dycCmTab !== key) tab.dataset.dycCmTab = key;
        }
        else if (tab.hasAttribute('data-dyc-cm-tab')) tab.removeAttribute('data-dyc-cm-tab');
      }
    }
    // 已经不在任何 tablist 里的旧标记（换视频后节点被复用到别处）要摘掉，
    // 否则会把无关元素一直藏起来。
    for (const el of document.querySelectorAll('[data-dyc-cm-tab]')) {
      if (el.getAttribute('data-dyc-cm-tab') === 'cmall') continue;
      if (!el.closest('[role="tablist"]')) el.removeAttribute('data-dyc-cm-tab');
    }
    // 「全部评论(N)」标题行：不在 tablist 里（实测是列表上方独立一行），按文案标记。
    // 只在评论面板存在时做，避免每秒全文档扫一遍。
    const list = document.querySelector('[data-e2e="comment-list"]');
    document.querySelectorAll('[data-dyc-cm-tab="cmall"]').forEach(el => {
      if (!list || !list.contains(el)) el.removeAttribute('data-dyc-cm-tab');
    });
    if (list && uh.cmall && !document.querySelector('[data-dyc-cm-tab="cmall"]')) {
      const host = list.parentElement;
      if (host) {
        for (const el of host.querySelectorAll('div,span')) {
          if (el.hasAttribute('data-dyc-cm-tab')) continue;
          const t = String(el.textContent || '').trim();
          if (!/^全部评论/.test(t) || t.length > 20) continue;
          const r = el.getBoundingClientRect();
          if (r.width < 40 || r.height < 8) continue;
          // 只收拢到"同一行"的那一层：顶部整个 header 里还含着「大家都在搜」，
          // 收高一层就会把热搜条一起藏掉（真机踩过）。高度超过一行就停。
          let box = el;
          for (let i = 0; i < 2; i++) {
            const p = box.parentElement;
            if (!p || p === host) break;
            const pr = p.getBoundingClientRect();
            if (pr.height > 44) break;
            if (pr.width > r.width * 4) break;
            if (String(p.textContent || '').trim() !== t) break;
            box = p;
          }
          box.setAttribute('data-dyc-cm-tab', 'cmall');
          break;
        }
      }
    }
    html.classList.toggle('dyc-cm-allhidden', CM_KEYS.every(k => uh[k] === true));
  }
  D.syncCommentTop = syncCommentTop;

  function syncRailHeight() {
    const rail = document.querySelector('div:has(> div > [data-e2e="video-player-digg"])');
    if (!rail) return;
    const uh = D.settings.uiHide || {};
    markRailItems(rail, uh);
    // 隐藏哪一项，剩余项就自然重排、整条向下贴底（抖音原生布局就是这样）。
    // 之前用 min-height 顶住原高度 + 垂直居中，隐藏越多上面空得越多，看起来
    // 整条停在半空；现在把这两条内联一起清掉，让容器跟着内容收缩。
    if (rail.style.minHeight) rail.style.minHeight = '';
    if (rail.style.justifyContent) rail.style.justifyContent = '';
    if (rail.dataset.dycBaseH) delete rail.dataset.dycBaseH;
    shiftRail(rail);
  }
  D.syncRailHeight = syncRailHeight;

  // 关闭控制条后，右侧互动栏跟着左下文案一起下沉 48px（原控制条高度），
  // 填上腾出来的底部空间。互动栏本身是 static，真正贴底的是它外面那层
  // absolute（实测 bottom: 60px），所以改定位层的 bottom，并记住原值以便还原。
  function shiftRail(rail) {
    const on = !!(D.settings.uiHide && D.settings.uiHide.controls === true);
    if (!on && !document.querySelector('[data-dyc-base-bottom]')) return;
    let host = null;
    let p = rail;
    for (let i = 0; i < 6 && p && p !== document.body; i++, p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (cs.position === 'absolute' || cs.position === 'fixed') { host = p; break; }
    }
    // 抖音换视频会重建节点：把不属于当前这条的旧偏移还原
    document.querySelectorAll('[data-dyc-base-bottom]').forEach(el => {
      if (el !== host || !on) {
        el.style.bottom = '';
        delete el.dataset.dycBaseBottom;
      }
    });
    if (!host) return;
    if (!on) return;
    if (!host.dataset.dycBaseBottom) {
      const cur = getComputedStyle(host).bottom;
      if (!cur || cur === 'auto' || isNaN(parseFloat(cur))) return;
      host.dataset.dycBaseBottom = cur;
    }
    const b = parseFloat(host.dataset.dycBaseBottom);
    if (!isNaN(b)) host.style.bottom = Math.max(0, Math.round(b - 48)) + 'px';
  }

  function apply() {
    // 页面元素开关：只在 html 上挂 dyc-h-<key>，具体隐藏规则全在 content.css 里。
    // 不碰 DOM 结构、不拦事件，所以播放 / 切条 / 评论等能力不受影响。
    const uh = D.settings.uiHide || {};
    for (const k of Object.keys(uh)) {
      html.classList.toggle('dyc-h-' + k, uh[k] === true);
    }
    syncWraps();
    syncCommentTop();
    syncRailHeight();
    html.classList.toggle('dyc-fit-on-comment', D.settings.fitOnComment);
    const keep = D.settings.nav.keep || [];
    const navHidden = D.settings.nav.mode === 'hide' ||
      (D.settings.nav.mode === 'custom' && !keep.length);
    html.classList.toggle('dyc-nav-hidden', navHidden);
    // 自定义保留 / 保持原样保持抖音原生宽度：向右补满会把互动栏推到视口右缘、
    // 压住原生的上下切换箭头，所以不再加宽。
    // 模块可能还没加载（脚本按顺序注入，storage 回调是异步的），逐个判空
    if (D.nav) D.nav.apply();
    if (D.header) D.header.applySettings();
    if (D.overlay) D.overlay.applySettings();
    if (D.progress) D.progress.applySettings();
    D.syncPlaybackSettings?.();
    D.ambient?.sync();
    if (D.quality) D.quality.applySettings();
    if (D.filter) D.filter.applySettings();
    if (D.live) D.live.apply();
  }
  D.applySettings = apply;

  function load(raw) {
    D.settings = normalize(raw);
    D.settingsReady = true;
    apply();
    D.log('settings: 已应用', D.settings);
  }

  try {
    if (chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.get({ settings: DEFAULTS }, res => {
        if (chrome.runtime.lastError) {
          D.log('settings: 读取失败，使用默认值', chrome.runtime.lastError.message);
          load(DEFAULTS);
          return;
        }
        load(res && res.settings);
      });
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'sync' || !changes.settings) return;
        load(changes.settings.newValue);
      });
    } else {
      load(DEFAULTS);
    }
  } catch (e) {
    D.log('settings: storage 不可用，使用默认值', e && e.message);
    load(DEFAULTS);
  }

  // popup 通过 tabs.sendMessage 查询当前页面状态 / 取走判定诊断日志
  try {
    chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
      if (!msg) return;
      if (msg.type === 'dyc:get-diag') {
        sendResponse({
          version: D.VER,
          diag: D.filter && D.filter.diag ? D.filter.diag() : []
        });
        return;
      }
      if (msg.type !== 'dyc:get-state') return;
      sendResponse({
        version: D.VER,
        settings: D.settings,
        navItems: D.nav ? D.nav.labels() : [],
        headerItems: D.header ? D.header.labels() : [],
        page: location.pathname
      });
    });
  } catch (e) { /* 扩展上下文失效时忽略 */ }
})();



  /* ---------- js/rules.js ---------- */
/* 手动屏蔽规则库（第 2 项）
 *
 * 为什么需要：品牌二创 / 原生广告这类内容，抖音自己不打广告标、没有购物车、没有预约按钮，
 * 纯语义规则去判必然误伤（比如"#原神创作者激励计划"下大量优质二创会被一起跳掉）。
 * 手动标记是唯一零误伤的路径，而且样本会越攒越准。
 *
 * 交互：在看视频时按 Alt + Shift + X
 *   - 第一次：把当前视频的「话题集合 + 作者 ID」写进本地规则库，并立刻跳过这条；
 *   - 再按一次（话题/作者已在库里）：取消屏蔽。
 *   - 右下角有一个 2 秒的提示，避免"按了没反应"。
 *
 * 存储：chrome.storage.local（不占 sync 配额，样本多也不会超限）；改动通过 onChanged 实时生效。
 */
(() => {
  'use strict';
  const D = window.__DYC;
  if (!D) return;

  const KEY = 'dycBlockRules';
  const MAX = 200;
  let rules = { topics: [], authors: [], keywords: [] };

  const norm = s => String(s || '').replace(/\s+/g, '').trim();
  const uniq = arr => Array.from(new Set(arr.filter(Boolean)));

  // 统一解析存储内容：topics 是话题（配 # 前缀匹配），keywords 是文案关键词（子串匹配），
  // authors 是作者 ID。旧版本只有 topics / authors，缺 keywords 时按空数组处理。
  function parse(r) {
    const str = v => (Array.isArray(v) ? v.filter(s => typeof s === 'string' && s).slice(0, MAX) : []);
    return {
      topics: str(r.topics),
      authors: str(r.authors),
      keywords: str(r.keywords)
    };
  }

  function load() {
    try {
      chrome.storage.local.get(KEY, obj => {
        const r = obj && obj[KEY];
        if (!r || typeof r !== 'object') return;
        rules = parse(r);
      });
    } catch (e) { /* 忽略 */ }
  }

  function save() {
    try { chrome.storage.local.set({ [KEY]: rules }); } catch (e) { /* 忽略 */ }
  }

  function cardOf(video) {
    if (!video) return null;
    return D.feedCard(video);
  }

  function descOf(card) {
    return card ? card.querySelector('.video-info-detail, [data-e2e*="video-desc"], [data-e2e*="video-info"]') : null;
  }

  function topicsOf(card) {
    const el = descOf(card);
    const text = D.textOf(el || card);
    const out = [];
    const re = /#([^#，,。.!！?？\s]{1,24})/g;
    let m;
    while ((m = re.exec(text))) out.push(norm(m[1]));
    return uniq(out).slice(0, 12);
  }

  function authorOf(card) {
    if (!card) return '';
    const a = card.querySelector('a[href*="/user/"]');
    if (a) {
      const href = a.getAttribute('href') || '';
      const m = /\/user\/([A-Za-z0-9_-]{10,})/.exec(href);
      if (m) return m[1];
    }
    const nick = card.querySelector('[data-e2e="feed-video-nickname"]');
    return nick ? norm(D.textOf(nick)).replace(/^@/, '') : '';
  }

  function infoOf(video) {
    const card = cardOf(video);
    if (!card) return null;
    return { card, topics: topicsOf(card), author: authorOf(card) };
  }

  // 命中返回原因字符串（供 filter 当作强信号），否则空串
  function match(card) {
    if (!card) return '';
    if (!rules.topics.length && !rules.authors.length && !rules.keywords.length) return '';
    const desc = descOf(card);
    const text = D.textOf(desc || card);
    for (const t of rules.topics) {
      if (t && text.indexOf('#' + t) >= 0) return '手动屏蔽(话题#' + t + ')';
    }
    // 文案关键词：出现在标题 / 描述 / 话题文本里就命中，不要求带 #
    for (const k of rules.keywords) {
      if (k && text.indexOf(k) >= 0) return '手动屏蔽(关键词:' + k + ')';
    }
    const author = authorOf(card);
    if (author && rules.authors.indexOf(author) >= 0) return '手动屏蔽(作者)';
    return '';
  }

  function toast(msg) {
    try {
      let el = document.getElementById('dyc-rule-toast');
      if (!el) {
        el = document.createElement('div');
        el.id = 'dyc-rule-toast';
        el.style.cssText = 'position:fixed;right:24px;bottom:88px;z-index:2147483000;' +
          'padding:9px 13px;border-radius:8px;background:rgba(0,0,0,.84);color:#fff;' +
          'font-size:13px;line-height:1.45;max-width:340px;box-shadow:0 6px 18px rgba(0,0,0,.38);' +
          'transition:opacity .18s ease;opacity:0;pointer-events:none';
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.style.opacity = '1';
      clearTimeout(el._dycT);
      el._dycT = setTimeout(() => { el.style.opacity = '0'; }, 2200);
    } catch (e) { /* 忽略 */ }
  }

  function toggle() {
    const v = D.playingVideo();
    const info = infoOf(v);
    if (!info) { toast('没找到当前视频，先刷到视频再按'); return; }

    const dupTopics = info.topics.filter(t => rules.topics.indexOf(t) >= 0);
    const dupAuthor = !!info.author && rules.authors.indexOf(info.author) >= 0;

    if (dupTopics.length || dupAuthor) {
      rules.topics = rules.topics.filter(t => dupTopics.indexOf(t) < 0);
      rules.authors = rules.authors.filter(a => a !== info.author);
      save();
      toast('已取消屏蔽：' + (dupTopics.length ? '#' + dupTopics.join(' #') : '') +
        (dupAuthor ? ' @' + info.author : ''));
      return;
    }

    if (info.topics.length) rules.topics = uniq(rules.topics.concat(info.topics)).slice(-MAX);
    if (info.author) rules.authors = uniq(rules.authors.concat([info.author])).slice(-MAX);
    save();

    const parts = [];
    if (info.topics.length) parts.push('话题 #' + info.topics.slice(0, 3).join(' #'));
    if (info.author) parts.push('作者 @' + info.author);
    toast('已屏蔽 ' + (parts.join('、') || '（这条没有话题，按作者屏蔽）') +
      '，之后自动跳过；再按 Alt+Shift+X 可取消');

    // 立刻把当前这条切走（走 filter 的强信号路径，暂停状态也能跳）。
    // 用 forceCheck：这条视频的判定窗口可能已经用满，checkAd 会被窗口挡住。
    if (D.filter && D.filter.forceCheck) D.filter.forceCheck(v);
    else if (D.filter && D.filter.checkAd) setTimeout(() => D.filter.checkAd(v), 0);
  }

  window.addEventListener('keydown', e => {
    if (!e.altKey || !e.shiftKey || e.key.toLowerCase() !== 'x') return;
    if (!D.route || !D.route.feed) return;
    e.preventDefault();
    toggle();
  }, { passive: false });

  try {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local' || !changes[KEY]) return;
      const r = changes[KEY].newValue;
      if (!r || typeof r !== 'object') { rules = { topics: [], authors: [], keywords: [] }; return; }
      rules = parse(r);
    });
  } catch (e) { /* 忽略 */ }

  load();

  D.rules = {
    match,
    toggle,
    infoOf,
    toast,
    get: () => rules
  };
})();



  /* ---------- js/nav.js ---------- */
/* 左侧导航：整条隐藏 / 逐项保留 / 保持原样
 *
 * 抖音左侧导航（2026-10 实测）：
 *   <div id="douyin-navigation">
 *     <a>logo</a>
 *     <div>
 *       <div class="…">
 *         <div class="kCzNsmN5">                 <!-- 行容器，带 2px 上边距 -->
 *           <div class="tab-user_self …">        <!-- 每个入口都有 tab-* 语义类 -->
 *             <a href="/user/self">我的</a>
 *           </div>
 *         </div>
 *         …
 *         <footer>…备案 / 协议链接…</footer>       <!-- 也在 #douyin-navigation 里 -->
 *       </div>
 *     </div>
 *   </div>
 * 所以不能直接扫所有 <a>：页脚链接会被当成导航项。这里只认被 tab-* 包裹的链接，
 * 隐藏时向上找到"只含这一个入口"的行容器，连 margin 一起消掉。
 */
(() => {
  'use strict';
  const D = window.__DYC;
  if (!D) return;

  const NAV_SEL = '#douyin-navigation';
  const LINK_SEL = 'a, [role="link"]';
  const TAB_RE = /(^|\s)tab-[A-Za-z0-9_-]+(\s|$)/;
  const HIDE_ATTR = 'data-dyc-nav-hide';
  // 「AI 抖音」入口：不跟导航模式走，任何模式下都强制隐藏。
  // clean() 已经压掉空格，所以 "AI 抖音" / "AI抖音" 都会归一成 "AI抖音"。
  const FORCE_ATTR = 'data-dyc-nav-force';
  // 前缀匹配：直播站的 aria-label 可能带后缀（如「AI抖音搜索」）
  const FORCE_RE = /^ai抖音/i;

  let mo = null;
  let raf = 0;
  let retries = 0;
  let retryTimer = 0;
  let lastNav = null;        // 上一次 apply 时的导航节点：页面重建侧边栏后要能自愈

  const navOf = () => document.querySelector(NAV_SEL);

  // 抽屉模式：侧栏整体不收进 DOM，只在最左侧留一条透明热区（12px 宽）。
  // 鼠标移到热区上时 CSS 用 :has() 把侧栏滑出来，移开自动缩回。
  // 热区必须是真实元素——伪元素没法控制兄弟节点，而侧栏和热区不是同一个父层。
  function ensureZone(need) {
    const cur = document.querySelector('.dyc-nav-zone');
    if (need && !cur) {
      const z = document.createElement('div');
      z.className = 'dyc-nav-zone';
      document.body.appendChild(z);
    } else if (!need && cur) {
      cur.remove();
    }
  }

  // 自定义模式下"一个都不保留"等价于整条隐藏；其他模式不受 keep 影响
  function fullHidden() {
    const s = D.settings.nav;
    return s.mode === 'hide' || (s.mode === 'custom' && !(s.keep || []).length);
  }

  function clean(s) {
    return String(s || '')
      .replace(/\s+/g, '')
      .replace(/[0-9]+$/, '')       // "直播 3" 这类角标
      .slice(0, 12);
  }

  function labelOf(el) {
    const attr = clean(el.getAttribute('aria-label') || el.getAttribute('title') || '');
    return attr || clean(D.textOf(el));
  }

  // 从链接向上找 tab-* 包裹层；页脚链接没有这一层
  function tabWrapOf(el, nav) {
    let node = el.parentElement;
    for (let i = 0; i < 5 && node && node !== nav; i++, node = node.parentElement) {
      const cls = typeof node.className === 'string' ? node.className : '';
      if (TAB_RE.test(cls)) return node;
    }
    // 兜底：直播站（live.douyin.com）的导航项没有 tab-* 类名，
    // 退回"从链接向上找第一个只包含这一个链接的容器"，让逐项保留在那边也能工作。
    node = el.parentElement;
    for (let i = 0; i < 4 && node && node !== nav; i++, node = node.parentElement) {
      if (node.querySelectorAll(LINK_SEL).length === 1) return node;
    }
    return null;
  }

  // 行容器：从 tab-* 向上，只要父层里仍然只有这一个入口就继续爬
  function rowOf(tabWrap, nav) {
    let node = tabWrap;
    while (node.parentElement && node.parentElement !== nav) {
      const p = node.parentElement;
      if (p.querySelectorAll(LINK_SEL).length > 1) break;
      node = p;
    }
    return node;
  }

  // 当前导航入口（不要求可见：整条隐藏时 popup 仍然要列出它们）
  function rows() {
    const nav = navOf();
    if (!nav) return [];
    const out = [];
    const seen = new Set();
    let n = 0;
    for (const el of nav.querySelectorAll(LINK_SEL)) {
      if (++n > 40) break;
      const wrap = tabWrapOf(el, nav);
      if (!wrap) continue;
      const label = labelOf(el);
      if (!label || seen.has(label)) continue;
      seen.add(label);
      const cls = typeof wrap.className === 'string' ? wrap.className : '';
      // 页脚（备案 / 广告投放 / 用户协议 …）也全是 <a>，会被下面的兜底推导误当成导航项。
      // 真导航入口一定带 tab-* 语义类，据此区分，面板才不会被二十多条页脚链接淹没。
      out.push({
        label, el, wrap, row: rowOf(wrap, nav),
        footer: !!el.closest('footer'),
        viaTab: TAB_RE.test(cls)
      });
    }
    return out;
  }

  function clearMarks() {
    document.querySelectorAll('[' + HIDE_ATTR + ']').forEach(el => el.removeAttribute(HIDE_ATTR));
  }

  function clearForced() {
    document.querySelectorAll('[' + FORCE_ATTR + ']').forEach(el => el.removeAttribute(FORCE_ATTR));
  }

  const isForced = label => FORCE_RE.test(String(label || ''));

  // 保留项匹配放宽为"包含"：不同页面的侧边栏文案会变（我的 / 我的作品、直播 / 正在直播），
  // 精确相等会导致"保留项一个都找不到"，进而触发旧的整条放弃逻辑 ——
  // 表现就是切换侧边栏后导航全部又冒出来。
  function keepMatch(label, keep) {
    if (!label) return false;
    for (const k of keep) {
      if (!k) continue;
      if (label === k) return true;
      if (label.length >= 2 && label.indexOf(k) >= 0) return true;
      if (k.length >= 2 && k.indexOf(label) >= 0) return true;
    }
    return false;
  }

  // 优先隐藏整行（连行间距一起收掉）；结构变动、没有 tab-* 包裹时按文案兜底。
  function hideForced() {
    const nav = navOf();
    if (!nav) return;

    for (const it of rows()) {
      if (isForced(it.label)) it.row.setAttribute(FORCE_ATTR, '');
    }

    let n = 0;
    for (const el of nav.querySelectorAll(LINK_SEL)) {
      if (++n > 60) break;
      if (!isForced(labelOf(el))) continue;
      let node = el.parentElement;
      let best = el;
      for (let i = 0; i < 5 && node && node !== nav; i++, node = node.parentElement) {
        const r = node.getBoundingClientRect();
        if (r.width > 0 && r.width < 260 && r.height < 80) best = node;
        else break;
      }
      best.setAttribute(FORCE_ATTR, '');
    }
  }

  // 文案直配兜底：不依赖 tab-* 与行容器推导，只按链接的可读文案决定隐藏。
  // 用于直播站这类导航层级不同的页面；保留项命中时不会误伤（只隐藏没被保留的入口）。
  function hideByText(nav, keep) {
    let n = 0;
    let hid = 0;
    for (const a of nav.querySelectorAll(LINK_SEL)) {
      if (++n > 60) break;
      const label = labelOf(a);
      if (!label) continue;
      if (keepMatch(label, keep) || isForced(label)) continue;
      let node = a;
      let best = a;
      for (let i = 0; i < 4 && node && node !== nav; i++, node = node.parentElement) {
        if (node.querySelectorAll(LINK_SEL).length > 1) break;
        best = node;
      }
      best.setAttribute(HIDE_ATTR, '');
      hid++;
    }
    return hid;
  }

  // 侧栏底部的工具条（设置 / 反馈 / 下载 / 客服 等 4 个纯图标按钮）。
  // 真机结构：一个 div 里并排 4 个「只含 svg、没有文字」的 32×32 子项，最左边是设置。
  // 它们不是链接，没有 tab-* 包裹，所以 rows() 扫不到；这里按 DOM 结构定位，
  // 不依赖 rect —— 整条隐藏（display:none）时规格尺寸全为 0，仍然能找出来。
  function bottomBar(nav) {
    let best = null;
    let n = 0;
    for (const el of nav.querySelectorAll('div')) {
      if (++n > 3000) break;
      let same = 0;
      for (const child of el.children) {
        if (child.tagName !== 'DIV') continue;
        if (!child.querySelector('svg')) continue;
        if (String(child.textContent || '').trim()) continue;
        same++;
      }
      if (same >= 3) best = el;
    }
    return best;
  }

  // 「设置」这一项在自定义保留里的落点：保留时把它所在的工具条一起保住，
  // 不保留时只藏按钮本身（其余三个跟随，视觉上整条一起消失）。
  function applySettingsBtn(nav, keep) {
    const bar = bottomBar(nav);
    if (!bar) return;
    const btn = bar.firstElementChild;
    if (!btn) return;
    if (!keepMatch('设置', keep)) {
      btn.setAttribute(HIDE_ATTR, '');
      return;
    }
    // 从按钮往上一直清到"再往上就是导航主体"为止。
    // 实测工具条外面还套了 WYX6tGGi / AgPyOphm / pace-island 三层，
    // 固定层数会漏（第一版只清 3 层，pace-island 上的标记没清掉，按钮仍然不可见）。
    let node = btn;
    for (let i = 0; i < 8 && node && node !== nav; i++, node = node.parentElement) {
      node.removeAttribute(HIDE_ATTR);
      const p = node.parentElement;
      if (!p || p === nav) break;
      if (p.querySelectorAll(LINK_SEL).length > 1) break;
    }
    // 工具条和备案号（京ICP 备…）共用一个外层容器，上面把外层标记清掉后
    // 备案号会跟着露出来，这里把它重新收掉，只留工具条。
    const host = bar.parentElement;
    if (host && host !== nav) {
      for (const sib of host.children) {
        if (sib === bar || sib.contains(bar) || bar.contains(sib)) continue;
        sib.setAttribute(HIDE_ATTR, '');
      }
    }
  }

  // 抽屉保留原有结构和氛围画布，只过滤入口及底部两块内容。
  function filterDrawer(nav) {
    const selected = D.settings.nav.drawerKeep;
    if (!selected) return;
    const keep = new Set(selected);
    const summary = nav.querySelector('[data-e2e="nav-compliance-summary"]');
    const bar = summary?.nextElementSibling || bottomBar(nav);
    const all = rows().filter(it => !it.footer && !summary?.contains(it.el));
    const tabs = all.filter(it => it.viaTab);
    for (const it of tabs.length ? tabs : all) {
      it.row.toggleAttribute(HIDE_ATTR, !keepMatch(it.label, keep));
    }
    // 原站用空 div 分隔各组，避免隐藏整组后留下首尾或连续分隔线。
    const tabRows = new Set(tabs.map(it => it.row));
    for (const parent of new Set(tabs.map(it => it.row.parentElement))) {
      let seen = false, divider;
      for (const child of parent.children) {
        if (tabRows.has(child)) {
          if (child.hasAttribute(HIDE_ATTR) || child.hasAttribute(FORCE_ATTR)) continue;
          if (seen && divider) divider.removeAttribute(HIDE_ATTR);
          seen = true;
          divider = null;
        } else if (child.matches('div:empty') && tabRows.has(child.previousElementSibling) &&
            tabRows.has(child.nextElementSibling)) {
          child.setAttribute(HIDE_ATTR, '');
          divider = child;
        }
      }
    }
    summary?.toggleAttribute(HIDE_ATTR, !keep.has('备案信息'));
    bar?.toggleAttribute(HIDE_ATTR, !keep.has('底部工具栏'));
    nav.querySelectorAll('footer').forEach(el => el.toggleAttribute(HIDE_ATTR, !keep.has('备案信息')));
  }

  function hideItems() {
    const nav = navOf();
    if (!nav || D.settings.nav.mode !== 'custom' || fullHidden()) return;

    // AI 抖音这类强制隐藏项不允许被"保留"，否则会留下一条空行
    const keep = new Set((D.settings.nav.keep || []).filter(l => !isForced(l)));
    const list = rows();

    // rows() 认不出结构时（直播站 live.douyin.com 的导航层级不同）退回"按文案直配"：
    // 直接遍历链接，按可读文案判断保留/隐藏，不再依赖 tab-* 包裹层与行容器推导。
    if (!list.length) {
      if (!keep.size) { hideByText(nav, keep); applySettingsBtn(nav, keep); return; }
      const hit = hideByText(nav, keep);
      if (hit) D.log('nav: 退回文案匹配隐藏', hit, '项');
      applySettingsBtn(nav, keep);
      return;
    }

    // 保底：设置里勾选的入口一个都没命中时，不能整条清空（不同页面侧边栏项不同），
    // 但也不能像旧版那样直接放弃 —— 那正是"切换侧边栏后全部又出现"的原因。
    // 现在改为保留第一项（通常是「精选」），隐藏其余。
    if (keep.size && !list.some(it => keepMatch(it.label, keep))) {
      clearMarks();
      const first = list[0];
      for (const it of list) {
        if (it.row !== first.row) it.row.setAttribute(HIDE_ATTR, '');
      }
      D.log('nav: 保留项缺失，保底保留第一项并隐藏其余');
      applySettingsBtn(nav, keep);
      return;
    }

    clearMarks();

    // 侧栏底部是备案 / 协议页脚（京ICP 备xxxx号），跟导航板块无关：
    // 逐项保留时一律收掉，不用等它被"非保留分支"的规则顺带隐藏。
    nav.querySelectorAll('footer').forEach(el => el.setAttribute(HIDE_ATTR, ''));

    // 1) 未保留的入口行
    const keepRows = [];
    for (const it of list) {
      if (keepMatch(it.label, keep)) keepRows.push(it.row);
      else it.row.setAttribute(HIDE_ATTR, '');
    }
    if (!keepRows.length) return;

    // 2) 从每个保留行向上，隐藏"不含保留入口"的兄弟分支。
    //    导航里除了功能入口，还塞了「下载 APP」推广和备案 / 协议页脚；
    //    逐项保留时如果只藏按钮，侧栏仍会被这些内容占满。
    for (const row of keepRows) {
      let cur = row;
      while (cur && cur.parentElement && cur.parentElement !== nav) {
        const p = cur.parentElement;
        for (const sib of p.children) {
          if (sib === cur || sib.matches('canvas.dyc-ambient-layer')) continue;
          if (keepRows.some(k => sib.contains(k))) continue;
          sib.setAttribute(HIDE_ATTR, '');
        }
        cur = p;
      }
    }

    // 3) 顶层：保留 logo 和包含保留入口的分支，其余（推广 / 页脚）隐藏
    for (const sib of nav.children) {
      if (sib.matches('canvas.dyc-ambient-layer')) continue;
      if (sib === nav.firstElementChild && sib.tagName === 'A') continue;  // 左上角 logo
      if (sib.tagName === 'A' && !D.textOf(sib)) continue;
      if (keepRows.some(k => sib.contains(k))) continue;
      sib.setAttribute(HIDE_ATTR, '');
    }

    applySettingsBtn(nav, keep);
    D.log('nav: 逐项保留', Array.from(keep).join('/'), '，其余入口与侧栏内容已隐藏');
  }

  function watch() {
    if (mo) { mo.disconnect(); mo = null; }
    // 整条隐藏时没必要观察；custom 与 off 模式都要盯着导航重渲染，
    // 前者维持逐项保留，后者只维持「AI 抖音」的强制隐藏。
    if (!D.settings || fullHidden()) return;
    const nav = navOf();
    if (!nav) return;
    mo = new MutationObserver(() => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (D.settings.nav.mode === 'drawer') filterDrawer(nav);
        if (D.settings.nav.mode === 'custom' && !fullHidden()) hideItems();
        hideForced();
      });
    });
    // 只观察导航容器的子节点变化；我们只改属性，不会触发自己
    mo.observe(nav, { childList: true, subtree: true });
  }

  function retryLater() {
    // 直播站（live.douyin.com）首屏渲染比信息流慢，导航可能十几秒后才出现；
    // 原来 6 次（6 秒）就放弃，导致"到了直播页精简失效"。放宽到 12 次。
    if (retries >= 12 || retryTimer || fullHidden()) return;
    retries++;
    retryTimer = setTimeout(() => {
      retryTimer = 0;
      if (fullHidden()) return;
      if (navOf()) D.nav.apply();
      else retryLater();
    }, 1000);
  }

  D.nav = {
    apply() {
      const nav = navOf();
      lastNav = nav;
      // 导航精简是全站生效的（我的 / 收藏 / 搜索 / 详情页都保持一致），
      // 不再要求 html.dyc-feed —— 只在刷视频页面生效会表现为"换个页面侧栏又出来了"。
      const hidden = fullHidden();
      const drawer = D.settings.nav.mode === 'drawer';
      // 覆盖式抽屉依赖侧栏的原始位置 / 宽度 / 背景色，必须在加 class（侧栏变 fixed）
      // 之前量。量到的值写进 CSS 变量，页面重建侧栏后重新量一次即可自愈。
      if (drawer && nav) {
        const r = nav.getBoundingClientRect();
        const cs = getComputedStyle(nav);
        const root = document.documentElement;
        if (r.width > 60) root.style.setProperty('--dyc-nav-w', Math.round(r.width) + 'px');
        if (r.top > 0) root.style.setProperty('--dyc-nav-top', Math.round(r.top) + 'px');
        if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') {
          root.style.setProperty('--dyc-nav-bg', cs.backgroundColor);
        }
      }
      document.documentElement.classList.toggle('dyc-nav-hidden', hidden);
      document.documentElement.classList.toggle('dyc-nav-drawer', drawer);
      ensureZone(drawer);
      clearMarks();
      hideForced();

      if (nav) {
        retries = 0;
        if (drawer) filterDrawer(nav);
        if (D.settings.nav.mode === 'custom' && !hidden) hideItems();
      } else if (!hidden) {
        retryLater();
      }
      watch();
      D.log('nav: 模式=' + D.settings.nav.mode,
        '保留=' + ((D.settings.nav.keep || []).join('/') || '无'),
        'AI抖音=强制隐藏');

      // 调试探针：外部（CDP / 控制台）不用进隔离世界也能看到 nav 的实际执行情况，
      // 定位"直播站精简失效"这类问题时最省事。
      try {
        document.documentElement.setAttribute('data-dyc-nav-state', JSON.stringify({
          nav: !!nav,
          mode: D.settings.nav.mode,
          keep: (D.settings.nav.keep || []).length,
          rows: (function () { try { return rows().length; } catch (e) { return 'err'; } })(),
          hides: document.querySelectorAll('[data-dyc-nav-hide]').length,
          forced: document.querySelectorAll('[data-dyc-nav-force]').length,
          ts: Date.now()
        }));
      } catch (e) { /* 忽略 */ }
    },

    labels() {
      // 只列真正的导航入口：优先取带 tab-* 包裹的项；直播站没有 tab-*，
      // 这时退回"排除 footer"的完整列表。底部工具条的「设置」单独补在最后。
      const all = rows().filter(it => !it.footer);
      const tabs = all.filter(it => it.viaTab);
      const list = tabs.length ? tabs : all;
      const out = list.map(it => it.label).filter(l => !isForced(l));
      // 底部工具条最左边是「设置」，它不是链接、没有 tab-* 包裹，
      // 单独补进候选列表，用户才能在自定义保留里勾选它。
      const nav = navOf();
      if (nav && bottomBar(nav)) out.push('设置');
      return out;
    },

    // 页面重建侧边栏（切换侧边导航、SPA 重渲染）后，旧的 MutationObserver 会失效、
    // 标记也会随节点替换一起消失，表现为"换个侧边栏就又全部出现"。
    // main.js 的 2 秒看门狗会调这里：节点变了或标记没了就重新 apply 一次。
    verify() {
      if (D.settings && fullHidden()) return;
      const nav = navOf();
      if (!nav) return;
      if (nav !== lastNav) { this.apply(); return; }
      if (D.settings && D.settings.nav.mode === 'custom') {
        if (!document.querySelectorAll('[' + HIDE_ATTR + ']').length) this.apply();
      }
    },

    reset() {
      if (mo) { mo.disconnect(); mo = null; }
      clearTimeout(retryTimer);
      retryTimer = 0;
      retries = 0;
      lastNav = null;
      clearMarks();
      clearForced();
      ensureZone(false);
      document.documentElement.classList.remove('dyc-nav-hidden');
      document.documentElement.classList.remove('dyc-nav-drawer');
      const root = document.documentElement;
      root.style.removeProperty('--dyc-nav-top');
      root.style.removeProperty('--dyc-nav-w');
      root.style.removeProperty('--dyc-nav-bg');
    }
  };
})();



  /* ---------- js/overlay.js ---------- */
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



  /* ---------- js/quality.js ---------- */
/* 自动最高清晰度 v1.6.1
 *
 * 实测结构（2026-10 抖音新版播放器，容器从 .xgplayer 更名为 .douyin-player，
 * 组件从 <xg-icon class="xgplayer-playclarity-setting"> 更名为
 * <dy-icon class="douyin-player-playclarity-setting">，内部结构不变）：
 *   <dy-icon class="douyin-player-playclarity-setting">
 *     <div class="gear">
 *       <div class="virtual">                    <!-- 档位常驻 DOM，菜单关闭时也读得到 -->
 *         <div class="item selected">...<span>高清 1080P</span>...</div>
 *         <div class="item">高清 720P</div>
 *         <div class="item">智能</div>
 *       </div>
 *       <div class="btn btnV2" data-popupid="...">高清 1080P</div>
 *     </div>
 *   </dy-icon>
 * 兼容旧版 .xgplayer / .xgplayer-playclarity-setting 选择器。
 *
 * 历次实测要点：
 *   1) 点击用原生 HTMLElement.click()，走 app 自己的事件委托链（合成坐标事件不被接受）；
 *   2) 点击后一律用 <video> 的 videoWidth/videoHeight（真实解码分辨率）复验，不以菜单文字为准；
 *   3) 某档点完分辨率反而变低 = 该档不可用并触发顺延降级，立即点回原档止损；
 *   4) 单条视频只做一轮，不无限点、不抖动；真正实测到 4K 后，本页会话内不再重复切
 *      （避免刷几个视频又突然换一次清晰度）；只有换页 / 关开清晰度 / 改清晰度上限才重置；
 *   5) 4K 换流比低档慢得多，等待期间绝不能转去点别的档（会把换流打断）。
 */
(() => {
  const D = window.__DYC;
  if (!D) return;

  const R4K = 10;              // 4K 的档位分值
  // popup 设置：关闭后不再调度、不再开档位菜单（正在进行的一轮会自行收尾）
  const enabled = () => !D.settings || D.settings.quality !== false;
  let got4K = false;           // 【当前这条视频】已实测到 4K，本轮不再调整
  let ever4K = false;          // 【本页会话】成功切到过 4K：后续视频不再重复切清晰度
  let lastCap = null;          // 上次看到的清晰度上限，用于判断用户是否改了上限
  let timer = 0;
  let running = false;
  let lastRun = 0;             // 上次调度的时刻（节流用）
  let lastDone = 0;            // 上轮评估结束的时刻
  let curVideo = null;
  let job = 0;                 // 每次调度递增，旧任务自动作废
  let pending = false;         // 切换过程中收到的新调度：等这一轮结束再补
  let qGen = -1;               // 上次处理过的视频代次（见 core.js 的 D.gen）
  let maxedGen = -1;           // 已经确认"这条视频已是最高档"的代次，不再重复评估
  let queuedGen = -1;          // 已经为哪个代次排过队（防止同一条视频被反复排队、把排队中的任务作废）
  const dead = new Map();      // 档位文本 -> 冷却截止时间（点过但没生效的档不再反复点）

  const isDead = txt => {
    const t = dead.get(txt);
    return !!t && Date.now() < t;
  };
  const markDead = txt => dead.set(txt, Date.now() + 30000);

  // 实测到 4K：既锁住当前视频，也锁住本页会话，后续视频不再重复开清晰度菜单。
  function mark4K() {
    got4K = true;
    ever4K = true;
  }

  // 以分辨率为准，兼顾中文档位名（D.textOf 会压掉空格，所以只匹配数字和关键字）
  // 注意：数字必须优先于"高清/标清"这类文字判断，否则"高清 720P"会被当成 1080P 同档。
  function rank(t) {
    if (!t) return 0;
    const s = String(t).toUpperCase();
    if (/4K|2160/.test(s)) return 10;
    if (/2K|1440/.test(s)) return 9;
    if (/蓝光|超清/.test(t)) return 8;
    if (/1080/.test(s)) return 7;
    if (/720/.test(s)) return 6;
    if (/540|480/.test(s)) return 5;
    if (/标清/.test(t)) return 4;
    if (/高清/.test(t)) return 7;
    if (/流畅|360/.test(s)) return 3;
    if (/智能|自动|AUTO|SMART/.test(s)) return 1;
    return 0;
  }

  // 档位对应的标称长边。抖音竖屏为主，"720P" 的视频是 720×1280，
  // 所以用 max(videoWidth, videoHeight) 判断比看宽高更稳。
  function nominal(t) {
    const s = String(t).toUpperCase();
    if (/4K|2160/.test(s)) return 3840;
    if (/2K|1440/.test(s)) return 2560;
    if (/1080/.test(s)) return 1920;
    if (/720/.test(s)) return 1280;
    if (/540/.test(s)) return 960;
    if (/480/.test(s)) return 854;
    return 0;                  // 智能/未知档不做分辨率校验
  }

  function actualMax(v) {
    return v ? Math.max(v.videoWidth || 0, v.videoHeight || 0) : 0;
  }

  // 新版播放器容器是 .douyin-player，旧版是 .xgplayer；清晰度组件同理
  const GROUP_SEL = '.xgplayer, .douyin-player';
  const COMP_SEL = '.xgplayer-playclarity-setting, .douyin-player-playclarity-setting';

  function groupOf(v) {
    if (v && v.closest) {
      const vp = v.closest(GROUP_SEL);
      if (vp) {
        const g = vp.querySelector(COMP_SEL);
        if (g) return g;
      }
    }
    // 兜底：页面里可见的清晰度组件中，挑离视频右下角最近的那个
    const all = document.querySelectorAll(COMP_SEL);
    if (!all.length) return null;
    if (!v) return all[0];
    const vr = v.getBoundingClientRect();
    let best = null;
    let bestD = Infinity;
    for (const g of all) {
      const r = g.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) continue;
      const d = Math.abs(r.left - vr.right) + Math.abs(r.bottom - vr.bottom);
      if (d < bestD) { bestD = d; best = g; }
    }
    return best;
  }

  const btnOf = g => (g ? g.querySelector('.gear .btn') || g.querySelector('.btn') : null);
  const itemsOf = g => (g ? Array.from(g.querySelectorAll('.virtual .item')) : []);

  function currentOf(g) {
    const sel = g ? g.querySelector('.virtual .item.selected') : null;
    if (sel) return D.textOf(sel);
    const b = btnOf(g);
    return b ? D.textOf(b) : '';
  }

  // 换弹层里的 item 引用（弹层可能在每次悬停时重建，旧引用会失效）
  function freshItem(g, txt) {
    for (const it of itemsOf(g)) if (D.textOf(it) === txt) return it;
    return null;
  }

  // 用播放器自己的按钮把清晰度菜单点开。
  // 关键：合成 PointerEvent/MouseEvent 一直不被接受，这里改用原生 HTMLElement.click()，
  // 它会生成真正的 click 事件、走 app 自己的事件委托链，和用户用鼠标点一下是同一条路径。
  // 同时仍加 .dyc-open，保证档位节点有真实坐标、不被隐藏样式挡住。
  function openMenu(g) {
    if (!g) return false;
    const b = btnOf(g);
    const v = g.querySelector('.virtual');
    // 先看 app 自己有没有已经把菜单打开（鼠标正好停在按钮上时会这样），
    // 已经打开就不要再点按钮，否则会把它关回去。
    const shown = v
      ? (getComputedStyle(v).display !== 'none' && getComputedStyle(v).visibility !== 'hidden')
      : false;
    g.classList.add('dyc-open');
    if (!b || shown) return !!b;
    try { b.click(); return true; } catch (e) { return false; }
  }

  // 收起：先撤掉强制展开的 class；若 app 的菜单还停留在展开状态，再点一次按钮关掉
  function closeMenu(g) {
    if (!g) return;
    g.classList.remove('dyc-open');
    const v = g.querySelector('.virtual');
    if (!v) return;
    const cs = getComputedStyle(v);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const b = btnOf(g);
    try { if (b) b.click(); } catch (e) { /* 忽略 */ }
  }

  // 直接点档位项：原生 click（不是自己构造的事件对象）
  function press(el) {
    if (!el) return false;
    try { el.click(); return true; } catch (e) { return false; }
  }

  function rowsOf(g) {
    const out = [];
    for (const el of itemsOf(g)) {
      const txt = D.textOf(el);
      const rk = rank(txt);
      if (rk <= 0) continue;
      out.push({
        el, txt, rk,
        nom: nominal(txt),
        selected: el.classList.contains('selected')
      });
    }
    return out;
  }

  function snapshot(g) {
    const rows = rowsOf(g);
    const cur = currentOf(g);
    return {
      rows, cur, curRank: rank(cur),
      sig: cur + '|' + rows.map(r => r.txt + (r.selected ? '*' : '')).join(',')
    };
  }

  // 换片瞬间档位表往往还是上一条的，连续读取到内容稳定为止（约 1.6 秒）
  async function stableSnap(g) {
    let prev = snapshot(g);
    for (let i = 0; i < 4; i++) {
      await D.sleep(400);
      const now = snapshot(g);
      if (now.sig === prev.sig) return now;
      prev = now;
    }
    return prev;
  }

  // 等实测分辨率爬到目标值：每 0.5 秒读一次 videoWidth/videoHeight（纯属性读，没有 DOM 查询）。
  // 只在达标时提前返回，不因中途短暂变低就结束 —— 换流过程中会先落到中间档，
  // 那不是最终结果，以前就是在这里误判并转去点 2K，把 4K 换流打断了。
  async function waitFor(v, nom, maxMs, id) {
    let after = actualMax(v);
    if (nom > 0 && after >= nom * 0.9) return after;
    const wasPlaying = !v.paused;
    for (let t = 0; t < maxMs; t += 500) {
      await D.sleep(500);
      if (id !== job) return actualMax(v);      // 这一轮已被作废（换了新视频）
      after = actualMax(v);
      if (nom > 0 && after >= nom * 0.9) return after;
      if (got4K) return after;
      // 换流期间播放器可能自动暂停，顺手恢复。
      // 但**只恢复"换流导致的暂停"**：判据是还在 seeking / 没缓冲好。
      // 以前只看 wasPlaying（进入循环前的状态），用户中途点了暂停也会被 play() 回来 ——
      // 表现就是"暂停后莫名又开始播"。
      if (D.playbackBlocked?.()) continue;
      if (wasPlaying && v.paused && (v.seeking || v.readyState < 3)) {
        try { await v.play(); } catch (e) { /* 忽略 */ }
      }
    }
    return after;
  }

  // attempt 期间 schedule 只登记不排任务，收尾后再补排一次
  function flushPending() {
    if (!pending) return;
    pending = false;
    if (got4K) return;
    lastRun = 0;
    setTimeout(() => {
      if (!got4K && !running && curVideo) D.quality.schedule(curVideo);
    }, 1200);
  }

  async function attempt(id, gen0) {
    // 早退时必须把排队标记清掉，否则这条视频再也排不上队
    if (id !== job || gen0 !== qGen) return;
    if (!enabled() || running || got4K) { queuedGen = -1; return; }          // 视频已经换了，这一轮作废
    if (!D.route.player) { queuedGen = -1; return; }

    const v = (curVideo instanceof HTMLVideoElement) ? curVideo : D.playingVideo();
    // 刚换视频时清晰度组件可能还停留在上一条的状态，等元数据就绪再看。
    // 以前这里直接 return，视频刚起播（readyState=0）时就永久放弃，
    // 而抖音换片后 emptied/loadedmetadata 只来一次，于是这条视频再也不会调清晰度。
    if (!v || v.readyState < 1) {
      queuedGen = -1;
      setTimeout(() => {
        if (!got4K && !running && curVideo) D.quality.schedule(curVideo);
      }, 1000);
      return D.log('quality: 元数据未就绪，1 秒后重试');
    }

    const g = groupOf(v);
    if (!g) { queuedGen = -1; return D.log('quality: 找不到清晰度组件'); }

    // 用播放器自己的按钮点开菜单（原生 click，走 app 自己的事件链），
    // 档位节点由 app 自己渲染；只点一次，重复点会把已经打开的菜单又关回去。
    openMenu(g);
    for (let i = 0; i < 6 && !itemsOf(g).length; i++) {
      await D.sleep(250);
      if (id !== job) { closeMenu(g); return; }
    }
    if (!itemsOf(g).length) {
      closeMenu(g);
      queuedGen = -1;
      // 档位表可能还没请求回来：1.5 秒后再排一次，别像上一版那样一次失败就彻底不管
      setTimeout(() => { if (id === job && !got4K && !running && v.isConnected) D.quality.schedule(v); }, 1500);
      return D.log('quality: 档位列表还没建好（按钮点了但没渲染出档位）');
    }
    D.log('quality: 档位节点', itemsOf(g).length, '个');

    // 弹层从这里一直保持展开到 finally，中途绝不收起：
    // 收起会触发抖音卸载 .virtual 里的档位节点，之后再点按钮时已经完全找不到 item。
    const s = await stableSnap(g);
    if (id !== job) { closeMenu(g); return; }
    if (got4K) { closeMenu(g); queuedGen = -1; return; }

    // 清晰度上限：面板可选「最高 / 1080P / 720P」，默认最高。
    // 上限不仅限制我们往上切，也用于把已经更高的画质主动降下来——
    // 选 1080 的人要的就是避免 4K 换流带来的卡顿。
    const LIMIT = { max: 99, '1080': 7, '720': 6 };
    const capKey = (D.settings && D.settings.qualityCap) || 'max';
    const capRk = LIMIT[capKey] || 99;

    const sorted = s.rows.slice().sort((a, b) => b.rk - a.rk);
    let rows = sorted.filter(r => r.rk <= capRk);
    if (!rows.length) rows = sorted.slice(0, 1);   // 只有超限档时退回最高档，保证能播
    if (!rows.length) { closeMenu(g); queuedGen = -1; return D.log('quality: 没读到任何档位'); }

    const before = actualMax(v);
    const top = rows[0];
    const overCap = capRk < 99 && top.nom > 0 && before > top.nom * 1.4;
    D.log('quality: 当前=' + (s.cur || '未知'), '实测=' + before + 'p',
      '目标档=' + top.txt, overCap ? '(超上限，待降档)' : '');

    // 实测分辨率已经到目标档的标称值：不需要动作
    if (top.nom > 0 && before >= top.nom * 0.9 && !overCap) {
      maxedGen = gen0;                 // 这条视频到此为止，后续 emptied 不再重开菜单
      if (top.rk >= R4K) {
        mark4K();
        D.log('quality: 实测已是 4K(' + before + ')，本页后续不再重复切清晰度');
      } else {
        D.log('quality: 实测已是该视频最高档(' + before + ')，等下一条');
      }
      closeMenu(g);
      lastDone = Date.now();
      queuedGen = -1;
      return;
    }

    // 一条视频只点最高档一次，然后耐心等它换流完成。
    // 关键教训：4K 换流比 2K 慢得多，以前等 2.6 秒就判失败再去点 2K，
    // 反而把正在进行的 4K 换流打断，结果永远停在 2K。
    // 另一个更隐蔽的坑：换流会改 <video>.src，看门狗的"换视频"判断会因此触发
    // 新的 schedule 并把本轮任务号作废。现在 attempt 期间 schedule 只登记不排任务。
    running = true;
    try {
      // 菜单显示的当前档已经是最高的：说明选择已生效，只是在换流。
      // 这时再点一次会把换流打回去，所以只等、不点。
      if (s.curRank >= top.rk && !isDead(top.txt)) {
        const budget = top.rk >= R4K ? 15000 : 8000;
        D.log('quality: 菜单已是', s.cur, '，等换流（最多', budget / 1000, '秒）');
        const after = await waitFor(v, top.nom, budget, id);
        if (id !== job) return;
        if (top.nom > 0 && after >= top.nom * 0.9) {
          maxedGen = gen0;
          if (after >= 3400) {
            mark4K();
            D.log('quality: 实测已到 4K(' + after + ')，本页后续不再重复切清晰度');
          } else {
            D.log('quality: 实测已到', after + 'p（' + (currentOf(g) || '') + '）');
          }
        } else {
          // 菜单选了却没有对应画面：这条视频没有该档源，记入本条视频的冷却，别循环空等。
          // 实测为 0 说明这一刻还没解码出画面（正在换流），不能据此判定该档不可用。
          if (after > 0) markDead(top.txt);
          D.log('quality: 菜单已是', currentOf(g) || s.cur, '，但实测仍为', after + 'p');
        }
      } else {
        let clicked = 0;
        for (const row of rows) {
          if (got4K || clicked >= 1) break;                        // 只点一次，不链式降级
          if (row.nom > 0 && before >= row.nom * 0.9 && !overCap) continue;  // 这一档实测已经达标
          if (isDead(row.txt)) continue;                            // 这一档在本次视频里试过且失败

          const el = freshItem(g, row.txt);
          if (!el) continue;

          D.log('quality: 点档位', row.txt);
          if (!press(el)) {
            D.log('quality: 档位点击失败，跳过', row.txt);
            continue;
          }
          clicked++;

          const budget = row.rk >= R4K ? 15000 : 8000;
          const after = await waitFor(v, row.nom, budget, id);
          if (id !== job) return;
          const nowCur = currentOf(g);

          // 达标：停手（只有实测到 4K 才整场 stop）
          if (row.nom > 0 && after >= row.nom * 0.9) {
            maxedGen = gen0;
            if (after >= 3400) {
              mark4K();
              D.log('quality: 实测已到 4K(' + after + ')，本页后续不再重复切清晰度');
            } else {
              D.log('quality: 已切到', nowCur || after + 'p', '（实测 ' + after + 'p）');
            }
            break;
          }

          // 菜单仍停在这一档 = 抖音接受了这次选择，只是长视频 4K 换流还没完成
          // （视频越长，换流越慢）。这时绝不能记冷却，交给下一轮继续等。
          if (rank(nowCur) >= row.rk) {
            D.log('quality:', row.txt, '已选中，仍在换流（实测', after + 'p', '），下一轮继续等');
            break;
          }

          // 分辨率变低 = 抖音把这一档顺延到了更低档，立刻点回原档止损
          if (before > 0 && after > 0 && after < before) {
            markDead(row.txt);
            D.log('quality:', row.txt, '不可用并触发降级（' + before + '→' + after + '），立即回滚');
            const back = freshItem(g, s.cur);
            if (back) press(back);
            break;
          }

          // 等够了既没达标也没降级：多见于此视频没有这条源，抖音静默顺延到下一个可用档。
          // 冷却只作用于当前这条视频，换下一条会清空（见 schedule 里的代次判断）。
          // 实测 0p = 还没解码出画面，不记冷却。
          if (after > 0) markDead(row.txt);
          D.log('quality:', row.txt, '未生效（实测', after + 'p', '，菜单=' + (nowCur || '未知') + '）');
        }
      }
    } finally {
      closeMenu(g);
      if (id === job) {
        running = false;
        queuedGen = -1;
        lastDone = Date.now();
        flushPending();
      }
    }
  }

  // 换视频时的重置：只清"当前这条视频"的状态，不动本页会话的 ever4K 闩锁。
  function resetVideo() {
    clearTimeout(timer);
    timer = 0;
    lastRun = 0;
    lastDone = 0;
    got4K = false;
    curVideo = null;
    qGen = -1;
    maxedGen = -1;
    queuedGen = -1;
    pending = false;
    running = false;   // 路由切换 teardown 时强制解锁，避免 attempt 卡死后全场不再调度
    dead.clear();
    job++;
  }

  D.quality = {
    // 抖音用一个 <video> 元素播所有视频，src 也可能是不变的 blob:，
    // 所以不按 src 去重：每次媒体重新加载都重新判断一次。
    // 重复判断是幂等的（实测已达标就什么都不做）；
    // 两次评估之间至少隔 4 秒，避免同一条视频被反复点。
    schedule(video) {
      if (!(video instanceof HTMLVideoElement)) return;
      if (!enabled()) return;

      // 换了视频：档位冷却 / 单条闩锁只对"那一条视频"有效，必须重置。
      // 注意 ever4K 是整页会话级的：只要本页已经成功切到过 4K，后续视频就
      // 不再重复开清晰度菜单，避免刷几个视频又突然换一次清晰度。
      if (D.gen !== qGen) {
        // 清晰度切换可能等待数秒。换卡就使旧任务失效，避免操作新卡的菜单。
        resetVideo();
        qGen = D.gen;
      }
      if (ever4K) return;                // 本页已到过 4K：后续一律不再切
      if (got4K) return;
      // 这条视频已经确认过"实测已是最高档"：别再重复点开档位菜单
      // （抖音的 emptied 事件会反复触发，不拦一下会每隔几秒就白开一次菜单）
      if (maxedGen === qGen) return;
      curVideo = video;

      // 换流进行中收到的调度，多数是换流自己改 src 让看门狗误判成"换视频"，
      // 只登记、不递增任务号 —— 否则会把正在等 4K 换流的那一轮直接作废。
      if (running) {
        pending = true;
        return;
      }

      // 同一条视频已经有一个排队中的任务：直接返回。
      // 【这是"清晰度失效"的真正原因】抖音换片会触发 emptied、播放中还会触发 playing，
      // 看门狗每 2 秒又比对一次 src（MSE 流自己会变），于是 schedule 每隔一两秒就被调一次。
      // 以前每次都会 job++，而 attempt 要等 QUALITY_DELAY(1.6s) 才执行，
      // 等它跑起来 id 早就不是 job 了，第一行 `id !== job` 直接 return ——
      // 结果一条日志都不打、画质永远停在初始档，表现得就像功能完全没生效。
      if (queuedGen === qGen) return;

      const now = Date.now();
      if (now - lastRun < 700) return;
      lastRun = now;
      job++;
      const id = job;
      const gen0 = qGen;
      queuedGen = gen0;
      const wait = Math.max(D.QUALITY_DELAY, 4000 - (now - lastDone));
      timer = setTimeout(() => {
        timer = 0;
        D.idle(() => attempt(id, gen0));
      }, wait);
    },
    applySettings() {
      const cap = (D.settings && D.settings.qualityCap) || 'max';
      // 只有用户改了清晰度上限才让 4K 闩锁作废（例如从「最高」调到 1080 要允许降档）；
      // 其他设置（浮层 / 过滤等）变化不应该让已经切好的 4K 又重切一次。
      if (lastCap !== null && cap !== lastCap) this.reset();
      lastCap = cap;
      if (!enabled() || !D.route.player) {
        this.reset();
        return;
      }
      const v = D.playingVideo();
      if (v) this.schedule(v);
    },
    probe() {
      const v = D.playingVideo();
      const g = groupOf(v);
      const rows = g ? rowsOf(g).sort((a, b) => b.rk - a.rk) : [];
      return {
        组件: !!g,
        当前: g ? currentOf(g) : null,
        档位: rows.map(r => r.txt + (r.selected ? '(当前)' : '') + (isDead(r.txt) ? '(冷却)' : '')),
        实测: v?.videoWidth && v.videoHeight ? v.videoWidth + '×' + v.videoHeight : '未就绪',
        已到4K: got4K,
        本页已到4K: ever4K,
        组件结构: g ? g.outerHTML.replace(/\s+/g, ' ').slice(0, 800) : ''
      };
    },
    reset() {
      resetVideo();
      ever4K = false;
      lastCap = null;
    }
  };
})();



  /* ---------- js/feed-signals.js ---------- */
/* 信息流卡片、身份和广告 / 直播识别。只读 DOM，不触发切换。 */
(() => {
  const D = window.__DYC;
  if (!D) return;

  // 只保留"广告 / 推广 / 赞助"这类明确标注（直播由下面的 liveHit 单独判定）
  const BADGES = ['广告', '推广', '赞助'];
  // 评论区是用户主动打开的面板：里面的"广告/推广"字样、¥价格、店铺名都不是视频本身，
  // 必须排除出扫描范围，否则打开评论后很容易把正常视频判成带货。
  const COMMENT_PANEL_SEL = D.SIDE_SEL + ', [data-e2e*="comment"], [class*="comment-list"], [class*="comment-panel"]';
  // 带货视频没有"广告"徽标，但左下角会有"购物"卡片、账号名常是"XX旗舰店/专卖店"
  // 卡片样式：购物车图标 + "购物/商品名"，所以关键词后面通常紧跟分隔符；没有分隔符时
  // 必须带图标才算，避免把"购物分享"这种普通文案误判成带货。
  const SHOP_CHIP_RE = /^(购物|商品|小店|橱窗|去购买|立即购买|商品详情|同款商品)([／/｜|·:：]|$)/;
  const SHOP_NAME_RE = /(旗舰店|专卖店|专营店|官方店|企业店|小店)$/;
  // 抖音的商品卡不止一种样式，文案也不统一：
  //   ① "购物 | 视频同款×××"
  //   ② "不容错过的优品 / ××× / ¥28.9 / 查看详情"
  // 所以主判据用容器类名（xgplayer-shop-anchor / douyin-player-shop-anchor，两种播放器通用），
  // 价格、购买按钮文案只作为兜底，避免只认"购物"两个字而漏判。
  const PRICE_RE = /^[¥￥]\s?\d/;
  const SHOP_CTA_RE = /(查看详情|立即购买|去购买|马上抢|加入购物车|领券购买)/;
  // 营销话术：单独出现不算数（标题里也常写"同款"），必须和另一条弱信号同时成立。
  const MARKETING_RE = /(小黄车|购物车|橱窗|同款商品|优惠券|领券|到手价|限时秒杀|点击左下角|左下角链接|商品链接|拍下)/;
  // 游戏 / 应用推广（2026-10 真机实测）：抖音不给这类视频打广告标，
  // 而是在画面里挂平台自己的按钮组件 —— semi-button / semi-button-primary，
  // 文案固定是「点击预约 / 立即预约 / 立即下载 / 打开应用」，旁边配游戏名与 @官方号。
  // 这类按钮很短、尺寸小、就在画面内，误伤概率极低，所以单独命中即可跳过。
  const PROMO_CTA_RE = /^(点击预约|立即预约|预约下载|一键预约|立即下载|下载应用|打开应用|去下载)$/;

  // 直播卡片与普通视频的区别（2026-10 实测）：
  //   · 播放器容器类名带 LivePlayer_（普通视频是 xgplayer）；
  //   · 控制条里的 .time-live-tag 在普通视频是 display:none，直播时显示「直播」；
  //   · 直播卡片 / 房间会带 data-e2e="live-room-*" / "livecard-*" / "web_live" 等语义标记；
  //   · 卡片链接指向 live.douyin.com 或 /live/。
  // 注意：每个头像都带 data-e2e="live-avatar"，绝不能按 data-e2e*="live" 通配。
  // v1.9.16：只有"当前这条视频本身"具备直播特征才跳过。
  // 作者正在直播时，普通视频卡片上会带作者头像直播圈、「正在直播 / 进入直播间」入口
  // 和指向直播间的链接 —— 这些是"作者在直播"，不是"当前视频是直播间"，一律不参与判定。
  // 因此直播链接 / 直播标记必须包住当前视频或播放器；文字徽标不再单独作为判定依据。
  const LIVE_LINK_SEL = 'a[href*="live.douyin.com"], a[href*="/live/"]';
  const LIVE_PLAYER_SEL = '[class*="LivePlayer_"], [class*="webcast-chatroom"]';
  const LIVE_MARK_SEL = '[data-e2e*="live-room"], [data-e2e*="livecard"], [data-e2e*="web_live"]';

  // 全屏直播容器：宽度占卡片 6 成、高度过半才算。
  // 内嵌直播小窗实测 337×189，远小于卡片，不参与身份判定。
  function liveCardBox(card) {
    if (!card) return null;
    const cr = card.getBoundingClientRect();
    let best = null;
    let bestW = 0;
    for (const el of card.querySelectorAll('[data-e2e="feed-live"]')) {
      const r = el.getBoundingClientRect();
      if (r.width < 400 || r.height < 300) continue;
      if (cr.width && r.width < cr.width * 0.6) continue;
      if (cr.height && r.height < cr.height * 0.5) continue;
      if (r.width > bestW) { bestW = r.width; best = el; }
    }
    return best;
  }

  function activeCard() {
    const cards = document.querySelectorAll(D.SEL.activeCard);
    // 真实推荐直播的结构是 feed-item > feed-live，没有 feed-active-video。
    // 拉流前即使没有 video，也可以通过覆盖视口的直播容器定位当前槽位。
    if (!cards.length) {
      for (const box of document.querySelectorAll('[data-e2e="feed-live"]')) {
        const slot = box.closest(D.SEL.feedItem);
        if (slot && D.visibleArea(box) > innerWidth * innerHeight * 0.35 && liveCardBox(slot) === box) return slot;
      }
      return null;
    }
    if (cards.length === 1) return cards[0];
    // 有时同一页面还挂着 0×0 的占位卡片。
    return Array.from(cards).sort((a, b) => D.visibleArea(b) - D.visibleArea(a))[0];
  }

  function cardId(card) {
    return card.getAttribute('data-e2e-vid') || card.querySelector('[data-e2e-vid]')?.getAttribute('data-e2e-vid') || '';
  }

  function activeVideo(card, current) {
    if (current && card.contains(current) && D.visibleArea(current) >= D.visibleArea(card) * 0.5) return current;
    let best = null;
    for (const v of card.querySelectorAll('video')) {
      if (!best || D.visibleArea(v) > D.visibleArea(best)) best = v;
    }
    return best;
  }

  function visibleBox(el) {
    if (!el || !el.getBoundingClientRect) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden';
  }

  // 卡片内的文字扫描：一次遍历同时收"广告徽标 / 购物卡片 / 价格 / 购买按钮 / 营销话术"。
  // v1.9.11 起分成强信号与弱信号：
  //   强信号（广告徽标、带分隔符的购物卡片）单独命中即可跳过；
  //   弱信号（只有价格、只有购买按钮、只有营销话术）必须凑够两条不同种类，
  //   否则"¥19.9 三件套开箱"这种普通视频会被误跳。
  // 不再要求元素是叶子节点 —— 购物卡片是"图标 + 购物/ + 商品名"的复合结构，
  // 文本落在带子元素的容器上；也不再限制 3 个字（"购物/厚切吐司面包"就超了）。
  const inInfoBox = el => !!el.closest('.video-info-detail, [data-e2e*="video-info"]');

  // 被浮层自动隐藏的元素（css/content.css 用 opacity:0 + pointer-events:none 收起浮层，
  // 不改 display/visibility，所以 DOM 和尺寸都还在）。
  // 含义：商品卡 / 广告标识这类"结构强信号"即使看不见也仍然是广告，照判；
  // 但价格、购买按钮、"同款"话术这类纯文案弱信号被隐藏时不参与凑数，
  // 避免"看不见的推荐卡文案"把正常视频判成带货。
  const hiddenByOverlay = el => {
    if (!el) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return true;
    return parseFloat(cs.opacity || '1') < 0.15;
  };

  // 只允许信息流外部的独立浮层参与全页兜底，排除前后卡片残留的商品按钮。
  const CARD_SEL = D.FEED_CARD_SEL + ', [data-e2e="feed-video"]';
  function textSignals(root, vr, externalOnly = false) {
    const out = { strong: '', weak: [] };
    if (!root || !root.querySelectorAll) return out;
    const weak = new Set();
    let n = 0;
    for (const el of root.querySelectorAll('span, div, i, em, b, p, a')) {
      if (++n > 900) break;
      const t = D.textOf(el);
      if (!t || t.length > 24) continue;
      if (externalOnly && !(BADGES.includes(t) || /^(购物|商品)/.test(t) ||
          SHOP_CHIP_RE.test(t) || PROMO_CTA_RE.test(t))) continue;
      if (externalOnly && el.closest(CARD_SEL)) continue;
      if (el.closest(COMMENT_PANEL_SEL)) continue;

      const r = el.getBoundingClientRect();
      const boxOk = (maxW, maxH) => r.width >= 6 && r.height >= 6 &&
        r.width <= maxW && r.height <= maxH && (!vr || D.near(r, vr, 40));

      // ① 广告徽标（强）：文本恰好是"广告/推广/赞助"
      if (t.length <= 3 && BADGES.indexOf(t) !== -1) {
        if (boxOk(160, 48)) { out.strong = t; return out; }
        continue;
      }

      // ② 购物卡片（强）：文案以"购物/商品"开头且后面紧跟分隔符或就是这几个字
      if (SHOP_CHIP_RE.test(t) && boxOk(320, 64)) { out.strong = '购物卡片'; return out; }
      // 另一种样式是"购物 视频同款×××"，空格会被 textOf 去掉，分隔符判据失效，
      // 这时必须带图标（购物车）才算，避免把"购物分享"这种普通文案误判成带货
      if (/^(购物|商品)/.test(t) && t.length <= 16 &&
          el.querySelector('img, svg, i') && boxOk(320, 64)) {
        out.strong = '购物卡片';
        return out;
      }

      // ③ 价格（弱）：只认"整块文字就是一个价格"的小元素，避免把正文里的 ¥ 算进来
      if (PRICE_RE.test(t) && t.length <= 12 && boxOk(220, 48)) { if (!hiddenByOverlay(el)) weak.add('价格'); continue; }

      // ④ 购买按钮（弱）：整块文字就是按钮文案
      if (SHOP_CTA_RE.test(t) && t.length <= 10 && boxOk(240, 56)) { if (!hiddenByOverlay(el)) weak.add('购买按钮'); continue; }

      // ④-2 游戏 / 应用推广按钮（强）：平台按钮组件固定文案，单独命中即可
      if (PROMO_CTA_RE.test(t) && boxOk(300, 64)) { out.strong = '推广按钮(' + t + ')'; return out; }

      // ⑤ 营销话术（弱）：标题 / 简介里也常写"同款"，所以排除信息块，且必须另有一条弱信号
      if (!inInfoBox(el) && MARKETING_RE.test(t) && t.length <= 20 && boxOk(300, 60)) {
        if (!hiddenByOverlay(el)) weak.add('营销话术');
      }
    }
    out.weak = Array.from(weak);
    return out;
  }

  function attrHit(root) {
    if (!root || !root.querySelectorAll) return '';
    let n = 0;
    for (const el of root.querySelectorAll('[data-e2e*="advert" i], [aria-label="广告"], img[alt="广告"], img[alt*="购物"], img[alt*="商品"], [aria-label*="购物"]')) {
      if (++n > 10) break;
      if (el.closest(COMMENT_PANEL_SEL)) continue;
      return 'ad';
    }
    return '';
  }

  // 商品卡容器：类名固定带 shop-anchor（新旧播放器都一样），这是最稳的判据
  function shopAnchorHit(root, vr, externalOnly = false) {
    if (!root || !root.querySelectorAll) return '';
    let n = 0;
    for (const el of root.querySelectorAll('[class*="shop-anchor"], [class*="shopAnchor"]')) {
      if (++n > 4) break;
      if (externalOnly && el.closest(CARD_SEL)) continue;
      if (el.closest(COMMENT_PANEL_SEL)) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 40 || r.height < 16) continue;
      if (vr && !D.near(r, vr, 40)) continue;
      return '购物卡片';
    }
    return '';
  }

  // 电商账号：旗舰店 / 专卖店 / 小店这类名称基本只做带货
  // 必须离视频够近：万一 cardOf 退化成 body，也不会把页面其它位置的店铺链接算进来
  function shopAuthorHit(root, vr) {
    if (!root || !root.querySelectorAll) return '';
    // ① 作者名本身就是店铺名：抖音的昵称节点是 data-e2e="feed-video-nickname"，
    //    比遍历 a[href*="/user/"] 的文本可靠得多（头像链接的文本常常是空的）。
    const nick = root.querySelector('[data-e2e="feed-video-nickname"], .account-name');
    const nt = nick ? D.textOf(nick).replace(/^@/, '') : '';
    if (nt && nt.length <= 20 && SHOP_NAME_RE.test(nt)) return '店铺账号';
    let n = 0;
    for (const a of root.querySelectorAll('a[href*="/user/"], [data-e2e*="author" i]')) {
      if (++n > 8) break;
      if (a.closest(COMMENT_PANEL_SEL)) continue;
      const t = D.textOf(a).replace(/^@/, '');
      if (!t || t.length > 20) continue;
      if (!SHOP_NAME_RE.test(t)) continue;
      const r = a.getBoundingClientRect();
      if (r.width < 6 || r.height < 6) continue;
      if (vr && !D.near(r, vr, 80)) continue;
      return '店铺账号';
    }
    return '';
  }

  // 作者名右侧的「广告」标识：抖音官方标注。
  // 真机实测（2026-10）是 .account 里紧跟昵称的一个 svg：
  //   <svg width="30" height="16" viewBox="0 0 30 16" style="margin-left:4px">
  //     <rect rx="2" fill-opacity=".08"/> + 两个字形 path
  // 没有 aria-label、没有 class，只能靠 viewBox + 尺寸 + 与昵称同行来认。
  // 这是最权威的"这是广告"信号，命中即跳过；认证 / 蓝V 图标有 class 或 aria，
  // 这里显式排除，避免把蓝V 视频全部误跳。
  function adBadgeHit(card) {
    if (!card || !card.querySelectorAll) return '';
    const nick = card.querySelector('[data-e2e="feed-video-nickname"], .account-name');
    if (!nick) return '';
    const box = nick.closest('.account') || nick.parentElement;
    if (!box) return '';
    const nr = nick.getBoundingClientRect();
    let n = 0;
    for (const svg of box.querySelectorAll('svg')) {
      if (++n > 4) break;
      const r = svg.getBoundingClientRect();
      if (r.width < 20 || r.width > 40 || r.height < 10 || r.height > 22) continue;
      const cls = String(svg.getAttribute('class') || '');
      if (/verify|official|cert|auth/i.test(cls)) continue;
      const vb = svg.getAttribute('viewBox') || '';
      if (vb === '0 0 30 16' && Math.abs(r.top - nr.top) <= 14) return '广告标识';
    }
    // 兜底：另一版不是 svg，而是昵称右侧一个写着「广告」的小标签（红底白字，实测宽约 30）。
    // 只认文本完全等于「广告」、尺寸很小、且与昵称同一行 —— 标题正文里的"广告"两个字
    // 文本更长，不会被这里命中。
    // 先查昵称所在容器，再退到它的父级（不同版本的标签挂载层级不一样）。
    for (const scope of [box, box.parentElement]) {
      if (!scope || !scope.querySelectorAll) continue;
      let k = 0;
      for (const el of scope.querySelectorAll('span, div, i, button')) {
        if (++k > 200) break;
        if (D.textOf(el) !== '广告') continue;
        const r = el.getBoundingClientRect();
        if (r.width < 10 || r.width > 70) continue;
        if (r.height < 8 || r.height > 28) continue;
        if (Math.abs(r.top - nr.top) > 16) continue;
        return '广告标识';
      }
    }
    return '';
  }

  // 电商推广浮层的固定文案（"不容错过的优品 / 商品好评率"）。
  // 这类浮层不一定带 shop-anchor 类名，但文案是抖音电商组件固定的，可作为兜底。
  function promoOverlayHit(card) {
    if (!card || !card.querySelectorAll) return '';
    // ① 抖音电商素材图：图片托管在电商专属 CDN（p3-aio.ecombdimg.com / ecom-shop-material），
    //    普通视频不会用这个域名，所以这是比文案更稳的信号。
    if (card.querySelector('img[src*="ecombdimg"], img[src*="ecom-shop-material"]')) return '电商浮层';
    // ② 兜底：电商浮层的固定文案
    let n = 0;
    for (const el of card.querySelectorAll('span, div')) {
      if (++n > 400) break;
      const t = D.textOf(el);
      if (!t || t.length > 80) continue;
      if (t.indexOf('不容错过的优品') >= 0 || t.indexOf('商品好评率') >= 0) return '推广浮层';
    }
    return '';
  }

  function detect(video, card = D.feedCard(video) || video.parentElement) {
    if (!video) return adBadgeHit(card) || attrHit(card);
    const vr = video.getBoundingClientRect();

    // 0) 手动屏蔽规则（你自己按 Alt+Shift+X 标记过的话题 / 作者），优先级最高
    const manual = (D.rules && D.rules.match) ? D.rules.match(card) : '';
    if (manual) return manual;

    // 0-2) 官方「广告」标识：作者名旁的小 svg，最权威，命中即判
    let hit = adBadgeHit(card);
    if (hit) return hit;

    // 1) 容器语义最稳：商品卡容器 / 广告属性
    hit = shopAnchorHit(card, vr) || attrHit(card);
    if (hit) return hit;

    // 1-2) 电商推广浮层的固定文案
    hit = promoOverlayHit(card);
    if (hit) return hit;

    // 2) 文本信号：强信号直接判；弱信号要凑够两条不同种类
    const s = textSignals(card, vr);
    if (s.strong) return s.strong;
    if (s.weak.length >= 2) return '带货(' + s.weak.join('+') + ')';

    // 3) 店铺账号：只凭昵称（旗舰店 / 专卖店 / 专营店 / 小店）不足以判定带货 ——
    //    商家号发日常内容很常见，实测「爱悦享成人用品专营店」发的健身视频
    //    被整条误跳。现在要求同时已经出现一条弱带货信号（价格 / 购买按钮 / 营销话术）
    //    才把它当第二条证据。
    if (s.weak.length >= 1) {
      hit = shopAuthorHit(card, vr);
      if (hit) return '带货(店铺账号+' + s.weak.join('+') + ')';
    }

    // 4) 兜底：卡片容器认错时（视频不在预期的卡片结构里），
    //    退一步在整页找"贴着视频画面"的商品卡 —— 它固定在左下角，不随画面变化。
    //    这里只认强信号，避免把页面别处的价格 / 营销文案算到这条视频头上。
    if (card !== document.body) {
      hit = shopAnchorHit(document.body, vr, true);
      if (hit) return hit;
      const page = textSignals(document.body, vr, true);
      if (page.strong) return page.strong;
    }
    return '';
  }

  // 直播判定：只认"当前这条视频本身是直播"的结构信号。
  // 作者正在直播时，普通视频卡片上也会出现头像直播圈、「正在直播 / 进入直播间」
  // 和指向直播间的链接；这些属于作者状态，不能据此跳过当前视频。
  // 因此：
  //   1) 直播链接 / 直播标记必须包住当前视频或播放器；
  //   2) 播放器本身必须是 LivePlayer_ / webcast-chatroom，或控制条显示直播时间标签；
  //   3) 不再用「直播中 / 正在直播 / 进入直播间」文字单独判定。
  function liveHit(video, card = D.feedCard(video) || video.parentElement) {
    // 首屏拉流前可能只有直播容器，必须覆盖活动卡片的大部分。
    if (!video) {
      const box = liveCardBox(card);
      const rect = card.getBoundingClientRect();
      return box && visibleBox(box) && D.visibleArea(box) > rect.width * rect.height * 0.5 ? '直播(全屏直播)' : '';
    }
    const livePlayer = video.closest(LIVE_PLAYER_SEL);
    const player = video.closest('.xgplayer, .douyin-player, [class*="basePlayerContainer" i]') || null;

    // 1) 播放器根节点本身就是直播播放器 / 直播聊天室。
    // 但抖音会在普通视频之间复用 LivePlayer_* 容器（PreCreatePlayer / Preview），
    // 只按类名判会把「刚从直播间滑出来的那条普通视频」整条误跳 ——
    // 用户看到的就是"误判，跳过了上一条视频"。
    // 补两条独立佐证：容器要把视频画面盖住，且视频时长是 Infinity（直播流特征；
    // 普通视频是有限时长，实测 15.6 / 333.0 这类）。未起播的直播由 4.5 段兜底。
    if (livePlayer && visibleBox(livePlayer)) {
      const lr = livePlayer.getBoundingClientRect();
      const vr1 = video.getBoundingClientRect();
      // 高度门槛别省：预创建容器的视频是 0×0，退化成 "0 >= 0" 会一路通过。
      const covers = vr1.width > 300 && vr1.height > 200 &&
        lr.width >= vr1.width * 0.8 && lr.height >= vr1.height * 0.6;
      if (covers && video.duration === Infinity) return '直播(直播播放器)';
    }

    // 2) 控制条把总时长换成了「直播」标签（普通视频隐藏）
    for (const root of [livePlayer, player]) {
      if (!root) continue;
      const tag = root.querySelector('.time-live-tag');
      if (tag && visibleBox(tag)) return '直播(直播时间标签)';
    }

    // 3) 直播链接：必须包住视频 / 播放器；作者头像、按钮等小入口一律不算
    for (const scope of [card, player, livePlayer]) {
      if (!scope) continue;
      for (const link of scope.querySelectorAll(LIVE_LINK_SEL)) {
        if (!visibleBox(link)) continue;
        if (link.contains(video) ||
            (player && link.contains(player)) ||
            (livePlayer && link.contains(livePlayer))) return '直播(直播间链接)';
      }
    }

    // 4) 直播间语义标记：必须是视频 / 播放器的祖先或容器
    for (const el of (card || document).querySelectorAll(LIVE_MARK_SEL)) {
      if (!visibleBox(el)) continue;
      if (el.closest(COMMENT_PANEL_SEL)) continue;
      if (el.contains(video) ||
          (player && (el.contains(player) || el === player)) ||
          (livePlayer && (el.contains(livePlayer) || el === livePlayer))) {
        return '直播(直播间标记)';
      }
    }

    // 4.5) feed-live 容器：抖音现在大量直播间用它，旧的 LIVE_MARK_SEL 认不到。
    //
    // 早期要求它必须包住 video（video.closest），但卡片重渲染时 feed-live
    // 经常是后来才插进来的兄弟层或更外层的包裹，closest 会落空 ——
    // 表现就是"有的直播跳、有的不跳"。现在改成在整张活动卡片里找，
    // 再用「矩形覆盖住视频区域」和尺寸把内嵌小窗排除掉（小窗固定 337×189）。
    const liveCard = card || video.parentElement;
    if (liveCard) {
      const vr = video.getBoundingClientRect();
      for (const el of liveCard.querySelectorAll('[data-e2e="feed-live"]')) {
        if (!visibleBox(el)) continue;
        const fr = el.getBoundingClientRect();
        // 内嵌直播小窗实测 337×189，用它自己的尺寸就能排除；
        // 这里绝不能拿「视频宽度 > 700」当判据 —— 桌面端正常视频都超过 700，
        // 只要卡片里挂了小窗就会把普通视频整条判成直播跳掉。
        if (fr.width < 500 || fr.height < 300) continue;
        // 容器必须在视口内（卡片容器里可能带着预加载、在屏幕外的直播卡片）
        if (fr.right < 0 || fr.left > window.innerWidth) continue;
        // 拉流前 video 可能还是 0×0，改用活动卡片作参照，仍要求真实覆盖。
        const ref = vr.width && vr.height ? vr : liveCard.getBoundingClientRect();
        const ox = Math.min(fr.right, ref.right) - Math.max(fr.left, ref.left);
        const oy = Math.min(fr.bottom, ref.bottom) - Math.max(fr.top, ref.top);
        if (ox > ref.width * 0.6 && oy > ref.height * 0.5) return '直播(全屏直播)';
      }
    }

    // 5) 「直播中 / 正在直播 / 进入直播间」文字与头像直播圈不参与判定：
    //    那只能说明作者正在直播，当前视频仍可能是普通视频。
    return '';
  }

  D.feedSignals = { activeCard, activeVideo, cardId, detect, liveHit, LIVE_PLAYER_SEL };
})();



  /* ---------- js/feed-popups.js ---------- */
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



  /* ---------- js/filter.js ---------- */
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



  /* ---------- js/header.js ---------- */
/* 顶栏图标精简：默认精简 / 自定义保留 / 保持原样
 *
 * 抖音顶栏是哈希 class，不能写死选择器，所以：
 * 1) 先从右上角的头像图片往上找出"图标组"容器；
 * 2) 默认精简：容器内按 aria-label/title/文本 判断，命中通知/消息/头像的保留，
 *    其余隐藏；图标没有文字标签时退化为"保留最右侧三个"；
 * 3) 自定义保留：按文案只保留用户勾选的图标（头像始终保留），
 *    勾选列表由 popup 通过 labels() 现取；
 * 4) 只做一次性扫描（启动 + 有上限的重试），不做常驻监听。
 */
(() => {
  const D = window.__DYC;
  if (!D) return;

  const HIDE_ATTR = 'data-dyc-hide';
  const hidden = [];
  let lastCluster = null;

  function modeOf() {
    const h = D.settings && D.settings.header;
    return (h && h.mode) || 'simple';
  }

  function reset() {
    hidden.forEach(el => el.removeAttribute(HIDE_ATTR));
    hidden.length = 0;
  }

  // 顶栏文案常带角标（例如"消息1"），去掉结尾数字后才能和设置里的文案对上
  function clean(s) {
    return String(s || '')
      .replace(/\s+/g, '')
      .replace(/[0-9]+$/, '')
      .slice(0, 16);
  }

  function labelOf(el) {
    if (!el.getAttribute) return '';
    const attr = clean((el.getAttribute('aria-label') || '') + (el.getAttribute('title') || ''));
    return attr || clean(D.textOf(el));
  }

  function isAvatar(el) {
    if (el.matches('a[href*="/user/"]') || el.querySelector('a[href*="/user/"]')) return true;
    const img = el.querySelector('img');
    if (!img) return false;
    const r = img.getBoundingClientRect();
    if (r.width < 24 || r.width > 64) return false;
    const radius = getComputedStyle(img).borderRadius || '';
    return /%|px/.test(radius) && parseFloat(radius) >= 12;
  }

  // 保留项包含匹配：不同页面的顶栏图标文案会变（通知 / 通知3 / 消息1），
  // 精确相等会让"保留项一个都没找到"，进而触发整块不隐藏 —— 表现为换个页面顶栏全冒出来。
  function keepMatch(label, keep) {
    if (!label) return false;
    for (const k of keep) {
      if (!k) continue;
      if (label === k) return true;
      if (label.length >= 2 && label.indexOf(k) >= 0) return true;
      if (k.length >= 2 && k.indexOf(label) >= 0) return true;
    }
    return false;
  }

  // 顶栏右侧的图标组容器。
  // ① 优先按语义标记定位：顶栏的「通知 / 消息」入口一定在图标组里，
  //    比"找一个圆形头像"可靠得多 —— 未登录时根本没有头像，旧逻辑会直接放弃。
  // ② 找不到时退回原来的"从右上角圆形头像往上找"。
  //
  // 真机（2026-11 推荐流）的坑：`im-entry` 往上第一层是个 210×44 的包装层，
  // 它只有一个子项（把 4 个图标包成一团），旧逻辑取"最外层满足宽度"的层，
  // kids.length 变成 1 → apply 直接放弃，充钻石 / 壁纸 / 通知 / 消息四个图标全暴露。
  // 现在要求这一层的可见子项 ≥2 且都是小尺寸，才算图标组。
  function visibleKids(node) {
    return Array.from(node.children).filter(k => {
      const r = k.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
  }

  function looksLikeCluster(node) {
    const kids = visibleKids(node);
    if (kids.length < 2 || kids.length > 18) return false;
    return kids.every(k => {
      const r = k.getBoundingClientRect();
      return r.width <= 110 && r.height <= 72;
    });
  }

  function findCluster() {
    for (const sel of ['[data-e2e="im-entry"]', '[data-e2e="notice-entry"]']) {
      const anchor = document.querySelector(sel);
      if (!anchor) continue;
      let node = anchor.parentElement;
      // 不再遇 0 尺寸就 break：抖音用 PACE-ISLAND 微前端，图标组外面常夹一层 0×0 的
      // 宿主节点（直播站 / 搜索结果页），一 break 就找不到图标组，顶栏精简整块失效。
      for (let i = 0; i < 8 && node && node !== document.body; i++, node = node.parentElement) {
        const r = node.getBoundingClientRect();
        if (!(r.height > 0 && r.height < 80 && r.top < 96)) continue;
        if (!(r.width > 60 && r.width < 460)) continue;
        if (!looksLikeCluster(node)) continue;   // 包装层 / 聚合层：继续往上找
        return node;
      }
    }

    const vw = window.innerWidth;
    const imgs = document.querySelectorAll('img');
    let anchor = null;
    for (const img of imgs) {
      const r = img.getBoundingClientRect();
      if (r.width < 24 || r.width > 64 || r.top < 0 || r.top >= 96 || r.right <= vw - 260) continue;
      const radius = getComputedStyle(img).borderRadius || '';
      if (!/%|px/.test(radius) || parseFloat(radius) < 12) continue; // 只认圆形头像，避开装饰图
      anchor = img;
      break;
    }
    if (!anchor) return null;

    let node = anchor.parentElement;
    for (let i = 0; i < 5 && node; i++, node = node.parentElement) {
      const r = node.getBoundingClientRect();
      if (r.height > 0 && r.height < 80 && r.top < 96 && node.children.length >= 3) return node;
    }
    return null;
  }

  function markHidden(el) {
    el.setAttribute(HIDE_ATTR, '');
    hidden.push(el);
  }

  // 顶栏里可自定义的项：去掉大头像、搜索框这类大块，只留带文案的图标按钮
  function itemsOf(kids) {
    const out = [];
    const seen = new Set();
    kids.forEach(k => {
      const r = k.getBoundingClientRect();
      if (r.width > 110 || r.height > 72) return;   // 搜索框 / 大块不参与
      if (isAvatar(k)) return;                      // 头像始终保留
      const label = labelOf(k);
      if (!label || seen.has(label)) return;
      seen.add(label);
      out.push({ label, el: k });
    });
    return out;
  }

  function applySimple(kids) {
    // 默认精简 = 只保留头像和搜索框这类大块，其余图标入口一律隐藏。
    // 以前这里默认保留「通知 / 消息」，导致头像旁总还剩两个图标露在外面；
    // 想留下某些入口请切到「自定义」逐个勾选。
    let kept = 0;
    kids.forEach(k => {
      const r = k.getBoundingClientRect();
      if (r.width > 110 || r.height > 72) { kept++; return; } // 搜索框等大块不处理
      if (isAvatar(k)) { kept++; return; }
      markHidden(k);
    });
    return kept;
  }

  function applyCustom(kids) {
    const keep = new Set((D.settings.header && D.settings.header.keep) || []);
    const list = itemsOf(kids);

    // 保底：勾选项一个都没命中（不同页面顶栏图标不同）时不再整块放弃，
    // 改为保留第一项、隐藏其余，避免"切个页面顶栏图标全回来"。
    if (keep.size && !list.some(it => keepMatch(it.label, keep))) {
      const first = list[0];
      kids.forEach(k => {
        const r = k.getBoundingClientRect();
        if (r.width > 110 || r.height > 72) return;
        if (isAvatar(k)) return;
        if (first && k === first.el) return;
        markHidden(k);
      });
      D.log('header: 保留项缺失，保底保留第一项');
      return kids.length - hidden.length;
    }

    let kept = 0;
    kids.forEach(k => {
      const r = k.getBoundingClientRect();
      if (r.width > 110 || r.height > 72) { kept++; return; }
      if (isAvatar(k)) { kept++; return; }

      const l = labelOf(k);
      if (l && keepMatch(l, keep)) { kept++; return; }
      markHidden(k);
    });
    return kept;
  }

  // 有没有"按当前模式应该隐藏、但还没被标记"的图标。
  // 只检查图标组里的直接子项，开销很小；看门狗每 2 秒调用一次。
  function hasStale(cluster) {
    const keep = new Set((D.settings.header && D.settings.header.keep) || []);
    return visibleKids(cluster).some(k => {
      if (k.hasAttribute(HIDE_ATTR)) return false;
      const r = k.getBoundingClientRect();
      if (r.width > 110 || r.height > 72) return false;   // 搜索框等大块不处理
      if (isAvatar(k)) return false;                       // 头像始终保留
      const l = labelOf(k);
      if (modeOf() === 'custom') return !(l && keepMatch(l, keep));
      return !!l && !D.KEEP_RE.test(l);                    // simple：有文案且不是保留项
    });
  }

  D.header = {
    apply() {
      reset();
      if (modeOf() === 'off') return false;
      // 顶栏精简同样全站生效（我的 / 收藏 / 搜索等页面），不再限定刷视频页面

      const cluster = findCluster();
      if (!cluster) return false;
      lastCluster = cluster;

      const kids = Array.from(cluster.children).filter(k => {
        const r = k.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
      // 直播站 / 搜索页的图标组可能只有两个子项（通知 + 头像），放宽到 2
      if (kids.length < 2 || kids.length > 18) return false;

      const kept = modeOf() === 'custom' ? applyCustom(kids) : applySimple(kids);
      // 观测用：面板里看到"隐藏不全"时，可从这里直接读出模式、候选项与标签
      try {
        document.documentElement.setAttribute('data-dyc-header', JSON.stringify({
          mode: modeOf(), kids: kids.length, hidden: hidden.length,
          labels: kids.map(labelOf)
        }));
      } catch (e) { /* 忽略 */ }
      D.log('header: 模式=' + modeOf(), '保留入口', kept, '个，隐藏', hidden.length, '个');
      return true;
    },

    // popup 用的候选项：必须包含当前被隐藏的图标，所以先临时摘掉标记再量尺寸。
    // 整个函数同步执行，浏览器不会在中间绘制，不会看到闪烁。
    labels() {
      const cluster = findCluster();
      if (!cluster) return [];
      const marks = hidden.slice();
      marks.forEach(el => el.removeAttribute(HIDE_ATTR));

      const kids = Array.from(cluster.children).filter(k => {
        const r = k.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
      const labels = itemsOf(kids).map(it => it.label);

      marks.forEach(el => el.setAttribute(HIDE_ATTR, ''));
      return labels;
    },

    applySettings() {
      if (modeOf() === 'off') {
        reset();
        return;
      }
      this.apply();
    },

    // 顶栏图标组同样会被页面重建（切页面 / SPA 重渲染），旧的一次性扫描会失效。
    // main.js 的 2 秒看门狗调用这里：节点变了、标记没了、或者"该藏却没藏"时重新 apply。
    // 最后一条是这次补的：抖音会原地替换图标（隐藏标记随旧节点一起消失），
    // 只判断 hidden.length 会漏，表现为"有时候又冒出来几个"。
    verify() {
      if (modeOf() === 'off') return;
      const cluster = findCluster();
      if (!cluster) return;
      if (cluster !== lastCluster) { this.apply(); return; }
      if (!hidden.length || hasStale(cluster)) this.apply();
    },

    reset,
  };
})();



  /* ---------- js/progress.js ---------- */
/* 视频底部进度细线
 *
 * 位置：把一条 3px 细线挂进播放器根节点（.xgplayer / .douyin-player），absolute 贴底。
 * 播放器缩放、开评论区、全屏时都会跟着走，不需要读几何、不需要跟随 resize。
 *
 * 视频呈现新帧时用 currentTime 推进暂停的缩放动画，避免 180/240 Hz 屏幕
 * 为 30/60 fps 的视频额外合成帧。拖动、跳转、换源等媒体事件仍即时校准。
 * 保留独立定时检查，覆盖暂停拖动、丢失帧回调、播放器重建等情况。
 *
 * 定期读取 currentTime，更新动画时间以避免高频修改 DOM 样式，
 * 并按万分之一取整去重，暂停 / 卡顿时不会空写。颜色通过根节点上的
 * --dyc-progress-color 变量下发，播放过程中不读也不写样式表。
 *
 * 另外三个容易翻车的点：
 *   · 播完"从头播放"不稳定：抖音可能是 loop 属性，也可能是 JS 里 seek 回 0，
 *     后者不保证触发 play / seeking。ended 之后补三次兜底重画，currentTime 变小时也强制重画；
 *   · 拖动进度条时视频常常是暂停的，而且抖音不保证触发 seeking / timeupdate：
 *     页面可见时保持低频校准，任何一次 currentTime 变化都能跟上；
 *   · 时长兜底值可能比当前位置还小（读到了"当前时间"而不是总时长）：这种值直接丢弃，
 *     否则线条会一直卡在 100%，看起来就像"这条视频不跟进度"；
 *   · 线条挂错视频：每秒复核一次，目标视频被换掉 / 移出 DOM 时改挂当前活动卡片。
 *
 * 直播 / duration 未知（MSE 流）时整条隐藏：这类视频没有可用的播放进度。
 */
(() => {
  const D = window.__DYC;
  if (!D) return;

  const html = document.documentElement;
  const ON_CLASS = 'dyc-progress-on';
  const ATTR_UNKNOWN = 'data-dyc-unknown';

  let bar = null;
  let fill = null;
  let scale = null;
  function removeBar() {
    scale?.cancel();
    scale = null;
    bar?.remove();
  }
  let host = null;
  let video = null;
  let syncTimer = 0, frameId = null;
  let lastPct = -1;
  let lastTime = -1;        // 上次画线时的 currentTime：用来发现"回到开头 / 往回拖"
  let idAt = 0;             // 目标视频复核时刻
  let alignAt = 0;          // 线条与视频画面的对齐时刻
  let endedTimers = [];     // 播放结束后的兜底重画
  let unknown = null;       // null=尚未判定；true/false=当前线条是否因时长未知而隐藏
  let effDur = NaN;         // 有效时长（duration 不是有限值时的兜底）
  let effAt = 0;            // 兜底时长的取样时刻，最多每秒读一次布局
  let lastGoodDur = NaN;    // 上一次读到的有效 duration，用于抵消 seek 瞬间的 NaN

  const enabled = () => D.route.page !== 'live' && D.settings?.progress !== false;

  function colorOf() {
    const c = D.settings && D.settings.progressColor;
    return /^#[0-9a-f]{6}$/i.test(c || '') ? c : '#fe2c55';
  }

  // 只在设置变化时写一次，播放过程中不再碰样式表
  function paintColor() {
    html.style.setProperty('--dyc-progress-color', colorOf());
  }

  function followFrames() {
    if (frameId !== null || !video?.requestVideoFrameCallback || video.paused ||
        video.ended || document.hidden || !enabled() || !D.route.player) return;
    frameId = video.requestVideoFrameCallback(onFrame);
  }

  function onFrame() {
    frameId = null;
    if (!bar || document.hidden || !enabled() || !D.route.player) return;
    paint();
    followFrames();
  }

  function stopLoop() {
    if (frameId !== null) video.cancelVideoFrameCallback(frameId);
    frameId = null;
    clearTimeout(syncTimer);
    syncTimer = 0;
  }

  function loop() {
    syncTimer = 0;
    if (!enabled() || !D.route.player || document.hidden) return;
    retarget();
    if (bar && video) {
      alignBar();
      paint();
    }
    startLoop();
  }

  // 线条只做水平对齐：宽度/左边跟视频画面一致，垂直方向仍然贴播放器容器底部
  // （真机上调到视频底边会悬在控制条上方，看起来像"飘起来了"，用户反馈不好看）。
  function alignBar() {
    if (!bar || !video || !host) return;
    const now = performance.now();
    if (now - alignAt < 400) return;
    alignAt = now;
    const hr = host.getBoundingClientRect();
    const vr = video.getBoundingClientRect();
    if (!hr.width || !vr.width) return;
    const left = Math.max(0, Math.round(vr.left - hr.left)) + 'px';
    const width = Math.max(1, Math.round(Math.min(vr.width, hr.width))) + 'px';
    if (bar.style.left !== left) bar.style.left = left;
    if (bar.style.width !== width) bar.style.width = width;
    if (bar.style.bottom !== '0px') bar.style.bottom = '0px';
  }

  function startLoop() {
    followFrames();
    if (syncTimer || !enabled() || !D.route.player || document.hidden) return;
    // 不支持视频帧回调的浏览器由定时器更新。
    const manual = video && !video.paused && !video.requestVideoFrameCallback;
    syncTimer = setTimeout(loop, manual ? 50 : 120);
  }

  // 开关类与颜色：settings 是异步读出来的，这里每次都补一遍（幂等，代价可忽略）
  function ensureStyle() {
    if (!html.classList.contains(ON_CLASS)) html.classList.add(ON_CLASS);
    if (html.style.getPropertyValue('--dyc-progress-color') !== colorOf()) paintColor();
  }

  // 活动卡片里的视频（真正贴在屏幕上的那张卡片）
  function activeCardVideo() {
    const active = document.querySelector('[data-e2e="feed-active-video"]');
    const v = active && active.querySelector('video');
    return (v && v.isConnected) ? v : null;
  }

  // 线条最该跟的那条视频：优先"在播 + 在视口里"，其次才是活动卡片。
  // 抖音换片时会留下上一条继续播放的旧视频，也会把相邻视频预加载在 DOM 里；
  // 只按"活动卡片"挑，很容易挑到已经换走的那条 —— 表现就是
  // "刚打开时前几条正常，之后线条全部不动 / 不跟快进"。
  function bestTarget(playing = D.playingVideo()) {
    const active = activeCardVideo();
    const area = playing?.isConnected ? D.visibleArea(playing) : 0;
    const other = active && active !== playing ? D.visibleArea(active) : 0;
    if (!area) return other ? active : null;
    if (!other) return playing;
    const running = !playing.paused && !playing.ended;
    if (running !== (!active.paused && !active.ended)) return running ? playing : active;
    return other > area ? active : playing;
  }

  // 定期复核目标：换了视频、或者我们的节点被播放器重渲染清掉，
  // 就立刻改挂并补一帧。这条是"前几条之后全部失效"的根因修复 ——
  // 抖音后面会换新的 <video> 元素，旧元素还留在 DOM 里但已经不在播，
  // 线条若继续挂在它身上就永远不动。
  function retarget() {
    const now = performance.now();
    // 活动卡片仍在播放时，换片事件会立即接管，降低全页视频扫描频率。
    const stable = bar?.isConnected && video?.isConnected && !video.paused &&
      video.closest('[data-e2e="feed-active-video"]');
    if (now - idAt < (stable ? 450 : 115)) return;
    idAt = now;
    const next = bestTarget();
    if (!next) return;
    if (next === video && bar && bar.isConnected) return;
    ensureStyle();
    if (!ensure(next)) return;
    paint(true);
  }

  function setUnknown(flag) {
    if (unknown === flag) return;
    unknown = flag;
    if (!bar) return;
    if (flag) bar.setAttribute(ATTR_UNKNOWN, '');
    else bar.removeAttribute(ATTR_UNKNOWN);
  }

  // ---------- 镜像抖音自己的进度条 ----------
  // 我们的线条本质上是"复述"播放进度。抖音的播放器有 MSE / 虚拟时间轴 / 特殊 seek 等情况，
  // 个别视频上 video.currentTime 与用户看到的进度会不一致，这时直接读它自己的进度条更准。
  // 只读 style 上的 transform / width（不触发布局），最多每 200ms 取一次。
  // 真机实测（xgplayer，2026-10）结构：
  //   .xgplayer-progress > .xgplayer-progress-outer > .progress-list > .xgplayer-progress-inner
  //      ├─ .xgplayer-progress-cache   （缓冲，style.width: 8.1%）
  //      └─ .xgplayer-progress-played  （已播，style.width: 2.1%）  ← 真实进度
  // 注意：-inner 是容器，宽度恒等于父级（100%），绝不能拿它当进度；
  // 以前选择器里带了 progress-inner 且 querySelector 按文档序取第一个，
  // 正好取到容器，镜像值永远是 100%，看起来就是"这条视频不跟进度"。
  const PROGRESS_SEL = '[class*="progress-played"], [class*="progress-current"], [class*="played-progress"]';
  let mirrorAt = 0;
  let mirrorVal = NaN;
  let mirrorLast = NaN;
  let mirrorSince = 0;
  let mirrorCt = 0;
  let mirrorOff = false;

  const clamp01 = n => (n < 0 ? 0 : n > 1 ? 1 : n);

  function resetMirror() {
    mirrorAt = 0;
    mirrorVal = NaN;
    mirrorLast = NaN;
    mirrorSince = 0;
    mirrorCt = 0;
    mirrorOff = false;
    lastGoodDur = NaN;          // 换视频了，旧的时长不能再用
  }

  function readMirror() {
    if (mirrorOff || !video) return NaN;
    const box = host || video.closest(D.PLAYER_SEL);
    if (!box) return NaN;
    const el = box.querySelector(PROGRESS_SEL);
    if (!el) return NaN;
    // xgplayer 用 style.width 百分比；也有播放器用 transform: scaleX()
    const w = el.style.width || '';
    if (/%\s*$/.test(w)) {
      const n = parseFloat(w);
      if (isFinite(n)) return clamp01(n / 100);
    }
    const tf = el.style.transform || '';
    const m = /scaleX\(\s*([\d.]+)\s*\)/.exec(tf);
    if (m) return clamp01(parseFloat(m[1]));
    // 最后退回几何（最多 5 次/秒，代价可接受）
    const p = el.parentElement;
    if (!p) return NaN;
    const pw = p.getBoundingClientRect().width;
    if (!(pw > 0)) return NaN;
    return clamp01(el.getBoundingClientRect().width / pw);
  }

  // 防御：如果认到的这个"进度条"一直不动、而 currentTime 在走，说明认错了元素，
  // 本视频不再镜像，避免线条被钉死在某个位置。
  function mirrorRatio() {
    const now = performance.now();
    if (now - mirrorAt < 200) return mirrorVal;
    mirrorAt = now;
    mirrorVal = readMirror();
    if (isFinite(mirrorVal)) {
      const cur = video.currentTime;
      if (mirrorVal !== mirrorLast) {
        mirrorLast = mirrorVal;
        mirrorSince = now;
        mirrorCt = cur;
      } else if (now - mirrorSince > 4000 && Math.abs(cur - mirrorCt) > 2) {
        mirrorOff = true;
        mirrorVal = NaN;
      }
    }
    return mirrorVal;
  }

  function paint(force) {
    if (!bar || !video) return;
    const cur = video.currentTime;
    const d = video.duration;
    let ratio;
    if (isFinite(d) && d > 0 && d < 86400) {
      lastGoodDur = d;
      ratio = clamp01(cur / d);
      setUnknown(false);
    } else if (isFinite(lastGoodDur) && lastGoodDur > 0) {
      // seek / 切流瞬间 duration 会短暂变成 NaN：沿用上一次的有效值
      ratio = clamp01(cur / lastGoodDur);
      setUnknown(false);
    } else {
      // 这条视频从一开始就是 Infinity（MSE 直播式流）：镜像播放器自己的进度条
      const nr = mirrorRatio();
      if (isFinite(nr)) {
        ratio = nr;
        setUnknown(false);
      } else {
        const fb = durationOf(video);
        if (isFinite(fb) && fb > 0) {
          ratio = clamp01(cur / fb);
          setUnknown(false);
        } else {
          setUnknown(true);
          return;
        }
      }
    }
    // 循环播放 / 拖回开头：currentTime 明显变小，说明已经重新开始或往回跳了。
    // 必须强制重画，否则线条会一直停在 100% 等下一帧 ——
    // 表现就是"播完之后有时会从头走、有时不会"。
    const back = lastTime >= 0 && cur + 0.35 < lastTime;
    lastTime = cur;
    // 万分之一：1000px 宽的线条上约 0.1px，肉眼看不出量化，却能挡掉大量重复写入
    const pct = Math.round(ratio * 10000) / 10000;
    if (!force && !back && pct === lastPct) return;
    lastPct = pct;
    if (scale) scale.currentTime = pct * 10000;
    else fill.style.transform = 'scaleX(' + pct + ')';
  }

  // 抖音很多 MSE 流的 video.duration 是 Infinity / NaN；这时用播放器时间显示里的总时长
  // 或 seekable 区间兜底，否则这些视频的进度条会一直消失 / 算错。
  // 直播返回 NaN，整条隐藏。
  // 「00:35」「1:02:03」「00:12/00:35」都按最后一段解析成秒
  function parseClock(text) {
    if (!text) return NaN;
    const tail = String(text).split('/').pop().replace(/\s+/g, '').trim();
    const nums = tail.split(':').map(Number);
    if (nums.length < 2 || nums.length > 3 || !nums.every(n => isFinite(n))) return NaN;
    return nums.length === 3
      ? nums[0] * 3600 + nums[1] * 60 + nums[2]
      : nums[0] * 60 + nums[1];
  }

  function fallbackDuration(v) {
    const box = v.closest(D.PLAYER_SEL) || v.parentElement;
    if (!box) return NaN;

    // 直播：控制条里的 .time-live-tag 会从 display:none 变成显示
    const liveTag = box.querySelector('.time-live-tag');
    if (liveTag) {
      const cs = getComputedStyle(liveTag);
      if (cs.display !== 'none' && cs.visibility !== 'hidden' &&
          liveTag.getBoundingClientRect().width > 0) return NaN;
    }

    const cur = isFinite(v.currentTime) ? v.currentTime : 0;

    // ① 播放器自己的总时长文案最接近真实时长（seekable 可能只到已缓冲位置）。
    //    注意有的版本 .time-duration 显示的是"当前时间"而不是总时长：
    //    总时长一定 >= 当前位置，比当前位置还小的直接丢弃，否则线条会一直卡在 100%。
    for (const sel of ['.time-total', '[class*="time-total"]', '.time-duration', '[class*="duration"]']) {
      const el = box.querySelector(sel);
      const sec = parseClock(el ? el.textContent : '');
      if (sec > 0 && sec + 1 >= cur) return sec;
    }

    // ② MSE 点播常见：duration 为 Infinity，但 seekable 末端就是真实时长
    const s = v.seekable;
    if (s && s.length) {
      const end = s.end(s.length - 1);
      if (isFinite(end) && end > 0 && end + 1 >= cur) return end;
    }
    return NaN;
  }

  // 正常视频直接用 video.duration，不读布局；只有时长不是有限值时才走兜底，
  // 并且最多每秒取样一次，避免逐帧查询 DOM。兜底值按最大值累积，
  // 防止 seekable 只覆盖已缓冲区间时把进度算得忽快忽慢。
  // 例外：兜底值比当前位置还小（说明过期的估算 / 跳到了未缓冲区间），
  // 立刻重采样，不让线条卡在 100%。
  function durationOf(v) {
    const d = v.duration;
    if (isFinite(d) && d > 0 && d < 86400) {
      lastGoodDur = d;                       // 记下有效值：seek 瞬间 duration 会短暂变成 NaN
      return d;
    }
    // 真机实测（详情页 seek）：MSE 流在 seek 的一瞬间 duration 会变成 NaN，
    // 这时如果退回 seekable 估算，会把"已缓冲到哪"当成总时长 ——
    // 143s/286s 的 50% 会被画成 67%，57s 会被画成 91%，线条完全对不上。
    // 所以只要曾经拿到过有效时长，就沿用它。
    if (isFinite(lastGoodDur) && lastGoodDur > 0) return lastGoodDur;
    const now = performance.now();
    const cur = isFinite(v.currentTime) ? v.currentTime : 0;
    // 取不到时长时也要限频，避免逐帧读取播放器布局。
    if (effAt && now - effAt < 1000) return cur > effDur + 1 ? NaN : effDur;
    effAt = now;
    const fb = fallbackDuration(v);
    if (!isFinite(fb) || fb <= 0) return cur > effDur + 1 ? NaN : effDur;
    effDur = (isFinite(effDur) && effDur > 0) ? Math.max(effDur, fb) : fb;
    return effDur;
  }

  // 播完这一条：先画满，再补几次兜底重画。
  // 抖音"从头播放"可能是 loop 属性、也可能是 JS 里 seek 回 0，
  // 后者不保证触发 play / seeking，只靠事件会漏，所以这里定时复核一次 currentTime。
  function onEnded(v) {
    paint(true);
    clearEnded();
    for (const ms of [80, 260, 900]) {
      endedTimers.push(setTimeout(() => {
        if (video !== v || !bar) return;
        lastTime = -1;                     // 不管回到没回到开头，都按最新值重画
        paint(true);
        if (!v.paused) startLoop();
      }, ms));
    }
  }

  function clearEnded() {
    endedTimers.forEach(clearTimeout);
    endedTimers = [];
  }

  // 播放器重渲染（开评论、切布局）会把我们的节点一起清掉：重新挂到新宿主上
  function ensure(v) {
    if (v.closest('[data-e2e="living-container"]')) {
      if (bar) detach();
      return false;
    }
    const nextHost = v.closest(D.PLAYER_SEL) || v.parentElement;
    if (!nextHost) return false;
    if (video === v && host === nextHost && bar && bar.isConnected) return true;

    stopLoop();
    clearEnded();
    removeBar();
    video = v;
    host = nextHost;
    unknown = null;
    lastPct = -1;
    lastTime = -1;
    idAt = 0;
    effDur = NaN;
    effAt = 0;
    resetMirror();

    bar = document.createElement('div');
    bar.className = 'dyc-progress';
    bar.setAttribute('data-dyc-progress', '');
    bar.setAttribute('aria-hidden', 'true');
    bar.style.right = 'auto';          // 用 left + width 对齐视频画面，不再依赖 right
    alignAt = 0;
    fill = document.createElement('div');
    fill.className = 'dyc-progress-fill';
    // 只更新动画时间轴，避免每次绘制都通知页面和其他扩展的属性观察器。
    if (fill.animate) {
      scale = fill.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
        { duration: 10000, fill: 'both' });
      scale.pause();
      scale.currentTime = 0;
    }
    bar.appendChild(fill);
    host.appendChild(bar);
    return true;
  }

  function detach() {
    stopLoop();
    clearEnded();
    video = null;
    host = null;
    lastPct = -1;
    lastTime = -1;
    idAt = 0;
    unknown = null;
    effDur = NaN;
    effAt = 0;
    resetMirror();
    removeBar();
    bar = null;
    fill = null;
  }

  // 挂载目标：先按"在播 + 视口内"挑（bestTarget），挑不到再退回传进来的视频。
  // 不能只认 feed-active-video —— 抖音后面的卡片会换新的 <video> 元素，
  // 活动卡片属性更新滞后时就会一直挂在已经换走的那条上。
  function targetVideo(v) {
    const best = bestTarget();
    if (best) return best;
    if (v && v.isConnected && D.visibleArea(v) > 0) return v;
    return null;
  }

  function attach(v) {
    if (!enabled() || !D.route.player) {
      detach();
      return;
    }
    // 聊天 / 弹层里的播放器不挂线条
    if (v && D.isOverlayVideo(v)) return;
    ensureStyle();
    const target = targetVideo(v);
    if (!target) return;
    if (!ensure(target)) return;
    paint(true);
    startLoop();
  }

  const MEDIA_EVENTS = [
    'timeupdate', 'durationchange', 'loadedmetadata', 'loadeddata',
    'play', 'playing', 'pause', 'seeking', 'seeked', 'ended',
    'ratechange', 'emptied', 'waiting'
  ];

  for (const type of MEDIA_EVENTS) {
    document.addEventListener(type, e => {
      const v = e.target;
      if (!(v instanceof HTMLVideoElement)) return;
      if (LOG_TYPES[type]) logEvent(type, v);
      if (!enabled() || !D.route.player) return;
      // 聊天页 / 私信抽屉 / 好友分享弹层里的播放器不挂进度线
      if (D.isOverlayVideo(v)) return;

      if (v !== video) {
        // 目标由 retarget() 定期复核；这里只对"当前最该跟的那条"做即时接管，
        // 避免残留的旧视频一触发事件就把线条抢走。
        if (v.paused || D.visibleArea(v) <= 0) return;
        if (bestTarget() !== v) return;
        ensureStyle();
        if (!ensure(v)) return;
        paint(true);
        startLoop();
        return;
      }

      if (type === 'durationchange' || type === 'loadedmetadata' || type === 'emptied') {
        effDur = NaN;
        effAt = 0;
        lastTime = -1;
        // 换片 / 换源：旧时长作废；但 durationchange 在 seek 过程中也会触发（值可能是 NaN），
        // 所以只在 loadedmetadata / emptied 这两个"真的换了源"的事件里清空。
        if (type !== 'durationchange') lastGoodDur = NaN;
      }

      if (!bar || !bar.isConnected) {
        // 宿主被播放器重渲染了：重新挂上并补一帧
        if (!ensure(v)) return;
        paint(true);
        startLoop();
        return;
      }

      if (type === 'ended') {
        onEnded(v);
        return;
      }

      // seek 相关的三个事件都要即时对齐：拖动 / 点击跳转时，事件可能早于
      // 实际时间更新，所以除了立刻画一帧，还要确保校准循环在跑。
      if (type === 'seeking') {
        lastTime = -1;
        paint(true);
        startLoop();
        return;
      }
      if (type === 'seeked') {
        lastTime = -1;
        paint(true);
        startLoop();
        return;
      }

      paint();
      if (type === 'play' || type === 'playing' || type === 'pause' ||
          type === 'ratechange' || type === 'timeupdate' || type === 'waiting') {
        startLoop();
      }
    }, true);
  }

  // 后台不轮询，返回时立即追平。
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return stopLoop();
    if (!bar || !video) return;
    paint(true);
    startLoop();
  });

  // ---------- 诊断：事件日志 + 实时面板（Alt+Shift+P） ----------
  // 真机排查用：面板直接显示"线条挂在哪条视频上、该挂哪条、填充值、原生进度"，
  // 事件日志记录最近 40 条 seek / play / ended，便于判断是"没收到事件"还是"收到了但没画"。
  const LOG_TYPES = { seeking: 1, seeked: 1, ended: 1, ratechange: 1, play: 1, pause: 1, emptied: 1, durationchange: 1 };
  const evLog = [];

  function logEvent(type, v) {
    const d = v.duration;
    evLog.push(type + ' t=' + (Math.round(v.currentTime * 100) / 100) +
      ' d=' + (isFinite(d) ? Math.round(d * 100) / 100 : d));
    if (evLog.length > 40) evLog.shift();
  }

  let hudEl = null;
  let hudTimer = 0;

  function hudText() {
    const best = bestTarget();
    const d = video ? video.duration : NaN;
    const fmt = n => (isFinite(n) ? Math.round(n * 100) / 100 : String(n));
    return [
      '抖音净播 v' + D.VER,
      '循环 ' + (syncTimer ? 'on' : 'off') + ' · 线条 ' + (bar && bar.isConnected ? 'on' : 'off') +
        ' · 未知 ' + (unknown ? 'Y' : 'N') + ' · 镜像 ' + (mirrorOff ? 'off' : 'on'),
      '挂载 ' + (video ? (video.isConnected ? '' : '已移除 ') + (video.paused ? '暂停' : '播放') +
        ' t=' + fmt(video.currentTime) + ' d=' + fmt(d) + ' x' + video.playbackRate : '无'),
      '应挂 ' + (best ? (best === video ? '同一条 ' : '不同! ') + (best.paused ? '暂停' : '播放') +
        ' t=' + fmt(best.currentTime) : '无'),
      '填充 ' + (lastPct >= 0 ? (lastPct * 100).toFixed(1) + '%' : '-') +
        ' · 原生 ' + (isFinite(mirrorVal) ? (mirrorVal * 100).toFixed(1) + '%' : '无'),
      '宿主 ' + (host ? String(host.className).slice(0, 46) : '-')
    ].join('\n');
  }

  function toggleHud() {
    if (hudEl) {
      clearInterval(hudTimer);
      hudTimer = 0;
      hudEl.remove();
      hudEl = null;
      return;
    }
    hudEl = document.createElement('div');
    hudEl.style.cssText = 'position:fixed;left:12px;top:12px;z-index:2147483647;padding:8px 10px;' +
      'background:rgba(0,0,0,.78);color:#25f4ee;font:11px/1.55 ui-monospace,Consolas,monospace;' +
      'white-space:pre;border-radius:6px;pointer-events:none';
    document.body.appendChild(hudEl);
    const tick = () => { if (hudEl) hudEl.textContent = hudText(); };
    tick();
    hudTimer = setInterval(tick, 250);
  }

  window.addEventListener('keydown', e => {
    if (!e.altKey || !e.shiftKey || e.key.toLowerCase() !== 'p') return;
    e.preventDefault();
    toggleHud();
  }, { passive: false });

  D.progress = {
    attach,
    // 幂等补挂：只在"视频/宿主/节点"真的变了或被播放器清掉时才重建。
    // 给 main.js 的 每秒自检和 overlay 的显示切换用，暂停时也能把线条补回来。
    sync(v) {
      if (!enabled() || !D.route.player) return;
      if (v && D.isOverlayVideo(v)) return;
      // 先补开关类和颜色，防止设置回调/重渲染把样式丢了却被下面的幂等判断直接放行
      ensureStyle();
      // 循环万一因为异常 / 页面切换断掉，这里顺手拉起来（看门狗每秒调一次）
      startLoop();
      const target = bestTarget(v);
      if (!target) return;
      const nextHost = target.closest(D.PLAYER_SEL) || target.parentElement;
      if (video === target && host === nextHost && bar && bar.isConnected) {
        // 已有视频帧回调负责绘制，避免在后续浮层读取布局前重复写入 transform。
        return;
      }
      if (!ensure(target)) return;
      paint(true);
      startLoop();
    },
    applySettings() {
      paintColor();
      const on = enabled() && D.route.player;
      html.classList.toggle(ON_CLASS, on);
      if (!on) {
        detach();
        return;
      }
      attach(video || D.playingVideo());
    },
    probe() {
      const d = video ? video.duration : NaN;
      const best = bestTarget();
      return {
        启用: enabled(),
        线条: !!(bar && bar.isConnected),
        循环: !!syncTimer,
        挂载: video ? {
          连接: video.isConnected,
          可见面积: Math.round(D.visibleArea(video)),
          在播: !video.paused,
          当前时间: isFinite(video.currentTime) ? Math.round(video.currentTime * 10) / 10 : null,
          时长: isFinite(d) ? Math.round(d * 10) / 10 : (isFinite(effDur) ? '兜底 ' + Math.round(effDur * 10) / 10 : null),
          倍速: video.playbackRate,
          宿主: host ? String(host.className).slice(0, 40) : null
        } : null,
        应挂: best ? {
          同一条: best === video,
          可见面积: Math.round(D.visibleArea(best)),
          在播: !best.paused,
          当前时间: isFinite(best.currentTime) ? Math.round(best.currentTime * 10) / 10 : null
        } : null,
        进度: (video && lastPct >= 0) ? Math.round(lastPct * 1000) / 10 + '%' : null
      };
    },
    // 最近 40 条 seek / play / ended 事件，真机排查用
    log() {
      return evLog.slice();
    },
    reset() {
      detach();
      html.classList.remove(ON_CLASS);
    }
  };
})();



  /* ---------- js/live.js ---------- */
/* 直播站精简（live.douyin.com）
 *
 * 直播站的结构几乎全是哈希类名（`Wn6sF12t` 之类），不能靠 class 定位。
 * 所以这里只用两类稳定线索：
 *   ① 语义标记：`data-e2e="gifts-container" / gifts-switch / recharge-btn /
 *      hour-rank-entrance / game-rank-entrance / exhibition-banner / page-footer`；
 *   ② 固定文案 + 几何：像顶栏的「充钻石 / 客户端 / 壁纸 / 投稿」、提示卡的
 *      「抖音APP」，都是短文案 + 小尺寸，再用尺寸条件收拢到按钮/卡片容器。
 * 命中后打 `data-dyc-live-hide`，由 css/content.css 隐藏（不删节点，可随时还原）。
 *
 * 刻意不动的部分：
 *   - 右侧聊天区与「在线观众」榜：隐藏榜单容器会连带聊天区布局异常（真机试过，
 *     右侧整片变空白），宁可保留；
 *   - 主播信息条、播放器控制、退出直播间按钮：删了就没法正常看/退出了。
 *
 * 性能：只有 live 站、开关开着时才动作；apply 时各规则最多扫一次，
 * 页面重渲染后由 main.js 的 2 秒看门狗调 verify() 补标。
 */
(() => {
  const D = window.__DYC;
  if (!D) return;

  const HIDE_ATTR = 'data-dyc-live-hide';
  const BACK = '[data-e2e="fullscreen-back"]';
  const GIFT_E2E = ['gifts-container', 'gifts-switch', 'recharge-btn'];
  const RANK_E2E = ['hour-rank-entrance', 'game-rank-entrance', 'exhibition-banner'];
  // 顶栏里的宣传入口（通知 / 消息 / 头像不在其中，保持原样）
  const HEAD_WORDS = ['充钻石', '客户端', '壁纸', '投稿'];
  const PROMO_WORDS = ['抖音APP', '抖音App', '下载抖音', '扫码下载'];

  let marks = [];

  // 直播间不只在独立域名 live.douyin.com 上：从搜索进入的直播间
  // （www.douyin.com/root/search/...&type=live）挂的是同一套直播间 DOM
  // （[data-e2e="living-container"]）。只认域名会让直播精简在这些页面完全不生效。
  const onLive = () => location.hostname.indexOf('live.douyin.com') >= 0 ||
    !!document.querySelector('[data-e2e="living-container"]');
  const onRoom = () => onLive() && !!document.querySelector('[data-e2e="living-container"]');
  const enabled = () => !D.settings || D.settings.liveClean !== false;

  // 分区开关：面板里可以逐项取消（礼物栏 / 榜单入口 / 页脚 / 下载引导 /
  // 顶栏推广 / 活动挂件 / 主播信息条）。
  // 缺字段、类型不对时一律按"开启"处理，避免旧设置把某项永久关掉。
  function parts() {
    const p = (D.settings && D.settings.liveParts) || {};
    return {
      head: p.head !== false,
      gifts: p.gifts !== false,
      ranks: p.ranks !== false,
      footer: p.footer !== false,
      promo: p.promo !== false,
      activity: p.activity !== false,
      anchor: p.anchor !== false
    };
  }

  function hide(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.hasAttribute(HIDE_ATTR) || el.matches(BACK) || el.querySelector(BACK)) return;
    el.setAttribute(HIDE_ATTR, '');
    marks.push(el);
  }

  function clear() {
    marks.forEach(el => el.removeAttribute(HIDE_ATTR));
    marks = [];
  }

  // 在 root 里按短文案找小元素，再向上收拢到不超过 maxW / maxH 的那层容器
  function hideByWords(root, words, maxW, maxH, limit) {
    if (!root) return;
    let n = 0;
    for (const el of root.querySelectorAll('div, span, a, p')) {
      if (++n > (limit || 240)) break;
      if (el.childElementCount > 3) continue;
      const t = D.textOf(el);
      if (!t || t.length > 16) continue;
      if (!words.some(w => t.indexOf(w) !== -1)) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) continue;
      if (r.width > maxW * 2 || r.height > maxH * 2) continue;
      let box = el;
      while (box.parentElement && box.parentElement !== root) {
        const pr = box.parentElement.getBoundingClientRect();
        if (pr.width > maxW || pr.height > maxH) break;
        box = box.parentElement;
      }
      hide(box);
    }
  }

  // 底部礼物栏 + 充值：从礼物列表向上收拢到"贴着底边、几乎整屏宽"的那一条
  function hideGiftBar() {
    let anchor = null;
    for (const e2e of GIFT_E2E) {
      anchor = document.querySelector('[data-e2e="' + e2e + '"]');
      if (anchor) break;
    }
    if (!anchor) return;
    let n = anchor;
    let best = anchor;
    for (let i = 0; i < 4 && n && n !== document.body; i++, n = n.parentElement) {
      const r = n.getBoundingClientRect();
      if (r.width > window.innerWidth * 0.7 && r.height >= 50 && r.height <= 150 &&
          r.top > window.innerHeight * 0.78) {
        best = n;
      }
    }
    hide(best);
  }

  // 画面上的「8434本场点赞」统计标签：纯展示，没有交互，挡在画面右下角。
  // 实测它的文案就是「数字 + 本场点赞」，外面还套了两三层同样宽度的容器，
  // 所以从文本节点向上收拢到"宽度不超过 260、高度不超过 60"的那一层再隐藏。
  function hideLikeStat() {
    let n = 0;
    for (const el of document.querySelectorAll('div, span')) {
      if (++n > 900) break;
      if (el.childElementCount > 1) continue;
      const t = D.textOf(el);
      if (!t || !/^\d+本场点赞$/.test(t)) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 40 || r.width > 220 || r.height < 12 || r.height > 40) continue;
      let box = el;
      while (box.parentElement && box.parentElement !== document.body) {
        const pr = box.parentElement.getBoundingClientRect();
        // 主播信息条也会显示本场点赞。不能跨过同级的退出按钮或主播头像。
        if (pr.width > 260 || pr.height > 60 || box.parentElement.childElementCount > 1) break;
        box = box.parentElement;
      }
      hide(box);
    }
  }

  // 顶部榜单入口（小时榜 / 游戏榜 / 展位 banner）：语义标记，直接隐藏
  function hideRankEntrance() {
    for (const e2e of RANK_E2E) {
      document.querySelectorAll('[data-e2e="' + e2e + '"]').forEach(hide);
    }
  }

  // 左上角的「活动挂件」（福袋 / 红包这类短触活动入口，带倒计时）：
  // 类名是哈希 + 稳定词 ShortTouchContainer；倒计时文案一直在变，按容器类名找最稳。
  // 真机（2026-12）：福袋在 ShortTouchContainer 里（Tn9oybzT __biz + redpacket）。
  function hideActivity() {
    document.querySelectorAll('[class*="ShortTouchContainer"]').forEach(hide);
  }

  // 左上角的主播信息条（头像 / 昵称 / 本场点赞 / 关注 / 更多）：
  // 从 rooom-info-bar-anchor 向上收拢到 __leftContainer 那一层（含关注按钮），
  // 找不到那层时退到 anchor 本身。旁边的「退出直播间」按钮不受影响。
  function hideHostBar() {
    const a = document.querySelector('[data-e2e="rooom-info-bar-anchor"]');
    if (!a) return;
    let box = a;
    let n = a;
    for (let i = 0; i < 6 && n && n !== document.body; i++, n = n.parentElement) {
      if (String(n.className || '').indexOf('__leftContainer') >= 0) { box = n; break; }
    }
    hide(box);
  }

  // 首页顶栏的「充钻石 / 客户端 / 壁纸 / 投稿」：只按文案 + 尺寸，不动通知 / 消息 / 头像
  function hideHeadExtras() {
    const head = document.querySelector('.live-head, header');
    if (!head) return;
    hideByWords(head, HEAD_WORDS, 170, 64, 240);
  }

  // 页脚（广告投放 / 协议 / 热门标签）：整块没有观看价值
  function hideFooter() {
    document.querySelectorAll('[data-e2e="page-footer"]').forEach(hide);
  }

  // 「手机在看的直播？」这类引导下载 App 的浮卡
  function hideAppPromo() {
    hideByWords(document.body, PROMO_WORDS, 480, 220, 400);
  }

  function apply() {
    const html = document.documentElement;
    if (!onLive()) {
      clear();
      html.classList.remove('dyc-live');
      return;
    }
    html.classList.add('dyc-live');
    clear();
    if (!enabled()) {
      D.log('live: 直播站精简已关闭');
      return;
    }
    const p = parts();
    if (p.head) hideHeadExtras();
    if (p.footer) hideFooter();
    if (p.gifts) { hideGiftBar(); hideLikeStat(); }
    if (p.ranks) hideRankEntrance();
    if (p.activity) hideActivity();
    if (p.anchor) hideHostBar();
    if (p.promo && onRoom()) hideAppPromo();
    try {
      html.setAttribute('data-dyc-live-state', JSON.stringify({
        room: onRoom(), n: marks.length, ts: Date.now()
      }));
    } catch (e) { /* 忽略 */ }
    D.log('live: 已精简', marks.length, '个区域');
  }

  // 播放器重渲染会把标记冲掉：只在"关键锚点还在、但没被标记"时补一次，开销很小。
  // 只检查面板里仍然勾选的分区，取消勾选的部分不再触发重算。
  function verify() {
    if (!onLive() || !enabled()) return;
    if (!document.documentElement.classList.contains('dyc-live')) {
      apply();
      return;
    }
    const p = parts();
    if (onRoom()) {
      // 退出按钮可能在精简标记之后才挂载。
      if (document.querySelector(BACK)?.closest('[' + HIDE_ATTR + ']')) { apply(); return; }
      if (p.gifts) {
        for (const e2e of GIFT_E2E) {
          const el = document.querySelector('[data-e2e="' + e2e + '"]');
          if (el && !el.closest('[' + HIDE_ATTR + ']')) {
            apply();
            return;
          }
        }
      }
      // 榜单入口比播放器晚一拍渲染：这里也要盯一眼，否则首次 apply 会漏掉
      if (p.ranks) {
        for (const e2e of RANK_E2E) {
          const el = document.querySelector('[data-e2e="' + e2e + '"]');
          if (el && !el.closest('[' + HIDE_ATTR + ']')) {
            apply();
            return;
          }
        }
      }
      // 活动挂件（福袋）与主播信息条同样是按需渲染的，晚出现要补标
      if (p.activity) {
        const el = document.querySelector('[class*="ShortTouchContainer"]');
        if (el && !el.closest('[' + HIDE_ATTR + ']')) { apply(); return; }
      }
      if (p.anchor) {
        const el = document.querySelector('[data-e2e="rooom-info-bar-anchor"]');
        if (el && !el.closest('[' + HIDE_ATTR + ']')) { apply(); return; }
      }
    }
    if (p.footer) {
      const footer = document.querySelector('[data-e2e="page-footer"]');
      if (footer && !footer.closest('[' + HIDE_ATTR + ']')) apply();
    }
  }

  D.live = {
    apply,
    verify,
    get count() { return marks.length; }
  };
})();



  /* ---------- js/ambient.js ---------- */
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



  /* ---------- js/main.js ---------- */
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



  /* ---------- js/health.js ---------- */
/* 启动自检 + 安全降级 + 诊断导出
 *
 * 抗改版的地基：抖音改结构时，扩展必须"知道自己坏了"，而不是默默误判、乱跳视频。
 * 这里只做三件事：
 *   1) 探测 6 个关键锚点，算出健康度；
 *   2) 关键锚点（信息流卡片 / 当前卡片 / <video>）缺失时置 D.safeMode = true，
 *      filter 会据此停止"跳视频"这类破坏性动作，只保留纯 CSS 视觉改动；
 *   3) 暴露 __DYC.diag()，一次性导出可复制的诊断 JSON。
 *
 * 性能：不做定时轮询。只在启动 1.2 秒后测一次，以及 html 的 class 变化时重测
 * （路由切换会改 dyc-feed，正好是重新评估的时机）。每次探测只查 6 个选择器。
 */
(() => {
  'use strict';
  const D = window.__DYC;
  if (!D) return;

  // weight 只用于健康度打分，不参与 safeMode 判定
  const CHECKS = [
    { key: 'feedItem', sel: '[data-e2e="feed-item"]', weight: 3, critical: true },
    { key: 'activeCard', sel: '[data-e2e="feed-active-video"]', weight: 3, critical: true },
    { key: 'video', sel: 'video', weight: 2, critical: true },
    { key: 'nextArrow', sel: '[data-e2e="video-switch-next-arrow"]', weight: 1 },
    { key: 'videoId', sel: '[data-e2e-vid]', weight: 1 },
    { key: 'nav', sel: '#douyin-navigation', weight: 1 },
    { key: 'clarity', sel: '.xgplayer-playclarity-setting, .douyin-player-playclarity-setting', weight: 1 }
  ];

  D.health = { ts: 0, route: '', items: {}, score: 0, total: 0, safeMode: false };
  D.safeMode = false;
  let announced = false;
  // 首屏可能还没渲染出信息流卡片：关键锚点缺失时先继续探测，别急着进安全模式。
  // 误判成安全模式会让"跳广告"看起来完全失灵，这比晚几秒降级更糟。
  let probeTries = 0;
  const PROBE_MAX = 8;
  const PROBE_GAP = 1200;

  function probe() {
    const feed = D.route.feed;
    const items = {};
    let score = 0;
    let total = 0;
    for (const c of CHECKS) {
      const ok = !!document.querySelector(c.sel);
      items[c.key] = ok;
      total += c.weight;
      if (ok) score += c.weight;
    }

    // 只在"刷视频"页面评估破坏性动作的可用性；其他页面本来就不跳视频。
    // 信息流卡片与在播视频都找不到时，跳视频很可能是在错误的卡片上乱切，必须停手。
    const criticalOk = (items.feedItem || items.activeCard) && items.video;

    // 首屏还没渲染出卡片：继续探测，暂不改 safeMode（避免把"加载慢"误判成"改版"）。
    // 关键锚点已经齐了、但辅助项（导航 / 清晰度组件）还没渲染时再多等两轮，
    // 否则健康度会显示成一个误导性的低分。
    const needMore = criticalOk ? (score < total && probeTries < 2) : (probeTries < PROBE_MAX);
    if (feed && needMore) {
      probeTries++;
      D.health = {
        ts: Date.now(),
        route: location.pathname,
        items,
        score,
        total,
        feed,
        safeMode: D.safeMode,
        waiting: true,
        probeTries
      };
      schedule(PROBE_GAP);
      return D.health;
    }
    if (criticalOk) probeTries = 0;

    const safeMode = feed && !criticalOk;

    const prev = D.safeMode;
    D.health = {
      ts: Date.now(),
      route: location.pathname,
      items,
      score,
      total,
      feed,
      safeMode
    };
    D.safeMode = safeMode;

    if (safeMode !== prev) {
      D.log(safeMode
        ? 'health: 关键选择器失效，进入安全模式（只保留视觉改动，不跳视频）'
        : 'health: 关键选择器正常，退出安全模式');
    }
    // 首次自检无条件打一行，方便确认"新代码确实注入了、自检确实跑过了"
    if (!announced) {
      announced = true;
      console.log(
        '%c[抖音净播] 自检',
        'color:#25f4ee;font-weight:bold',
        score + '/' + total,
        JSON.stringify(items),
        feed ? (safeMode ? '安全模式' : '正常') : '非信息流页面'
      );
    }
    D.log('health:', '健康度 ' + score + '/' + total, items, feed ? '' : '(非信息流页面)');

    // 把精简状态写到 DOM 上：外部（CDP / 控制台一行代码）不用进隔离世界也能看到
    // 当前到底挂了哪条视频、判定有没有命中。定位"时好时坏"最省事的入口。
    try {
      const pv = D.playingVideo();
      const card = pv ? pv.closest('[data-e2e="feed-active-video"], [data-e2e="feed-item"]') : null;
      const fp = feed && D.filter && D.filter.probe ? (D.filter.probe() || {}) : {};
      document.documentElement.setAttribute('data-dyc-health', JSON.stringify({
        safe: safeMode,
        score,
        total,
        gen: D.gen,
        vid: card ? card.getAttribute('data-e2e-vid') : null,
        hit: fp.hit || null,
        live: fp.live || null,
        paused: pv ? pv.paused : null,
        vis: pv ? Math.round(D.visibleArea(pv)) : 0
      }));
    } catch (e) { /* 忽略 */ }

    return D.health;
  }

  D.diag = () => {
    const v = D.playingVideo();
    return {
      版本: D.VER,
      时间: new Date().toISOString(),
      页面: {
        路由: location.pathname + location.search,
        信息流: D.route.feed,
        能力: D.route,
        安全模式: D.safeMode === true,
        焦点: document.hasFocus(),
        可见: !document.hidden
      },
      自检: D.health,
      代次: D.gen,
      视频: v ? {
        实测: (v.videoWidth || 0) + 'x' + (v.videoHeight || 0),
        时长: v.duration,
        当前: Math.round((v.currentTime || 0) * 10) / 10,
        暂停: v.paused,
        静音: v.muted,
        卡片: (() => {
          const card = D.feedCard(v);
          return card ? {
            有卡片: true,
            视频ID: (function () {
              const a = card.querySelector('a[href*="/video/"]') || (card.closest && card.closest('a[href*="/video/"]'));
              const href = a ? (a.getAttribute('href') || '') : '';
              const m = /\/video\/(\d{8,})/.exec(href);
              return m ? m[1] : null;
            })()
          } : { 有卡片: false };
        })()
      } : null,
      清晰度: D.quality && D.quality.probe ? D.quality.probe() : null,
      过滤: D.filter && D.filter.probe ? D.filter.probe() : null,
      进度: D.progress && D.progress.probe ? D.progress.probe() : null,
      布局标记: {
        导航隐藏项: document.querySelectorAll('[data-dyc-nav-hide]').length,
        顶栏隐藏项: document.querySelectorAll('[data-dyc-hide]').length,
        浮层标记: document.querySelectorAll('[data-dyc-ui]').length
      }
    };
  };

  // 控制台手动导出（也可以直接 __DYC.diag() 看对象）
  D.exportDiag = () => {
    const json = JSON.stringify(D.diag(), null, 2);
    console.log('[抖音净播] 诊断\n' + json);
    return json;
  };

  // 只在需要时测：启动后一次 + 路由切换时
  let timer = 0;
  function schedule(delay) {
    clearTimeout(timer);
    timer = setTimeout(probe, delay);
  }
  schedule(1200);

  // 路由由主控统一通知，避免鼠标移动、浮层显隐等 class 变化反复触发重扫。
  D.checkRouteHealth = () => {
    probeTries = 0;
    schedule(400);
  };
})();


  // ===== 4. 设置面板（Shadow DOM 悬浮，复用 popup.html / popup.css / popup.js）=====
  const PANEL_CSS = "/* 抖音净播 · 设置面板\n *\n * 设计取向：克制、留白、单一强调色。\n * 浅灰底 + 白卡片 + 细分隔线，靠间距与字重建立层级，不用大色块。\n * 强调色只给\"已开启\"和可点击的动作，其余一律低对比，避免一眼看过去乱。\n * 自动跟随系统深浅色。\n */\n:host {\n  --bg: #f5f6f8;\n  --card: #ffffff;\n  --fg: #16181d;\n  --muted: #606876;\n  --line: #e9ebf0;\n  --line-soft: #f1f3f6;\n  --soft: #f1f2f5;\n  --accent: #db204c;\n  --accent-soft: rgba(254, 44, 85, .07);\n  --ok: #22c55e;\n  --shadow: 0 1px 2px rgba(16, 18, 24, .04), 0 10px 24px -16px rgba(16, 18, 24, .22);\n  --radius: 12px;\n}\n\n@media (prefers-color-scheme: dark) {\n  :host {\n    --bg: #0e1013;\n    --card: #16181d;\n    --fg: #e8eaee;\n    --muted: #9aa0ac;\n    --line: #24272e;\n    --line-soft: #1d2026;\n    --soft: #1c1f25;\n    --accent: #ff6180;\n    --accent-soft: rgba(255, 59, 97, .12);\n    --shadow: 0 1px 2px rgba(0, 0, 0, .3), 0 12px 28px -18px rgba(0, 0, 0, .8);\n  }\n}\n\n* { box-sizing: border-box; }\n\n.panel {\n  width: 440px;\n  margin: 0;\n  padding: 0;\n  background: var(--bg);\n  color: var(--fg);\n  font: 13px/1.5 \"PingFang SC\", \"HarmonyOS Sans SC\", \"Source Han Sans SC\",\n    \"Microsoft YaHei UI\", \"Microsoft YaHei\", system-ui, sans-serif;\n  font-variant-numeric: tabular-nums;\n  -webkit-font-smoothing: antialiased;\n}\n\n/* 面板高度固定，由 main 自己滚动。\n * 以前是 body 设 max-height 600 + overflow auto，结果内容一多整页被撑高，\n * Chrome 弹窗只能在窗口底边处硬截断，「页面元素」最后几项（含 AI）露不出来也点不到。\n * 现在头部与底部固定，中间列表滚动，任何一项都能滚到。 */\n\n.panel {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  height: 600px;\n  max-height: 600px;\n  overflow: hidden;\n}\n\nmain::-webkit-scrollbar { width: 8px; }\nmain::-webkit-scrollbar-thumb {\n  background: rgba(124, 130, 142, .28);\n  border-radius: 99px;\n  border: 2px solid transparent;\n  background-clip: content-box;\n}\n\n/* ---------- 顶部 ---------- */\n.top {\n  flex: none;\n  position: sticky;\n  top: 0;\n  z-index: 2;\n  padding: 12px 16px 8px;\n  background: var(--bg);\n  border-bottom: 1px solid var(--line-soft);\n}\n\n.top-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.brand {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n\n/* 右上角 GitHub 入口：低对比的图标按钮，悬停才提亮 */\n.icon-btn {\n  width: 28px;\n  height: 28px;\n  flex: none;\n  display: grid;\n  place-items: center;\n  border-radius: 8px;\n  color: var(--muted);\n  text-decoration: none;\n  transition: background .16s, color .16s;\n}\n\n.icon-btn:hover {\n  background: var(--soft);\n  color: var(--fg);\n}\n\n.icon-btn:focus-visible {\n  outline: none;\n  color: var(--fg);\n  box-shadow: 0 0 0 2px var(--accent-soft);\n}\n\n.logo {\n  width: 30px;\n  height: 30px;\n  border-radius: 9px;\n  flex: none;\n  box-shadow: 0 1px 3px rgba(16, 18, 24, .12);\n}\n\n.brand-text {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n  min-width: 0;\n}\n\n.name {\n  font-size: 15px;\n  font-weight: 600;\n  letter-spacing: .01em;\n}\n\n.ver {\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: .03em;\n  color: var(--muted);\n  padding: 1px 5px;\n  border-radius: 5px;\n  background: var(--soft);\n}\n\n.status {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.dot {\n  width: 6px;\n  height: 6px;\n  flex: none;\n  border-radius: 50%;\n  background: #c2c6cf;\n  transition: background .2s;\n}\n\n.panel[data-conn=\"on\"] .dot {\n  background: var(--ok);\n  box-shadow: 0 0 0 3px rgba(34, 197, 94, .14);\n}\n\n#status {\n  font-size: 11px;\n  color: var(--muted);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n/* GitHub 更新提示：只在发现新版本时出现，整条可点 */\n.update-bar {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  width: 100%;\n  margin-top: 8px;\n  padding: 6px 9px;\n  border: 1px solid rgba(254, 44, 85, .28);\n  border-radius: 8px;\n  background: var(--accent-soft);\n  color: var(--accent);\n  font: inherit;\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 1.4;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color .16s;\n}\n\n.update-bar[hidden] { display: none; }\n\n.update-bar:hover { border-color: var(--accent); }\n\n.update-bar:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 2px var(--accent-soft);\n}\n\n.update-dot {\n  width: 6px;\n  height: 6px;\n  flex: none;\n  border-radius: 50%;\n  background: var(--accent);\n}\n\n.update-text {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.update-arrow { flex: none; }\n\n/* ---------- 卡片 ---------- */\nmain {\n  display: flex;\n  flex-direction: column;\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  gap: 10px;\n  padding: 12px 14px 4px;\n}\n\n.card {\n  padding: 13px 15px 6px;\n  border: 1px solid var(--line);\n  border-radius: var(--radius);\n  background: var(--card);\n  box-shadow: var(--shadow);\n}\n\nh2 {\n  margin: 1px 0 4px;\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: .08em;\n  color: var(--muted);\n}\n\n/* ---------- 行 ---------- */\n.row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 9px 0;\n  cursor: pointer;\n}\n\n.row + .row {\n  border-top: 1px solid var(--line-soft);\n}\n\n.row.sub-row { padding-left: 18px; }\n.row.sub-row[hidden] { display: none; }\n.row.sub-row:has(input:disabled) { opacity: .55; cursor: default; }\n.row.sub-row input:disabled { cursor: default; }\n\n.row-static { cursor: default; }\n\n/* 带箭头展开的标题行：整行不再可点，避免误切开关 */\n.row-head { cursor: default; }\n\n.row-main {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n\n.row-title {\n  font-size: 13px;\n  font-weight: 500;\n  letter-spacing: .01em;\n  transition: color .16s;\n}\n\n.row-desc {\n  margin-top: 2px;\n  font-size: 11px;\n  line-height: 1.45;\n  color: var(--muted);\n}\n\nlabel.row:hover .row-title { color: var(--accent); }\n\n/* ---------- 下拉选择（清晰度上限） ---------- */\n.select {\n  appearance: none;\n  -webkit-appearance: none;\n  flex: none;\n  height: 26px;\n  padding: 0 22px 0 9px;\n  border: 1px solid var(--line);\n  border-radius: 7px;\n  background-color: var(--card);\n  background-image: url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23888' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\");\n  background-repeat: no-repeat;\n  background-position: right 7px center;\n  color: var(--fg);\n  font-size: 12px;\n  cursor: pointer;\n}\n.select:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--accent-soft); }\n\n/* ---------- 开关 ---------- */\n.switch {\n  appearance: none;\n  -webkit-appearance: none;\n  position: relative;\n  width: 36px;\n  height: 20px;\n  margin: 0;\n  flex: none;\n  border-radius: 999px;\n  background: #dfe2e8;\n  cursor: pointer;\n  transition: background .18s;\n  outline: none;\n}\n\n@media (prefers-color-scheme: dark) {\n  .switch { background: #34383f; }\n}\n\n.switch::after {\n  content: \"\";\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: #fff;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, .2);\n  transition: transform .2s cubic-bezier(.3, .8, .4, 1);\n}\n\n.switch:checked { background: var(--accent); }\n.switch:checked::after { transform: translateX(16px); }\n.switch:focus-visible { box-shadow: 0 0 0 3px var(--accent-soft); }\n\n/* ---------- 分段 ---------- */\n.seg {\n  display: flex;\n  gap: 2px;\n  padding: 3px;\n  margin: 2px 0 2px;\n  border-radius: 10px;\n  background: var(--soft);\n}\n\n.seg label {\n  flex: 1;\n  position: relative;\n  cursor: pointer;\n}\n\n.seg input {\n  position: absolute;\n  opacity: 0;\n  pointer-events: none;\n}\n\n.seg span {\n  display: block;\n  padding: 6px 4px;\n  border-radius: 8px;\n  text-align: center;\n  font-size: 12px;\n  color: var(--muted);\n  transition: background .16s, color .16s, box-shadow .16s;\n}\n\n.seg input:checked + span {\n  background: var(--card);\n  color: var(--fg);\n  font-weight: 600;\n  box-shadow: 0 1px 3px rgba(16, 18, 24, .1);\n}\n\n.seg input:focus-visible + span {\n  box-shadow: 0 0 0 2px var(--accent-soft);\n}\n\n/* ---------- 手动屏蔽：关键词输入与规则列表 ---------- */\n.rule-add {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 2px 0 6px;\n}\n\n.rule-input {\n  flex: 1;\n  min-width: 0;\n  height: 30px;\n  padding: 0 10px;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: var(--soft);\n  color: inherit;\n  font-size: 12px;\n  outline: none;\n}\n\n.rule-input:focus {\n  border-color: var(--accent);\n}\n\n.rule-input::placeholder {\n  color: var(--muted);\n}\n\n.rule-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin: 2px 0 8px;\n}\n\n.rule-list:empty {\n  display: none;\n}\n\n.rule-item {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 3px 4px 3px 8px;\n  border-radius: 999px;\n  background: var(--soft);\n  font-size: 11px;\n  max-width: 100%;\n}\n\n.rule-item > span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 160px;\n}\n\n.rule-item button {\n  width: 16px;\n  height: 16px;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: var(--muted);\n  font-size: 12px;\n  line-height: 1;\n  cursor: pointer;\n}\n\n.rule-item button:hover {\n  background: var(--line);\n  color: inherit;\n}\n\n/* 「页面元素」折叠卡片：标题 + 一键开关 + 展开箭头 */\n.card-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 1px 0 4px;\n}\n\n.card-head h2 {\n  flex: 1;\n  margin: 0;\n}\n\n.mini-switch {\n  display: inline-flex;\n  align-items: center;\n}\n\n.mini-switch input {\n  width: 14px;\n  height: 14px;\n  margin: 0;\n  accent-color: var(--accent);\n  cursor: pointer;\n}\n\n.arrow-btn {\n  display: grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  padding: 0;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: var(--card);\n  color: var(--muted);\n  cursor: pointer;\n}\n\n.arrow-btn:hover {\n  border-color: var(--muted);\n}\n\n.arrow-btn svg {\n  transition: transform .18s ease;\n}\n\n.arrow-btn[aria-expanded=\"true\"] svg {\n  transform: rotate(180deg);\n}\n\n.fold {\n  margin: 4px 0 8px;\n  padding: 10px 11px;\n  border-radius: 10px;\n  background: var(--soft);\n}\n\n.fold-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 8px;\n  font-size: 11px;\n  color: var(--muted);\n}\n\n.link-btn {\n  padding: 0;\n  border: 0;\n  background: none;\n  color: var(--accent);\n  font-size: 11px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.link-btn:hover { text-decoration: underline; }\n\n.nav-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n.chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 9px;\n  border: 1px solid var(--line);\n  border-radius: 999px;\n  background: var(--card);\n  font-size: 12px;\n  cursor: pointer;\n  user-select: none;\n  transition: border-color .15s, background .15s, color .15s;\n}\n\n.chip:hover { border-color: #cfd2dc; }\n\n.chip input {\n  width: 12px;\n  height: 12px;\n  margin: 0;\n  accent-color: var(--accent);\n  cursor: pointer;\n}\n\n.chip:has(input:checked) {\n  border-color: rgba(254, 44, 85, .4);\n  background: var(--accent-soft);\n}\n\n/* 依赖项被隐藏时（例如勾「顶栏」后「搜索框」失去意义），整枚 chip 灰显禁用 */\n.chip.is-disabled {\n  opacity: .4;\n  pointer-events: none;\n}\n\n/* ---------- 颜色 ---------- */\n.hex {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 10px;\n  letter-spacing: .04em;\n  color: var(--muted);\n}\n\n.color-line {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n/* 自定义取色：外圈彩虹环 + 内圈当前颜色，和预设色块区分开，也不会出现两个相同的圆 */\n.color-pick {\n  width: 26px;\n  height: 26px;\n  flex: none;\n  display: grid;\n  place-items: center;\n  border-radius: 50%;\n  background: conic-gradient(from 90deg, #ff4d4f, #ffb020, #ffe600, #00e676, #25f4ee, #3b82f6, #a855f7, #ff4d4f);\n  cursor: pointer;\n  transition: transform .15s;\n}\n\n.color-pick:hover { transform: scale(1.08); }\n\n.color-input {\n  width: 18px;\n  height: 18px;\n  padding: 0;\n  border: 2px solid var(--card);\n  border-radius: 50%;\n  background: var(--card);\n  cursor: pointer;\n}\n\n.color-input::-webkit-color-swatch-wrapper { padding: 0; }\n.color-input::-webkit-color-swatch {\n  border: 0;\n  border-radius: 50%;\n}\n\n.presets {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 7px;\n}\n\n.swatch {\n  width: 20px;\n  height: 20px;\n  padding: 0;\n  border: 1px solid rgba(18, 18, 24, .12);\n  border-radius: 50%;\n  background: var(--sw);\n  cursor: pointer;\n  transition: transform .15s, box-shadow .15s;\n}\n\n.swatch:hover { transform: scale(1.12); }\n\n.swatch[aria-pressed=\"true\"] {\n  box-shadow: 0 0 0 2px var(--soft), 0 0 0 4px var(--sw);\n}\n\n.swatch:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 2px var(--soft), 0 0 0 4px var(--accent);\n}\n\n/* ---------- 提示 ---------- */\n.hint {\n  margin: 6px 0 8px;\n  font-size: 11px;\n  line-height: 1.5;\n  color: var(--muted);\n}\n\n/* ---------- 底部 ---------- */\n.foot {\n  flex: none;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 10px 16px 14px;\n  border-top: 1px solid var(--line-soft);\n}\n\n.ghost {\n  padding: 6px 11px;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: var(--card);\n  color: var(--fg);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: border-color .15s, background .15s;\n}\n\n.ghost:hover {\n  border-color: #cfd2dc;\n  background: var(--soft);\n}\n\n.foot-note {\n  font-size: 10px;\n  color: var(--muted);\n}\n\n/* ---------- 轻提示 ---------- */\n.toast {\n  position: absolute;\n  left: 50%;\n  bottom: 52px;\n  transform: translateX(-50%) translateY(4px);\n  padding: 6px 14px;\n  border-radius: 999px;\n  background: rgba(18, 18, 24, .9);\n  color: #fff;\n  font-size: 12px;\n  pointer-events: none;\n  opacity: 0;\n  transition: opacity .18s, transform .18s;\n}\n\n.toast:not([hidden]) {\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n\n.toast[hidden] { display: none; }\n\n.amb-warning { color: #b56220; }\n.amb-line, .amb-rate { display: flex; align-items: center; gap: 8px; font-size: 12px; min-height: 32px; }\n.amb-line { display: grid; grid-template-columns: 66px 1fr 36px; }\n.amb-line input { min-width: 0; width: 100%; margin: 0; accent-color: var(--accent); }\n.amb-line output { text-align: right; font-variant-numeric: tabular-nums; color: var(--muted); }\n.amb-rate { justify-content: space-between; margin-top: 6px; }\n\n\n\n/* 分区导航和搜索 */\n[hidden] { display: none !important; }\nbutton, input, select { font-family: inherit; }\nbutton:focus-visible, input:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n.top, .tabs, .foot { background: var(--card); }\n.top-row { gap: 6px; }\n.finder { flex: 1; min-width: 0; display: flex; align-items: center; gap: 6px; margin-left: 8px;\n  background: var(--soft); color: var(--muted); border-radius: 8px; padding: 0 9px; }\n.finder:focus-within { box-shadow: 0 0 0 1px var(--accent); }\n#findSetting { background: transparent; color: var(--fg); border: 0; outline: 0; min-width: 0; width: 100%; height: 31px; font-size: 12px; }\n#matches { position: absolute; top: 100%; right: 14px; left: 14px; padding: 8px; max-height: min(300px, 52vh);\n  overflow: auto; background: var(--card); box-shadow: 0 10px 36px #0003; border: 1px solid var(--line); border-radius: 10px; }\n#matches button { display: flex; justify-content: space-between; width: 100%; color: var(--fg); background: none;\n  border: 0; border-radius: 6px; padding: 9px; cursor: pointer; }\n#matches small { color: var(--muted); }\n#matches button:hover, #matches button:focus, .located { background: var(--accent-soft); }\n.located { outline: 1px solid var(--accent); outline-offset: 2px; border-radius: 6px; }\n.tabs { display: flex; flex: none; padding: 0 12px 9px; gap: 3px; border-bottom: 1px solid var(--line); }\n.tabs button { color: var(--muted); background: transparent; border: none; border-radius: 8px; cursor: pointer;\n  display: flex; align-items: center; justify-content: center; gap: 5px; height: 34px; flex: 1; font-size: 13px; }\n.tabs button:hover { background: var(--soft); }\n.tabs [aria-selected=true] { background: var(--accent-soft); color: var(--accent); font-weight: 650; }\n[role=tabpanel] { display: grid; gap: 10px; flex: none; min-width: 0; padding-bottom: 10px; }\nh2 { display: flex; align-items: center; gap: 7px; color: var(--fg); font-size: 13px; letter-spacing: .02em; font-weight: 650; }\nh2::before { content: ''; width: 3px; height: 13px; border-radius: 4px; background: var(--accent); }\n.card { padding: 12px 15px 7px; box-shadow: 0 2px 6px #11182705; }\n.row-title { font-size: 13px; }\n.row-desc, .hint, .fold-head { font-size: 12px; }\n.row.sub-row { padding: 7px 10px 7px 14px; background: var(--soft); border-left: 2px solid var(--line); border-radius: 6px; }\n.row.sub-row + .sub-row { margin-top: 2px; }\n.row.sub-row .row-title { font-size: 12px; }\n.row:has(input:disabled), .chip:has(:disabled), .arrow-btn:disabled, .amb-rate:has(:disabled) { opacity: .62; cursor: default; }\n:disabled { cursor: not-allowed !important; }\n.chip:has(:disabled) { background: var(--soft); border-color: var(--line); }\n.mini-switch { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--muted); }\n.nav-list { display: grid; grid-template-columns: repeat(auto-fit,minmax(99px,1fr)); }\n#ambientStyle .nav-list { grid-template-columns: repeat(2,minmax(0,1fr)); }\n.chip { border-radius: 7px; padding: 6px 7px; overflow-wrap: anywhere; }\n.chip input { flex: none; }\n.amb-line { min-height: 34px; }\n#ambientStyle details { margin-top: 8px; border-top: 1px solid var(--line); }\n#ambientStyle summary { padding: 11px 0 4px; font-size: 12px; font-weight: 600; cursor: pointer; }\n#ambientStyle summary:hover, #ambientStyle details[open] summary { color: var(--accent); }\n#ambientStyle summary::after { content: attr(data-value); float: right; color: var(--muted); font-weight: 400; font-variant-numeric: tabular-nums; }\n.dependency { color: var(--muted); margin: 6px 0; }\n.foot { padding: 8px 15px; flex-direction: row-reverse; }\n.ghost { flex: none; }\n.status { margin: 0; }\n.toast { z-index: 4; width: max-content; max-width: 90%; }\n@media (prefers-color-scheme: dark) {\n  .amb-warning { color: #efb374; }\n  .select { color-scheme: dark; }\n}\n@media (max-width: 400px) {\n  .tabs svg, .ver { display: none; }\n  .seg span { font-size: 11px; padding-inline: 2px; }\n  .fold-head { flex-wrap: wrap; }\n  .presets { flex-wrap: wrap; }\n}\n\n.toast.saved { bottom: 9px; font-size: 11px; color: var(--muted); background: var(--card); padding: 5px; }\n@media (max-width: 400px) {\n  .toast.saved { left: 12px; transform: none; }\n  .foot:has(+ .toast.saved:not([hidden])) .status { visibility: hidden; }\n  .top { padding-inline: 10px; }\n  .finder { margin-left: 0; }\n  .brand { gap: 5px; }\n  .tabs { padding-inline: 5px; }\n  .tabs button { padding: 0; }\n  .amb-line { grid-template-columns: 62px minmax(0,1fr) 34px; }\n  .seg label { min-width: 0; }\n  .nav-list, #ambientStyle .nav-list { grid-template-columns: repeat(2,minmax(0,1fr)); }\n}\n\n#suspend[aria-pressed=\"true\"] { color: var(--accent); background: var(--accent-soft); }\n.foot { gap: 6px; flex-wrap: wrap; }\n.foot .ghost { padding-inline: 8px; }\n.foot .status { min-width: 0; flex: 1 1 88px; }\n\n\n/* ---------- 油猴版：悬浮面板外观 ---------- */\n:host { all: initial; display: block; }\n:host([hidden]) { display: none !important; }\n.panel {\n  width: min(440px, calc(100vw - 32px));\n  max-height: calc(100vh - 72px);\n  border-radius: 14px;\n  overflow: hidden;\n  border: 1px solid var(--line);\n  box-shadow: 0 18px 48px rgba(0, 0, 0, .34);\n}\n";
  const PANEL_HTML = "\n  <header class=\"top\">\n    <div class=\"top-row\">\n      <div class=\"brand\">\n        <img class=\"logo\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAFSUlEQVR4nN2aW2wUVRjHf2fO7G633bKtLa0QQCBcTCPFGrzfEhUw+GQQ5cknY4IanggPJpKgIUqID2hIjIlEHwxqjMGooTE+iHJJCDE+KA0Xa6EoKKX0Qrvt7pz5zDk7bRalKtvdpeVLvt2Z3bn8/+e7njMDV4ou2F4KbAUOA71ACEiFNIzueTjCsHQCjFcFXw/sBAYqCFj+QwciTPUTkRj7YQVwsuDEADAVHn0psIKJMIz9djLCeAWJsY22glHPXifQ8i9ksgXWaCvE7gF1QGd0QG4KAJYJdAxbZ4TZYnfy1jQAL3/DaDE7WQRkrqOvSxHuZCLMi6wJngWqoj8VpRClQGvw8hbWSqFLdGnyGCXCbLFzpICVTBM1EeYjlk0fkC6JBezIi6Dr66hqu4Ns9xlyv3RyX/ImfBSHhnsIxN5m0iIR1v6xndKo1u67+rFH5DYRad79rtv/Y/lTIsuelpTni4dyWqp7eqUYjn+Oj5AzWapXrSTZ0sKF7m4knmRj42JCe19l819pYsKjHKI88ATd0MCCr7+kbv0T0NPDtqZWts++HSXiiGjrclOSgAsHhUhIormZ5K6XUW+8hGjYnF7C/sUraUnMwMjkSZTNhRQe2ZOnMD0X0SZkZP1qej98DRpquF+nObxkNWtqZzkSk3Gn8hAIDQqfoX3tdD66mlzXWQKTY13LXPbu2gRxzQzx+Gz+g7Ql6xAEr0hLlM2FrOjaFJePdTC4bhOJo8e5GAQ817qYzQ8sINd3iUSsitebl7l0kv+YYgQwoavGeiDD6IZtcPwUTeKzY/ks3uw57urGXckGGv2EC2o15QhYCUOorSH47Rz9ez5BlKKxeTbvjZzF5EZI6xiNOu4OVUVQKD+BMRK+T3Cm23mKNoaLGAbDnAvg3CSqc2UIWLEgbYNnDCMn7MQK4p7P+SDD74FtLG0YyBQl4PrHkKo7V6C1ZnDv5yz0ElRXpdk3eJ5MaFw9KMYOPpUQE+KlUgzs+Zjc6V+RI0c5o+Js7jrIV/1n3SHFelFlCNjClkgwfPAAQwcPOINckCw7/jw2fojrkaZ6DHh+HOXnx8yS8FUxeaecFrDVNKqoqkDHJQyRMBifUgUlmBuUhoDNLhZMkAenRdxiTlaKySuVJmDnvcbO8CCWTpPzFIO+T8peXMcYVV5R6bEyBCz4MKTm8VU0vLCBkWUttPoxns9keQihZuYiemc9zM1+ksHsSNENW3kIROAbt75C05atDBCwJpvlHeWTcANu48EjFasBpTFlsoJfzElKa8QYUmufZOaWVxke6GEO8LZfRYIcgQnR8YTjYCTEL7JRKxsBO9Oy2aZ+44uoMMuQCM/EEqSUcsFr06Mb8JydF1hRDIfGVdxSi3fNZ1hwoeDVpojNvwUJRlHaYz75ViAPOD9xl44uQjv/9Tw6RgfISlh0y1DyQia5AAkCh9Vl0LF1Dtd5xqCvD9n/A2EyjieK3Ze63HmldiWv2K5SMhky336HTtTiGcP3Qc59e77GVCUJdn6EnD5HoraeL3o7+bS/27XOJVrYukKufUFJKae6uUnmftMut4ajslAC2SNGzKU+ke0fiCxZK0Hrenl/zt1S7fliPSqKjJKqKno2Gi0jWkneew/+vHkMDfaz9McOWs5fxk/X8lOmj59H3OrfePtQalGTum4BiYnEuo2UsRarSS/uWhKe5xayXNtsu86IVCjFt8n/d3HXBvGJAp+6drFgjXEZyRa3MAxdoFotE3gK8J6wBNrL6KLlEokwt0/7R0zcCA/5vOn+mFVP9wfd0/5VgxviZQ+u8se0eN3mL9k9m1fKFsTLAAAAAElFTkSuQmCC\" alt=\"\">\n        <div class=\"brand-text\">\n          <span class=\"name\">抖音净播</span>\n          <span id=\"ver\" class=\"ver\"></span>\n        </div>\n      </div>\n      <div class=\"finder\">\n        <svg viewBox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><circle cx=\"10\" cy=\"10\" r=\"6.5\"/><path d=\"m15 15 6 6\"/></svg>\n        <input type=\"search\" id=\"findSetting\" placeholder=\"搜索设置\" aria-label=\"搜索设置\" autocomplete=\"off\" aria-controls=\"matches\">\n        <div id=\"matches\" hidden></div>\n      </div>\n      <a id=\"repoLink\" class=\"icon-btn\" href=\"https://github.com/XLNC-L/douyin-clean\" target=\"_blank\" rel=\"noopener\" title=\"GitHub 仓库\" aria-label=\"打开 GitHub 仓库\">\n        <svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"currentColor\" aria-hidden=\"true\">\n          <path d=\"M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z\"/>\n        </svg>\n      </a>\n      <button id=\"dycPanelClose\" class=\"icon-btn\" type=\"button\" title=\"关闭面板\" aria-label=\"关闭设置面板\">\n        <svg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M4 4l8 8M12 4l-8 8\"/></svg>\n      </button>\n    </div>\n\n    <button id=\"updateBar\" class=\"update-bar\" type=\"button\" hidden>\n      <span class=\"update-dot\" aria-hidden=\"true\"></span>\n      <span id=\"updateText\" class=\"update-text\">发现新版本</span>\n      <svg class=\"update-arrow\" viewBox=\"0 0 12 12\" width=\"11\" height=\"11\" aria-hidden=\"true\"><path d=\"M4.5 2.5 8 6l-3.5 3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>\n    </button>\n  </header>\n\n  <nav class=\"tabs\" role=\"tablist\" aria-label=\"设置分类\">\n    <button type=\"button\" role=\"tab\" id=\"tab-play\" aria-controls=\"page-play\" aria-selected=\"true\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 5v14l11-7z M3 5v14\"/></svg>播放</button>\n    <button type=\"button\" role=\"tab\" id=\"tab-ambient\" aria-controls=\"page-ambient\" aria-selected=\"false\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 3q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9ZM19 2v6m-3-3h6\"/></svg>氛围</button>\n    <button type=\"button\" role=\"tab\" id=\"tab-ui\" aria-controls=\"page-ui\" aria-selected=\"false\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h18v16H3z M3 9h18 M15 9v11\"/></svg>界面</button>\n    <button type=\"button\" role=\"tab\" id=\"tab-nav\" aria-controls=\"page-nav\" aria-selected=\"false\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h18v16H3z M10 4v16 M6 8h1m-1 4h1m-1 4h1\"/></svg>导航</button>\n    <button type=\"button\" role=\"tab\" id=\"tab-filter\" aria-controls=\"page-filter\" aria-selected=\"false\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 5h18l-7 8v5l-4 2v-7z\"/></svg>过滤</button>\n  </nav>\n  <main class=\"stack\">\n    <div role=\"tabpanel\" id=\"page-play\" aria-labelledby=\"tab-play\">\n      <section class=\"card\">\n        <h2>画质与画面</h2>\n        <label class=\"row\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">自动最高清晰度</span>\n            <span class=\"row-desc\">播放时自动选择上限内的最高画质</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"quality\">\n        </label>\n        <label class=\"row sub-row\" id=\"qualityCapRow\" hidden>\n          <span class=\"row-main\">\n            <span class=\"row-title\">清晰度上限</span>\n            <span class=\"row-desc\">4K 换流卡顿时可选 1080P</span>\n          </span>\n          <select class=\"select\" id=\"qualityCap\">\n            <option value=\"max\">最高</option>\n            <option value=\"1080\">1080P</option>\n            <option value=\"720\">720P</option>\n          </select>\n        </label>\n        <label class=\"row\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">展开右侧栏时保留完整画面</span>\n            <span class=\"row-desc\">评论、详情或作品列表打开时等比缩放</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"fitOnComment\">\n        </label>\n      </section>\n      <section class=\"card\">\n        <h2>自动暂停与恢复</h2>\n        <label class=\"row\" id=\"pauseRow\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">失焦自动暂停</span>\n            <span class=\"row-desc\">切到其他窗口或标签页时暂停播放</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"pause\" aria-controls=\"resumeOnFocusRow excludeManualFocusRow\">\n        </label>\n        <label class=\"row sub-row\" id=\"resumeOnFocusRow\" data-parent=\"pause\" hidden>\n          <span class=\"row-main\">\n            <span class=\"row-title\">聚焦自动播放</span>\n            <span class=\"row-desc\">回到当前窗口和标签页时播放</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"resumeOnFocus\" disabled>\n        </label>\n        <label class=\"row sub-row\" id=\"excludeManualFocusRow\" data-parent=\"pause\" hidden>\n          <span class=\"row-main\">\n            <span class=\"row-title\">排除手动暂停</span>\n            <span class=\"row-desc\">手动暂停后，重新聚焦也不播放</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"excludeManualFocus\" disabled>\n        </label>\n        <label class=\"row\" id=\"pauseOnLeaveRow\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">鼠标离开页面自动暂停</span>\n            <span class=\"row-desc\">鼠标移出网页内容区域时暂停播放</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"pauseOnLeave\" aria-controls=\"resumeOnEnterRow excludeManualMouseRow\">\n        </label>\n        <label class=\"row sub-row\" id=\"resumeOnEnterRow\" data-parent=\"pauseOnLeave\" hidden>\n          <span class=\"row-main\">\n            <span class=\"row-title\">鼠标进入页面自动播放</span>\n            <span class=\"row-desc\">鼠标移回网页内容区域时播放</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"resumeOnEnter\" disabled>\n        </label>\n        <label class=\"row sub-row\" id=\"excludeManualMouseRow\" data-parent=\"pauseOnLeave\" hidden>\n          <span class=\"row-main\">\n            <span class=\"row-title\">排除手动暂停</span>\n            <span class=\"row-desc\">手动暂停后，鼠标移回也不播放</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"excludeManualMouse\" disabled>\n        </label>\n        <label class=\"row\" id=\"excludeLivePauseRow\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">自动暂停排除直播间</span>\n            <span class=\"row-desc\">两种自动暂停和恢复均不影响直播间</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"excludeLivePause\">\n        </label>\n      </section>\n      <section class=\"card\">\n        <h2>播放操作</h2>\n        <label class=\"row\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">屏蔽双击点赞</span>\n            <span class=\"row-desc\">双击画面不再点赞，单击暂停等操作不受影响</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"noDoubleLike\">\n        </label>\n        <label class=\"row\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">底部进度细线</span>\n            <span class=\"row-desc\">视频底边常驻一条细线，直播不显示</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"progress\">\n        </label>\n        <div id=\"progressStyle\" class=\"fold\" hidden>\n          <div class=\"fold-head\">\n            <span>线条颜色</span>\n            <span id=\"progressHex\" class=\"hex\">#FE2C55</span>\n          </div>\n          <div class=\"color-line\">\n            <label class=\"color-pick\" title=\"自定义颜色\">\n              <input id=\"progressColor\" class=\"color-input\" type=\"color\" value=\"#fe2c55\" aria-label=\"自定义进度条颜色\">\n            </label>\n            <div id=\"colorPresets\" class=\"presets\">\n              <button class=\"swatch\" type=\"button\" data-color=\"#fe2c55\" style=\"--sw:#fe2c55\" title=\"抖音红\" aria-label=\"抖音红\"></button>\n              <button class=\"swatch\" type=\"button\" data-color=\"#25f4ee\" style=\"--sw:#25f4ee\" title=\"青色\" aria-label=\"青色\"></button>\n              <button class=\"swatch\" type=\"button\" data-color=\"#00e676\" style=\"--sw:#00e676\" title=\"绿色\" aria-label=\"绿色\"></button>\n              <button class=\"swatch\" type=\"button\" data-color=\"#ffd400\" style=\"--sw:#ffd400\" title=\"黄色\" aria-label=\"黄色\"></button>\n              <button class=\"swatch\" type=\"button\" data-color=\"#a855f7\" style=\"--sw:#a855f7\" title=\"紫色\" aria-label=\"紫色\"></button>\n              <button class=\"swatch\" type=\"button\" data-color=\"#ffffff\" style=\"--sw:#ffffff\" title=\"白色\" aria-label=\"白色\"></button>\n            </div>\n          </div>\n        </div>\n      </section>\n    </div>\n    <div role=\"tabpanel\" id=\"page-ambient\" aria-labelledby=\"tab-ambient\" hidden>\n      <section class=\"card\">\n        <h2>氛围背景</h2>\n        <label class=\"row\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">沉浸式氛围背景</span>\n            <span class=\"row-desc\">跟随推荐页视频、图文和好友视频取色</span>\n            <span class=\"row-desc amb-warning\">可能影响性能，4K 播放时自动降低采样频率</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"ambient\" aria-controls=\"ambientStyle\">\n        </label>\n        <div class=\"fold\" id=\"ambientStyle\" hidden>\n          <p class=\"hint dependency\" id=\"zeroNote\" hidden>强度为零，调高后即可显示背景。</p>\n          <div class=\"fold-head\">常用设置<button type=\"button\" class=\"link-btn\" id=\"ambientReset\">重置氛围设置</button></div>\n          <label class=\"row\">\n            <span class=\"row-main\"><span class=\"row-title\">鲜艳增强</span>\n              <span class=\"row-desc\">提升背景色彩和亮度，保留原视频颜色</span></span>\n            <input class=\"switch\" type=\"checkbox\" data-amb=\"vivid\">\n          </label>\n          <label class=\"amb-rate\">氛围模式<select class=\"select\" data-amb=\"mode\">\n            <option value=\"classic\">经典混合</option>\n            <option value=\"flow\">向外流动</option>\n          </select></label>\n          <div id=\"flowSettings\" hidden>\n            <label class=\"amb-line\">扩散速度<input type=\"range\" min=\"0\" max=\"100\" data-amb=\"speed\"><output></output></label>\n            <p class=\"row-desc amb-warning\">从视频中心向外扩散。动画会增加渲染开销，低采样率下也能连续流动。</p>\n          </div>\n          <label class=\"amb-line\">氛围强度<input type=\"range\" min=\"0\" max=\"100\" data-amb=\"intensity\"><output></output></label>\n          <details id=\"ambColor\"><summary>色彩与过渡</summary>\n          <label class=\"amb-line\">模糊程度<input type=\"range\" min=\"0\" max=\"100\" data-amb=\"blur\"><output></output></label>\n          <label class=\"amb-line\">背景亮度<input type=\"range\" min=\"0\" max=\"100\" data-amb=\"brightness\"><output></output></label>\n          <label class=\"amb-line\">色彩饱和度<input type=\"range\" min=\"0\" max=\"400\" data-amb=\"saturation\"><output></output></label>\n          <label class=\"amb-line\">边缘占比<input type=\"range\" min=\"0\" max=\"100\" data-amb=\"edge\"><output></output></label>\n          <label class=\"amb-line\">过渡柔和度<input type=\"range\" min=\"0\" max=\"100\" data-amb=\"smooth\"><output></output></label>\n          </details>\n          <details id=\"ambPerf\"><summary>性能与帧率</summary>\n          <label class=\"amb-rate\">动画帧率上限<select class=\"select\" data-amb=\"animationFps\">\n            <option value=\"30\">30 FPS · 节能</option>\n            <option value=\"60\">60 FPS · 均衡</option>\n            <option value=\"90\">90 FPS · 高刷</option>\n            <option value=\"120\">120 FPS · 高刷</option>\n          </select></label>\n          <p class=\"row-desc\">高帧率增加渲染开销，经典模式柔和度为零时不插帧。</p>\n          <label class=\"amb-rate\">采样上限<select class=\"select\" data-amb=\"fps\">\n            <option value=\"2\">2 次/秒 · 节能</option>\n            <option value=\"4\">4 次/秒</option>\n            <option value=\"6\">6 次/秒 · 均衡</option>\n            <option value=\"8\">8 次/秒</option>\n            <option value=\"12\">12 次/秒 · 流畅</option>\n          </select></label>\n          <p class=\"row-desc\">4K 最多 3 次/秒。掉帧时自动降频，暂停或失焦时停止采样。</p>\n          </details>\n          <details id=\"ambAreas\"><summary>生效区域</summary>\n          <p class=\"hint dependency\" id=\"areaNote\" hidden></p>\n          <div class=\"nav-list\">\n            <label class=\"chip\"><input type=\"checkbox\" data-amb=\"bars\"><span>视频黑边</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-amb=\"comments\"><span>右侧栏与评论框</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-amb=\"controls\"><span>原版控制栏与进度条</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-amb=\"top\"><span>顶栏</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-amb=\"side\"><span>左侧导航</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-amb=\"messages\"><span>私信侧栏</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-amb=\"friendVideo\"><span>好友视频播放页</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-amb=\"surround\"><span>页面背景与箭头</span></label>\n          </div>\n          </details>\n        </div>\n      </section>\n    </div>\n    <div role=\"tabpanel\" id=\"page-ui\" aria-labelledby=\"tab-ui\" hidden>\n      <section class=\"card\">\n        <h2>视频浮层</h2>\n        <label class=\"row\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">浮层自动隐藏</span>\n            <span class=\"row-desc\">标题与互动栏静止 2 秒后淡出</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"overlay\">\n        </label>\n        <label class=\"row\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">隐藏游戏推广卡片</span>\n            <span class=\"row-desc\">始终隐藏左下角的推广，包括暂停时</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"hideGame\">\n        </label>\n      </section>\n      <section class=\"card\" id=\"uiCard\">\n        <div class=\"card-head\">\n          <h2>页面元素</h2>\n          <label class=\"mini-switch\" title=\"一键全部隐藏\"><span>全部隐藏</span>\n            <input id=\"uiAll\" type=\"checkbox\" aria-label=\"一键全部隐藏页面元素\">\n          </label>\n          <button id=\"uiToggle\" class=\"arrow-btn\" type=\"button\" aria-expanded=\"false\" aria-controls=\"uiFold\" aria-label=\"展开页面元素\">\n            <svg viewBox=\"0 0 12 12\" width=\"12\" height=\"12\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>\n          </button>\n        </div>\n        <p id=\"uiHint\" class=\"hint\">勾选要隐藏的元素，取消即可恢复</p>\n        <div id=\"uiFold\" class=\"fold\" hidden>\n          <div class=\"nav-list\">\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"topbar\"><span>顶栏</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"search\"><span>搜索框</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"author\"><span>作者信息</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"desc\"><span>标题文案</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"product\"><span>商品卡片</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"ai\"><span>AI 延伸阅读</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"aiRecog\"><span>识别画面</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"recommend\"><span>推荐标签</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"aiEntry\"><span>头像上方 AI</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"avatar\"><span>头像关注</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"digg\"><span>点赞</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"comment\"><span>评论</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"collect\"><span>收藏</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"share\"><span>分享</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"more\"><span>更多</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"music\"><span>听抖音</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"related\"><span>看相关</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"controls\"><span>控制条</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"progress\"><span>原生进度</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"arrows\"><span>切换箭头</span></label>\n          </div>\n        </div>\n      </section>\n      <section class=\"card\" id=\"cmCard\">\n        <div class=\"card-head\">\n          <h2>评论区</h2>\n          <label class=\"mini-switch\" title=\"一键隐藏全部\"><span>全部隐藏</span>\n            <input id=\"cmAll\" type=\"checkbox\" aria-label=\"一键隐藏全部评论区元素\">\n          </label>\n          <button id=\"cmToggle\" class=\"arrow-btn\" type=\"button\" aria-expanded=\"false\" aria-controls=\"cmFold\" aria-label=\"展开评论区元素\">\n            <svg viewBox=\"0 0 12 12\" width=\"12\" height=\"12\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>\n          </button>\n        </div>\n        <p id=\"cmHint\" class=\"hint\">勾选要隐藏的栏目，始终保留关闭按钮</p>\n        <div id=\"cmFold\" class=\"fold\" hidden>\n          <div class=\"nav-list\">\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"cmai\" data-cm><span>AI 栏目</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"cmworks\" data-cm><span>TA的作品</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"cmcomment\" data-cm><span>评论栏目</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"cmmix\" data-cm><span>合集</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"cmrec\" data-cm><span>相关推荐</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"cmhot\" data-cm><span>热点</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"cmsearch\" data-cm><span>大家都在搜</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-ui=\"cmall\" data-cm><span>全部评论标题</span></label>\n          </div>\n        </div>\n      </section>\n      <section class=\"card\">\n        <h2>直播间</h2>\n        <div class=\"row row-head\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">直播间精简</span>\n            <span class=\"row-desc\">按需隐藏礼物栏、榜单入口等板块</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"liveClean\" aria-label=\"直播间精简\">\n          <button id=\"liveToggle\" class=\"arrow-btn\" type=\"button\" aria-expanded=\"false\" aria-controls=\"liveCustom\" aria-label=\"展开直播间精简选项\">\n            <svg viewBox=\"0 0 12 12\" width=\"12\" height=\"12\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>\n          </button>\n        </div>\n        <div id=\"liveCustom\" class=\"fold\" hidden>\n          <div class=\"fold-head\">\n            <span>勾选要隐藏的板块</span>\n          </div>\n          <div id=\"liveList\" class=\"nav-list\">\n            <label class=\"chip\"><input type=\"checkbox\" data-live-part=\"gifts\"><span>礼物栏</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-live-part=\"ranks\"><span>榜单入口</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-live-part=\"activity\"><span>活动挂件</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-live-part=\"anchor\"><span>主播信息条</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-live-part=\"footer\"><span>首页页脚</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-live-part=\"promo\"><span>下载引导</span></label>\n            <label class=\"chip\"><input type=\"checkbox\" data-live-part=\"head\"><span>顶栏推广</span></label>\n          </div>\n          <p class=\"hint\">右侧聊天区、观众榜与播放器控制始终保留。</p>\n        </div>\n      </section>\n    </div>\n    <div role=\"tabpanel\" id=\"page-nav\" aria-labelledby=\"tab-nav\" hidden>\n      <section class=\"card\">\n        <h2>左侧导航</h2>\n        <div class=\"seg\" role=\"radiogroup\" aria-label=\"左侧导航模式\">\n          <label><input type=\"radio\" name=\"navMode\" value=\"hide\"><span>整条隐藏</span></label>\n          <label><input type=\"radio\" name=\"navMode\" value=\"drawer\"><span>抽屉</span></label>\n          <label><input type=\"radio\" name=\"navMode\" value=\"custom\"><span>自定义保留</span></label>\n          <label><input type=\"radio\" name=\"navMode\" value=\"off\"><span>保持原样</span></label>\n        </div>\n        <p id=\"drawerHint\" class=\"hint\">鼠标移到页面左边缘时展开抽屉。</p>\n        <div id=\"navCustom\" class=\"fold\" hidden>\n          <div class=\"fold-head\">\n            <span>勾选要保留的板块，其余隐藏</span>\n            <button id=\"drawerAll\" class=\"link-btn\" type=\"button\" hidden>全部显示</button>\n            <button id=\"onlyMine\" class=\"link-btn\" type=\"button\">仅保留「我的」</button>\n          </div>\n          <div id=\"navList\" class=\"nav-list\"></div>\n          <p id=\"navHint\" class=\"hint\"></p>\n        </div>\n      </section>\n      <section class=\"card\">\n        <h2>顶栏</h2>\n        <p class=\"hint dependency\" id=\"headerNote\" hidden>顶栏已隐藏。可在「界面」的页面元素中恢复。</p>\n        <label class=\"row\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">顶栏精简</span>\n            <span class=\"row-desc\">只留勾选的图标与头像，其余隐藏</span>\n          </span>\n          <input id=\"headerSimple\" class=\"switch\" type=\"checkbox\">\n        </label>\n        <div id=\"headerCustom\" class=\"fold\" hidden>\n          <div class=\"fold-head\">\n            <span>勾选要保留的图标，头像始终保留</span>\n            <button id=\"headerDefaults\" class=\"link-btn\" type=\"button\">恢复推荐</button>\n          </div>\n          <div id=\"headerList\" class=\"nav-list\"></div>\n          <p id=\"headerHint\" class=\"hint\"></p>\n        </div>\n      </section>\n    </div>\n    <div role=\"tabpanel\" id=\"page-filter\" aria-labelledby=\"tab-filter\" hidden>\n      <section class=\"card\">\n        <h2>过滤</h2>\n        <label class=\"row\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">广告 / 带货过滤</span>\n            <span class=\"row-desc\">识别商品卡与店铺账号并切下一条</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"filter\">\n        </label>\n        <label class=\"row\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">直播过滤</span>\n            <span class=\"row-desc\">推荐流里的直播间自动切到下一条</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"live\">\n        </label>\n        <label class=\"row\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">手动返回不再跳</span>\n            <span class=\"row-desc\">手动滑回后，这一条在刷新页面前都不会再跳过</span>\n          </span>\n          <input class=\"switch\" type=\"checkbox\" data-key=\"respectBack\">\n        </label>\n      </section>\n      <section class=\"card\">\n        <h2>手动屏蔽</h2>\n        <p class=\"hint dependency\" id=\"ruleNote\" hidden>广告 / 带货过滤已关闭。规则仍可编辑，开启后才会跳过。</p>\n        <div class=\"rule-add\">\n          <input id=\"ruleInput\" class=\"rule-input\" type=\"text\" maxlength=\"40\" placeholder=\"文案关键词，或以 # 开头的话题\">\n          <button id=\"ruleAdd\" class=\"link-btn\" type=\"button\">添加</button>\n        </div>\n        <p class=\"hint\">关键词匹配文案，# 精确匹配话题。按 Alt + Shift + X 屏蔽当前话题或作者，再按一次取消。</p>\n        <div id=\"ruleList\" class=\"rule-list\"></div>\n        <div class=\"row row-static\">\n          <span class=\"row-main\">\n            <span class=\"row-title\">屏蔽规则</span>\n            <span class=\"row-desc\" id=\"ruleDesc\">读取中…</span>\n          </span>\n          <button id=\"clearRules\" class=\"link-btn\" type=\"button\">清空</button>\n        </div>\n      </section>\n    </div>\n  </main>\n\n  <footer class=\"foot\">\n    <button id=\"suspend\" class=\"ghost\" disabled title=\"刷新当前标签页并暂时停用，关闭标签页或点击恢复后结束\" type=\"button\">临时停用</button>\n    <button id=\"reset\" title=\"恢复全部设置，保留屏蔽规则\" class=\"ghost\" type=\"button\">恢复默认</button>\n    <div class=\"status\">\n      <i class=\"dot\"></i>\n      <span id=\"status\">正在读取当前页面…</span>\n    </div>\n  </footer>\n\n  <div role=\"status\" id=\"toast\" class=\"toast\" hidden>已保存</div>\n\n  \n  \n";
  let panelHost = null;
  let panelRoot = null;
  let panelEl = null;
  let panelOpen = false;

  function buildPanel() {
    if (panelHost) return;
    panelHost = document.createElement('div');
    panelHost.id = 'dyc-panel-host';
    panelHost.style.cssText = 'position:fixed;top:56px;right:16px;z-index:2147483647;';
    panelHost.hidden = true;
    panelRoot = panelHost.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = PANEL_CSS;
    panelRoot.appendChild(style);
    const holder = document.createElement('div');
    holder.innerHTML = PANEL_HTML;
    panelEl = document.createElement('div');
    panelEl.className = 'panel';
    while (holder.firstChild) panelEl.appendChild(holder.firstChild);
    panelRoot.appendChild(panelEl);

    // popup.js 里的 document.* 查询要落在 Shadow Root 内；
    // createElement 等其余方法仍走真实 document（方法需要绑定 this，否则非法调用）
    const panelDoc = new Proxy(document, {
      get(target, prop) {
        if (prop === 'body') return panelEl;
        if (prop === 'querySelector' || prop === 'querySelectorAll' || prop === 'getElementById') {
          return (...args) => panelRoot[prop](...args);
        }
        const v = target[prop];
        return typeof v === 'function' ? v.bind(target) : v;
      }
    });

    // 复用扩展 popup 的全部逻辑（设置读写、规则管理、页面状态）
    (function (document) {
/* 抖音净播 · 设置面板逻辑
 *
 * 设置写入 chrome.storage.sync，内容脚本监听 onChanged 后即时应用，不需要刷新页面。
 * 左侧导航的候选项从当前抖音标签页的内容脚本读取（打开面板时现取）。
 */
(() => {
  'use strict';
  const DEFAULTS = window.__DYC_DEFAULTS;
  const normalize = window.__DYC_NORMALIZE;
  if (!DEFAULTS || !normalize) return;

  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  let settings = normalize(DEFAULTS);
  let navItems = [];
  let headerItems = [];
  let connected = false;
  let toastTimer = 0;

  function setStatus(text) {
    $('#status').textContent = text;
  }

  function toast(text) {
    const el = $('#toast');
    el.classList.toggle('saved', text === '已保存');
    el.textContent = text;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 1400);
  }

  // 直播间精简的子项默认收起，点标题行的向下箭头展开；打开总开关时自动展开一次
  let liveOpen = false;

  function renderAmbient() {
    $('#ambientStyle').hidden = !settings.ambient;
    $('#flowSettings').hidden = settings.atmosphere.mode !== 'flow';
    const a = settings.atmosphere;
    $('#ambColor summary').dataset.value = '亮度 ' + a.brightness + '% · 饱和度 ' + a.saturation + '%';
    $('#ambPerf summary').dataset.value = a.animationFps + ' FPS · ' + a.fps + ' 次/秒';
    const areas = $$('#ambAreas input');
    $('#ambAreas summary').dataset.value = areas.filter(el => a[el.dataset.amb]).length + ' / ' + areas.length + ' 已选';
    $$('[data-amb]').forEach(el => {
      const value = settings.atmosphere[el.dataset.amb];
      if (el.type === 'checkbox') el.checked = value;
      else {
        el.value = String(value);
        if (el.type === 'range') el.nextElementSibling.textContent = value + '%';
      }
    });
  }

  function render() {
    renderAmbient();
    $$('input[data-key]').forEach(el => {
      el.checked = !!settings[el.dataset.key];
    });
    $$('input[data-ui]').forEach(el => {
      el.checked = !!(settings.uiHide && settings.uiHide[el.dataset.ui]);
    });
    $$('input[name="navMode"]').forEach(el => {
      el.checked = el.value === settings.nav.mode;
    });
    $$('.sub-row[data-parent]').forEach(row => {
      row.hidden = !settings[row.dataset.parent];
      const input = row.querySelector('input');
      input.disabled = row.hidden;
    });
    $('#progressStyle').hidden = !settings.progress;
    $('#qualityCapRow').hidden = !settings.quality;
    $('#qualityCap').value = settings.qualityCap || 'max';
    renderColor();
    $('#navCustom').hidden = !['custom', 'drawer'].includes(settings.nav.mode);
    $('#liveCustom').hidden = settings.liveClean === false || !liveOpen;
    $('#liveToggle').setAttribute('aria-expanded', String(!$('#liveCustom').hidden));
    renderNav();
    renderLive();
    renderHeader();
    renderUiDeps();
    syncAll();
  }

  // 依赖只改变可用状态，不覆盖用户已保存的选择。
  function renderUiDeps() {
    const { topbar, controls } = settings.uiHide;
    const side = settings.nav.mode === 'hide' ||
      (settings.nav.mode === 'custom' && !settings.nav.keep.length);
    $('#headerSimple').disabled = topbar;
    $('#headerCustom').hidden = topbar || settings.header.mode === 'off';
    $('#headerNote').hidden = !topbar;
    $('#drawerHint').hidden = settings.nav.mode !== 'drawer';
    $('#ruleNote').hidden = settings.filter;
    $('#liveToggle').disabled = !settings.liveClean;
    $('#qualityCap').disabled = !settings.quality;
    $('#zeroNote').hidden = settings.atmosphere.intensity > 0;
    const blocked = [];
    for (const [key, off, label] of [['top', topbar, '顶栏'], ['side', side, '左侧导航'], ['controls', controls, '控制条']]) {
      $('[data-amb="' + key + '"]').disabled = off;
      if (off) blocked.push(label);
    }
    $('#areaNote').hidden = !blocked.length;
    $('#areaNote').textContent = blocked.join('、') + '已隐藏，恢复显示后沿用原有选择。';
    const search = $('[data-ui="search"]');
    search.disabled = topbar;
    search.closest('label').title = topbar ? '请先恢复顶栏' : '';
    $('[data-amb="animationFps"]').disabled = settings.atmosphere.mode === 'classic' && !settings.atmosphere.smooth;
    for (const [key, off, reason] of [
      ['excludeLivePause', !settings.pause && !settings.pauseOnLeave, '先开启任意一种自动暂停'],
      ['respectBack', !settings.filter && !settings.live, '先开启广告或直播过滤'],
      ['excludeManualFocus', !settings.resumeOnFocus, '先开启聚焦自动播放'],
      ['excludeManualMouse', !settings.resumeOnEnter, '先开启鼠标进入页面自动播放']
    ]) {
      const input = $('[data-key="' + key + '"]');
      const row = input.closest('.row');
      input.disabled = off || row.hidden;
      const desc = row.querySelector('.row-desc');
      desc.dataset.normal ??= desc.textContent;
      desc.textContent = off ? reason : desc.dataset.normal;
    }
  }

  function bindNavigation() {
    const tabs = $$('[role="tab"]');
    const main = $('main');
    const positions = new Map();
    let current = tabs[0];
    const field = $('#findSetting');
    const results = $('#matches');
    function show(tab) {
      positions.set(current, main.scrollTop);
      current = tab;
      for (const button of tabs) {
        const active = tab === button;
        button.tabIndex = active ? 0 : -1;
        button.setAttribute('aria-selected', String(active));
        $('#' + button.getAttribute('aria-controls')).hidden = !active;
      }
      main.scrollTop = positions.get(tab) || 0;
      results.hidden = true;
      results.replaceChildren();
      field.value = '';
    }
    show(current);
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => show(tab));
      tab.addEventListener('keydown', e => {
        const idx = {ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: tabs.length - 1}[e.key];
        if (idx == null) return;
        e.preventDefault();
        show(tabs[(idx + tabs.length) % tabs.length]);
        current.focus();
      });
    });
    function locate(row) {
      show($('#' + row.closest('[role="tabpanel"]').getAttribute('aria-labelledby')));
      const fold = row.closest('.fold[hidden]');
      if (fold) {
        const toggle = $('button[aria-controls="' + fold.id + '"]');
        if (toggle && !toggle.disabled) toggle.click();
      }
      if (row.closest('[hidden]')) {
        const parent = row.dataset.parent;
        if (parent) row = $('[data-key="' + parent + '"]').closest('.row');
        else if (row.id === 'qualityCapRow') row = $('[data-key="quality"]').closest('.row');
        else if (row.closest('#flowSettings') && settings.ambient) row = $('[data-amb="mode"]').closest('label');
        else row = row.closest('.card').querySelector('.row, .seg');
        toast('请先开启对应选项或切换模式');
      }
      const group = row.closest('details');
      if (group) group.open = true;
      row.scrollIntoView({ block: 'center' });
      const control = row.querySelector('input:enabled, select:enabled, button:enabled');
      (control || current).focus({ preventScroll: true });
      row.classList.add('located');
      setTimeout(() => row.classList.remove('located'), 1400);
    }
    function search() {
      results.replaceChildren();
      const query = field.value.trim().toLowerCase();
      results.hidden = !query;
      if (!query) return;
      for (const row of $$('main .row, main .chip, .amb-rate, .amb-line, .seg, .rule-add, #progressStyle')) {
        const card = row.closest('.card').querySelector('h2').textContent;
        const title = row.querySelector('.row-title')?.textContent ||
          (row.matches('.seg') ? '左侧导航模式' : '') || row.firstChild.textContent.trim() ||
          row.querySelector('span')?.textContent || card;
        const words = [title, row.textContent, card, row.querySelector('input')?.placeholder].join(' ').toLowerCase();
        if (!words.includes(query)) continue;
        const item = document.createElement('button');
        item.type = 'button';
        item.textContent = title;
        if (row.dataset.parent) item.textContent += row.dataset.parent === 'pause' ? '（聚焦）' : '（鼠标）';
        const group = document.createElement('small');
        group.textContent = card;
        item.append(group);
        item.addEventListener('click', () => locate(row));
        results.append(item);
      }
      if (!results.childElementCount) results.textContent = '没有匹配的设置';
    }
    field.addEventListener('input', search);
    field.addEventListener('keydown', e => {
      if (e.key === 'Escape' && field.value) {
        e.preventDefault();
        field.value = '';
        search();
      }
    });
    field.addEventListener('focus', search);
    $('.finder').addEventListener('keydown', e => {
      if (e.isComposing) return;
      if (e.key === 'Enter' && e.target === field && !results.hidden) results.querySelector('button')?.click();
      if (!results.hidden && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        e.preventDefault();
        const items = $$('#matches button');
        const i = items.indexOf(e.target);
        items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
      }
    });
    $('.finder').addEventListener('focusout', e => {
      if (!e.currentTarget.contains(e.relatedTarget)) results.hidden = true;
    });
  }

  // 两个折叠分组（页面元素 / 评论区）各自的总开关：全选勾上、部分选中半选。
  // 带 data-cm 的归「评论区」，其余归「页面元素」；被禁用的项（顶栏隐藏时的搜索框）不参与计数。
  function syncAll() {
    const boxes = $$('input[data-ui]');
    const set = (sel, list) => {
      const el = $(sel);
      if (!el) return;
      const usable = list.filter(b => !b.disabled);
      const on = usable.filter(b => b.checked).length;
      el.checked = usable.length > 0 && on === usable.length;
      el.indeterminate = on > 0 && on < usable.length;
      el.closest('label').querySelector('span').textContent = '全部隐藏 · ' + on + '/' + usable.length;
    };
    set('#uiAll', boxes.filter(b => !b.hasAttribute('data-cm')));
    set('#cmAll', boxes.filter(b => b.hasAttribute('data-cm')));
  }

  function renderColor() {
    const color = settings.progressColor;
    const input = $('#progressColor');
    if (input && input.value.toLowerCase() !== color) input.value = color;
    $('#progressHex').textContent = color.toUpperCase();
    $$('#colorPresets .swatch').forEach(el => {
      el.setAttribute('aria-pressed', el.dataset.color === color ? 'true' : 'false');
    });
  }

  function renderNav() {
    const list = $('#navList');
    const hint = $('#navHint');
    list.textContent = '';

    const drawer = settings.nav.mode === 'drawer';
    $('#drawerAll').hidden = !drawer;
    const key = drawer ? 'drawerKeep' : 'keep';
    let labels = navItems.length ? navItems : ['精选', '推荐', '关注', '朋友', '我的', '直播', '放映厅', '短剧', '小游戏', '收藏', '观看历史', '设置'];
    if (drawer) labels = [...labels.filter(l => l !== '设置'), '备案信息', '底部工具栏'];
    for (const label of new Set(labels)) {
      const chip = document.createElement('label');
      chip.className = 'chip';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = (settings.nav[key] ?? labels).includes(label);
      cb.addEventListener('change', () => {
        const keep = new Set(settings.nav[key] ?? labels);
        if (cb.checked) keep.add(label);
        else keep.delete(label);
        settings.nav[key] = Array.from(keep);
        renderUiDeps();
        save();
      });
      const text = document.createElement('span');
      text.textContent = label;
      chip.append(cb, text);
      list.append(chip);
    }
    hint.textContent = (navItems.length ? '' : '当前列出常见入口，连接抖音页面后可查看实际入口。') +
      (drawer ? '仅影响抽屉，底部工具栏包含设置等按钮。' :
        '未勾选的入口会被隐藏，全部取消时隐藏整条导航。备案信息默认隐藏。') + '「AI 抖音」始终隐藏。';
  }

  function renderLive() {
    const parts = settings.liveParts || {};
    $$('#liveList input[data-live-part]').forEach(el => {
      el.checked = parts[el.dataset.livePart] !== false;
    });
  }

  function renderHeader() {
    const on = settings.header.mode !== 'off';
    $('#headerSimple').checked = on;

    const list = $('#headerList');
    const hint = $('#headerHint');
    if (!list) return;
    list.textContent = '';
    if (!on) return;

    if (!headerItems.length) {
      // 当前标签不是抖音页（或还没识别到顶栏）时，用常见入口兜底，
      // 免得「自定义」区一片空白，看起来像功能没了。
      const defaults = ['通知', '消息', '投稿', '壁纸', '客户端', '充钻石'];
      if (connected) {
        hint.textContent = '当前页面没有识别到顶栏图标；先用下面的常见入口勾选，刷新抖音页后生效。';
      } else {
        hint.textContent = '打开抖音网页版并刷新后，这里会列出可保留的顶栏图标；也可以先按常见入口勾选。';
      }
      for (const label of defaults) {
        const chip = document.createElement('label');
        chip.className = 'chip';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = settings.header.keep.indexOf(label) !== -1;
        cb.addEventListener('change', () => {
          const keepSet = new Set(settings.header.keep);
          if (cb.checked) keepSet.add(label);
          else keepSet.delete(label);
          settings.header.keep = Array.from(keepSet);
          settings.header.mode = 'custom';
          save();
        });
        chip.appendChild(cb);
        const span = document.createElement('span');
        span.textContent = label;
        chip.appendChild(span);
        list.appendChild(chip);
      }
      return;
    }

    for (const label of headerItems) {
      const chip = document.createElement('label');
      chip.className = 'chip';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = settings.header.keep.indexOf(label) !== -1;
      cb.addEventListener('change', () => {
        const keep = new Set(settings.header.keep);
        if (cb.checked) keep.add(label);
        else keep.delete(label);
        settings.header.keep = Array.from(keep);
        settings.header.mode = 'custom';
        save();
      });

      const text = document.createElement('span');
      text.textContent = label;

      chip.append(cb, text);
      list.append(chip);
    }
    hint.textContent = '未勾选的图标会被隐藏，头像始终保留；一个都不勾选时只留头像。改动即时生效。';
  }

  // 立即写 storage：面板随时可能被点外面关掉，延迟保存会丢改动
  function save() {
    settings = normalize(settings);
    try {
      chrome.storage.sync.set({ settings }, () => {
        if (chrome.runtime.lastError) {
          toast('保存失败：' + chrome.runtime.lastError.message);
          return;
        }
        toast('已保存');
      });
    } catch (e) {
      toast('保存失败，请重新打开扩展');
    }
  }

  // 手动屏蔽规则库（存 local，不占 sync 配额）
  const RULE_KEY = 'dycBlockRules';

  async function getRules() {
    const res = await chrome.storage.local.get(RULE_KEY);
    const r = res && res[RULE_KEY];
    return {
      topics: Array.isArray(r && r.topics) ? r.topics : [],
      authors: Array.isArray(r && r.authors) ? r.authors : [],
      keywords: Array.isArray(r && r.keywords) ? r.keywords : []
    };
  }

  async function putRules(r) {
    await chrome.storage.local.set({ [RULE_KEY]: r });
  }

  async function refreshRules() {
    const el = $('#ruleDesc');
    const list = $('#ruleList');
    if (!el) return;
    try {
      const r = await getRules();
      const n = r.topics.length + r.authors.length + r.keywords.length;
      el.textContent = n
        ? ('关键词 ' + r.keywords.length + ' / 话题 ' + r.topics.length + ' / 作者 ' + r.authors.length)
        : '暂无规则';
      if (!list) return;
      list.textContent = '';
      // 关键词按原样展示，话题加 #，作者加 @；每条后面带一个删除按钮
      const addItem = (kind, value, label) => {
        const item = document.createElement('span');
        item.className = 'rule-item';
        const text = document.createElement('span');
        text.textContent = label;
        const del = document.createElement('button');
        del.type = 'button';
        del.title = '删除';
        del.textContent = '×';
        del.addEventListener('click', async () => {
          const cur = await getRules();
          cur[kind] = cur[kind].filter(v => v !== value);
          await putRules(cur);
          await refreshRules();
        });
        item.append(text, del);
        list.append(item);
      };
      r.keywords.forEach(k => addItem('keywords', k, k));
      r.topics.forEach(t => addItem('topics', t, '#' + t));
      r.authors.forEach(a => addItem('authors', a, '@' + a));
    } catch (e) {
      el.textContent = '读取失败';
    }
  }

  // 输入以 # 开头按话题存（匹配时要求文案里出现同名话题），否则按文案关键词存（子串匹配）
  async function addRule() {
    const inp = $('#ruleInput');
    if (!inp) return;
    const raw = String(inp.value || '').trim();
    if (!raw) return;
    const r = await getRules();
    if (raw.startsWith('#')) {
      const t = raw.replace(/^#+/, '').replace(/\s+/g, '');
      if (!t) { toast('请填写话题名称'); return; }
      if (r.topics.indexOf(t) < 0) r.topics.push(t);
    } else if (r.keywords.indexOf(raw) < 0) {
      r.keywords.push(raw);
    }
    await putRules(r);
    inp.value = '';
    await refreshRules();
    toast('已添加屏蔽规则');
  }

  // ---------- GitHub 更新提醒 ----------
  // 只做提示：读取 GitHub 仓库 main 分支的 manifest.json 版本号，比本地新就在顶部显示一条提示。
  // 结果缓存 6 小时，避免每次打开面板都请求；网络失败静默忽略，不影响其它功能。
  const UPDATE_MANIFEST_URL = 'https://raw.githubusercontent.com/XLNC-L/douyin-clean/main/manifest.json';
  const UPDATE_PAGE_URL = 'https://github.com/XLNC-L/douyin-clean/releases/latest';
  const UPDATE_CACHE_KEY = 'dycUpdateCache';
  const UPDATE_TTL = 6 * 60 * 60 * 1000;
  let updateChecking = false;

  function parseVersion(v) {
    const m = String(v || '').trim().replace(/^v/i, '').match(/^(\d+)\.(\d+)\.(\d+)/);
    return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
  }

  function isNewerVersion(latest, current) {
    const a = parseVersion(latest);
    const b = parseVersion(current);
    if (!a || !b) return false;
    for (let i = 0; i < 3; i++) {
      if (a[i] !== b[i]) return a[i] > b[i];
    }
    return false;
  }

  // 油猴环境走 GM_xmlhttpRequest：不受抖音页面 CSP 限制；扩展 popup 走 fetch（raw 支持 CORS）
  function fetchLatestVersion() {
    if (typeof GM_xmlhttpRequest === 'function') {
      return new Promise((resolve, reject) => {
        try {
          GM_xmlhttpRequest({
            method: 'GET',
            url: UPDATE_MANIFEST_URL,
            timeout: 8000,
            onload: res => {
              if (res.status < 200 || res.status >= 300) { reject(new Error('HTTP ' + res.status)); return; }
              try { resolve((JSON.parse(res.responseText) || {}).version || ''); } catch (e) { reject(e); }
            },
            onerror: () => reject(new Error('network')),
            ontimeout: () => reject(new Error('timeout'))
          });
        } catch (e) { reject(e); }
      });
    }
    return fetch(UPDATE_MANIFEST_URL + '?t=' + Date.now(), { cache: 'no-store' })
      .then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(data => (data && data.version) || '');
  }

  async function readUpdateCache() {
    try {
      const res = await chrome.storage.local.get(UPDATE_CACHE_KEY);
      const c = res && res[UPDATE_CACHE_KEY];
      if (c && typeof c.version === 'string' && typeof c.at === 'number') return c;
    } catch (e) { /* 忽略 */ }
    return null;
  }

  async function writeUpdateCache(version) {
    try {
      await chrome.storage.local.set({ [UPDATE_CACHE_KEY]: { version, at: Date.now() } });
    } catch (e) { /* 忽略 */ }
  }

  function renderUpdate(latest) {
    const bar = $('#updateBar');
    const text = $('#updateText');
    if (!bar || !text) return;
    let current = '';
    try { current = chrome.runtime.getManifest().version; } catch (e) { current = ''; }
    if (!latest || !isNewerVersion(latest, current)) {
      bar.hidden = true;
      return;
    }
    const tag = /^v/i.test(latest) ? latest : 'v' + latest;
    text.textContent = '发现新版本 ' + tag + ' · 前往 GitHub';
    bar.title = '当前 v' + current + '，GitHub 已有 ' + tag;
    bar.hidden = false;
  }

  async function checkUpdate() {
    const cache = await readUpdateCache();
    if (cache) renderUpdate(cache.version);
    if (cache && Date.now() - cache.at < UPDATE_TTL) return;
    if (updateChecking) return;
    updateChecking = true;
    try {
      const latest = await fetchLatestVersion();
      if (latest) {
        await writeUpdateCache(latest);
        renderUpdate(latest);
      }
    } catch (e) { /* 网络失败静默，保留缓存里的结果 */ } finally {
      updateChecking = false;
    }
  }

  let suspended = false;
  async function sendToPage(msg) {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab?.id == null) throw Error('未连接');
    return chrome.tabs.sendMessage(tab.id, msg);
  }
  function bindTools() {
    $('#suspend').onclick = async () => {
      try {
        const res = await sendToPage({ type: 'dyc:suspend', value: !suspended });
        if (!res?.ok) throw Error();
        $('#suspend').disabled = true;
        setStatus('正在刷新当前页…');
        setTimeout(readPage, 1500);
      } catch { toast('切换失败，请刷新抖音标签页后重试'); }
    };
  }

  function bind() {
    bindTools();
    bindNavigation();
    $$('input[data-key]').forEach(el => {
      el.addEventListener('change', () => {
        settings[el.dataset.key] = el.checked;
        if (el.dataset.key === 'pauseOnLeave') settings.resumeOnEnter = el.checked;
        save();
        if (['quality', 'filter', 'live', 'pause', 'resumeOnFocus', 'pauseOnLeave', 'resumeOnEnter', 'progress', 'liveClean', 'ambient'].includes(el.dataset.key)) {
          if (el.dataset.key === 'liveClean') liveOpen = el.checked;
          render();
        }
      });
    });

    $$('[data-amb]').forEach(el => {
      if (el.type === 'range') el.addEventListener('input', () => {
        el.nextElementSibling.textContent = el.value + '%';
      });
      el.addEventListener('change', () => {
        const key = el.dataset.amb;
        settings.atmosphere[key] = el.type === 'checkbox' ? el.checked : key === 'mode' ? el.value : Number(el.value);
        renderAmbient();
        renderUiDeps();
        save();
      });
    });
    $('#ambientReset').addEventListener('click', () => {
      settings.atmosphere = { ...DEFAULTS.atmosphere };
      renderAmbient();
      renderUiDeps();
      save();
    });

    $('#qualityCap').addEventListener('change', () => {
      settings.qualityCap = $('#qualityCap').value;
      save();
    });

    // 页面元素：勾选 = 隐藏，取消 = 恢复显示
    $$('input[data-ui]').forEach(el => {
      el.addEventListener('change', () => {
        settings.uiHide = settings.uiHide || {};
        settings.uiHide[el.dataset.ui] = el.checked;
        // 「顶栏」决定「搜索框」能不能单独控制：勾上就灰显，取消就恢复，
        // 必须立即重算，否则要关掉面板再打开才更新。
        renderUiDeps();
        syncAll();
        save();
      });
    });

    // 折叠分组（页面元素 / 评论区）：箭头展开收起 + 总开关一键全选/全不选
    function bindFold(toggleSel, foldSel, allSel, filter) {
      const fold = $(foldSel);
      const toggle = $(toggleSel);
      if (fold && toggle) {
        toggle.addEventListener('click', () => {
          const open = fold.hidden;
          fold.hidden = !open;
          toggle.setAttribute('aria-expanded', String(open));
        });
      }
      const all = $(allSel);
      if (!all) return;
      all.addEventListener('change', () => {
        const v = all.checked;
        settings.uiHide = settings.uiHide || {};
        $$('input[data-ui]').filter(filter).forEach(el => {
          el.checked = v;
          settings.uiHide[el.dataset.ui] = v;
        });
        renderUiDeps();
        syncAll();
        save();
      });
    }
    bindFold('#uiToggle', '#uiFold', '#uiAll', el => !el.hasAttribute('data-cm'));
    bindFold('#cmToggle', '#cmFold', '#cmAll', el => el.hasAttribute('data-cm'));

    // 直播间精简：标题行右侧的向下箭头展开 / 收起板块选项
    const liveToggle = $('#liveToggle');
    if (liveToggle) {
      liveToggle.addEventListener('click', () => {
        if (settings.liveClean === false) return;
        liveOpen = !liveOpen;
        $('#liveCustom').hidden = !liveOpen;
        liveToggle.setAttribute('aria-expanded', String(liveOpen));
      });
    }

    const colorInput = $('#progressColor');
    colorInput.addEventListener('input', () => {
      // 拖动取色器时只更新预览，避免高频写 chrome.storage
      settings.progressColor = colorInput.value.toLowerCase();
      renderColor();
    });
    colorInput.addEventListener('change', () => {
      settings.progressColor = colorInput.value.toLowerCase();
      renderColor();
      save();
    });

    $$('#colorPresets .swatch').forEach(el => {
      el.addEventListener('click', () => {
        settings.progressColor = el.dataset.color;
        renderColor();
        save();
      });
    });

    $$('input[name="navMode"]').forEach(el => {
      el.addEventListener('change', () => {
        if (!el.checked) return;
        settings.nav.mode = el.value;
        render();
        save();
      });
    });

    $('#headerSimple').addEventListener('change', () => {
      // 开关打开 = 按勾选项精简（custom），关闭 = 完全保持原样
      settings.header.mode = $('#headerSimple').checked ? 'custom' : 'off';
      render();
      save();
    });

    const headerDefaults = $('#headerDefaults');
    if (headerDefaults) {
      headerDefaults.addEventListener('click', () => {
        settings.header.mode = 'custom';
        settings.header.keep = ['通知', '消息'];
        render();
        save();
        toast('已恢复推荐：通知、消息与头像');
      });
    }

    $$('#liveList input[data-live-part]').forEach(el => {
      el.addEventListener('change', () => {
        settings.liveParts = settings.liveParts || {};
        settings.liveParts[el.dataset.livePart] = el.checked;
        save();
      });
    });

    const repo = $('#repoLink');
    if (repo) {
      repo.addEventListener('click', e => {
        e.preventDefault();
        chrome.tabs.create({ url: repo.href });
      });
    }

    const updateBar = $('#updateBar');
    if (updateBar) {
      updateBar.addEventListener('click', () => {
        chrome.tabs.create({ url: UPDATE_PAGE_URL });
      });
    }

    $('#drawerAll').addEventListener('click', () => {
      settings.nav.drawerKeep = null;
      render();
      save();
    });
    $('#onlyMine').addEventListener('click', () => {
      settings.nav[settings.nav.mode === 'drawer' ? 'drawerKeep' : 'keep'] = ['我的'];
      render();
      save();
      toast('已保留「我的」，其余入口隐藏');
    });

    $('#reset').addEventListener('click', () => {
      if (!window.confirm('恢复全部设置？已添加的屏蔽规则会保留。')) return;
      settings = normalize(DEFAULTS);
      render();
      save();
      toast('已恢复默认');
    });

    const clearBtn = $('#clearRules');
    if (clearBtn) {
      clearBtn.addEventListener('click', async () => {
        if (!window.confirm('清空所有屏蔽规则？此操作无法撤销。')) return;
        try {
          await chrome.storage.local.set({ [RULE_KEY]: { topics: [], authors: [], keywords: [] } });
          await refreshRules();
          toast('已清空屏蔽规则');
        } catch (e) {
          toast('清空失败，请重新打开扩展');
        }
      });
    }

    const ruleAdd = $('#ruleAdd');
    if (ruleAdd) ruleAdd.addEventListener('click', addRule);
    const ruleInput = $('#ruleInput');
    if (ruleInput) {
      ruleInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addRule();
        }
      });
    }

  }

  async function readStored() {
    try {
      const res = await chrome.storage.sync.get({ settings: DEFAULTS });
      return res && res.settings;
    } catch (e) {
      return DEFAULTS;
    }
  }

  async function readPage() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab || tab.id == null) {
        setStatus('没有可用的当前标签页');
        return;
      }
      const state = await chrome.tabs.sendMessage(tab.id, { type: 'dyc:get-state' });
      if (!state) throw Error('未连接');
      connected = true;
      suspended = !!state.suspended;
      $('#suspend').disabled = false;
      $('#suspend').textContent = suspended ? '恢复净播' : '临时停用';
      $('#suspend').setAttribute('aria-pressed', String(suspended));
      $('#suspend').title = suspended ? '刷新当前页并恢复全部设置' : '刷新并停用当前标签页，关闭标签页后结束';
      navItems = (state && Array.isArray(state.navItems)) ? state.navItems.slice(0, 30) : [];
      headerItems = (state && Array.isArray(state.headerItems)) ? state.headerItems.slice(0, 20) : [];
      $('#ver').textContent = 'v' + (state && state.version ? state.version : chrome.runtime.getManifest().version);
      document.body.dataset.conn = 'on';
      setStatus(suspended ? '当前页已停用' : '已连接当前抖音页面');
      render();
    } catch (e) {
      connected = false;
      $('#suspend').disabled = true;
      document.body.dataset.conn = 'off';
      setStatus('当前标签页未连接，请在抖音页面刷新后重试');
      render();
    }
  }

  // 油猴版面板首次构建后 popup.js 不会重新执行：每次展开面板时通知这里重查一次（有缓存，不会频繁请求）
  document.addEventListener('dyc:panel-open', checkUpdate);

  (async () => {
    settings = normalize(await readStored());
    $('#ver').textContent = 'v' + chrome.runtime.getManifest().version;
    render();
    bind();
    await refreshRules();
    await readPage();
    checkUpdate();
  })();
})();

    })(panelDoc);

    const closeBtn = panelRoot.getElementById('dycPanelClose');
    if (closeBtn) closeBtn.addEventListener('click', () => setPanelOpen(false));

    (document.documentElement || document.body).appendChild(panelHost);
  }

  function setPanelOpen(open) {
    if (open && !panelHost) buildPanel();
    panelOpen = !!open;
    if (panelHost) panelHost.hidden = !panelOpen;
    if (panelOpen) {
      // 通知 popup.js 逻辑：面板每次展开时重查一次更新（内部有 6 小时缓存，不会频繁请求）
      try { document.dispatchEvent(new CustomEvent('dyc:panel-open')); } catch (e) { /* 忽略 */ }
    }
  }

  function togglePanel() {
    setPanelOpen(!panelOpen);
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && panelOpen) {
      const field = panelRoot.getElementById('findSetting');
      if (panelRoot.activeElement === field && field.value) return;
      setPanelOpen(false);
    }
  }, true);

  try {
    if (typeof GM_registerMenuCommand === 'function') {
      GM_registerMenuCommand('打开 / 关闭设置面板', togglePanel);
    }
  } catch (e) { /* 忽略 */ }

  // 调试 / 测试入口（不影响功能）
  try {
    window.__DYC_PANEL = {
      open: () => setPanelOpen(true),
      close: () => setPanelOpen(false),
      toggle: togglePanel
    };
  } catch (e) { /* 忽略 */ }
})();

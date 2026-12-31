/* 油猴版（Tampermonkey / Violentmonkey）构建脚本
 *
 * 目标：同一套源码，产出两种形态：
 *   - Chrome 扩展（仓库根目录的 manifest.json + js/ + css/ + popup.html，原样不动）
 *   - 油猴脚本 dist/douyin-clean.user.js（单文件，含 @UserScript 头部）
 *
 * 做法：
 *   1) 内容脚本模块（js/core.js … js/health.js）与 css/content.css 原样拼进来，一行不改；
 *   2) 在最外层 IIFE 里声明一个局部 const chrome，用 GM_* 实现 chrome.storage /
 *      chrome.runtime / chrome.tabs，模块里的 chrome.* 调用自动落到这层兼容层；
 *   3) 设置面板复用 popup.html / popup.css / popup.js：面板挂在 Shadow DOM 里，
 *      popup.css 的 html/body/:root 选择器改写成 :host/.panel，popup.js 里对
 *      document 的查询通过 Proxy 指向 Shadow Root，其余逻辑完全复用。
 *
 * 用法：
 *   node scripts/build-userscript.mjs         生成 dist/douyin-clean.user.js
 *   node scripts/build-userscript.mjs --check 只校验产物是否最新（不写文件）
 * check.mjs 会 import 本文件里的 buildUserscript() 做一致性校验。
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// 内联 HTML 和 CSS 前统一换行，保证 Windows 与发布环境生成相同的脚本。
const read = p => readFileSync(resolve(ROOT, p), 'utf8').replace(/\r\n/g, '\n');

const UPDATE_URL = 'https://raw.githubusercontent.com/XLNC-L/douyin-clean/main/dist/douyin-clean.user.js';

// ---------- chrome.* 兼容层（用 GM_* 实现） ----------
function shimSource(version) {
  return `  // ===== 1. chrome.* 兼容层（用油猴 GM_* 实现，内容脚本源码无需改动）=====
  const __VERSION = '${version}';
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
`;
}

// ---------- popup.css → Shadow DOM 可用样式 ----------
function transformPopupCss(css) {
  let out = css;
  // 变量挂到 :host（Shadow Root 的宿主）上，面板内所有 var() 照常继承
  out = out.replace(/:root\b/g, ':host');
  // html, body 的尺寸/字体规则改到 .panel（popup.js 里的 document.body 也映射到 .panel）
  out = out.replace(/html,\s*body\s*\{/g, '.panel {');
  // 弹窗里 html { height: 100% } 是给浏览器弹窗用的，悬浮面板不需要
  out = out.replace(/^\s*html\s*\{\s*height:\s*100%;\s*\}\s*$/m, '');
  out = out.replace(/(^|\n)body\s*\{/g, '$1.panel {');
  out = out.replace(/body\[data-conn="on"\]/g, '.panel[data-conn="on"]');
  // 悬浮面板外观：圆角 + 描边 + 阴影；host 重置继承样式，避免被抖音页面字体/行高影响
  out += `

/* ---------- 油猴版：悬浮面板外观 ---------- */
:host { all: initial; display: block; }
:host([hidden]) { display: none !important; }
.panel {
  width: min(440px, calc(100vw - 32px));
  max-height: calc(100vh - 72px);
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--line);
  box-shadow: 0 18px 48px rgba(0, 0, 0, .34);
}
`;
  return out;
}

// 扩展图标 → 内联 data URI（油猴脚本没有 icons/ 目录可加载，@icon 与面板 logo 共用）。
// 必须按 Buffer 读二进制，不能按 utf8 文本读（会得到乱码字符串，toString('base64') 对字符串无效）。
function iconDataUri() {
  const icon = readFileSync(resolve(ROOT, 'icons/icon48.png'));
  return 'data:image/png;base64,' + icon.toString('base64');
}

// ---------- popup.html → 面板内部 HTML ----------
function extractPanelHtml(html) {
  const m = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  let body = m ? m[1] : html;
  // 去掉扩展弹窗里的 <script>（油猴版由构建脚本直接内联 popup.js）
  body = body.replace(/<script[\s\S]*?<\/script>/gi, '');
  // 图标改成内联 data URI
  const dataUri = iconDataUri();
  body = body.replace(/<img[^>]*class="logo"[^>]*>/, '<img class="logo" src="' + dataUri + '" alt="">');
  // 头部右上角加一个关闭按钮（扩展版点外面就关了，悬浮面板需要一个显式的 ×）
  const closeBtn = '\n      <button id="dycPanelClose" class="icon-btn" type="button" title="关闭面板" aria-label="关闭设置面板">\n' +
    '        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>\n' +
    '      </button>';
  body = body.replace(/(<a id="repoLink"[\s\S]*?<\/a>)/, '$1' + closeBtn);
  return body;
}

// ---------- 面板挂载 + 菜单入口 ----------
function panelSource(panelCss, panelHtml, popupJs) {
  return `  // ===== 4. 设置面板（Shadow DOM 悬浮，复用 popup.html / popup.css / popup.js）=====
  const PANEL_CSS = ${JSON.stringify(panelCss)};
  const PANEL_HTML = ${JSON.stringify(panelHtml)};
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
${popupJs}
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
`;
}

// ---------- 生成完整 .user.js ----------
export function buildUserscript() {
  const manifest = JSON.parse(read('manifest.json'));
  const version = manifest.version;
  const cs = (manifest.content_scripts && manifest.content_scripts[0]) || {};
  const jsFiles = cs.js || [];
  const cssFiles = cs.css || [];
  if (!jsFiles.length) throw new Error('manifest.content_scripts 缺少 js 列表');

  const contentCss = cssFiles.map(f => read(f)).join('\n');
  const popupCss = transformPopupCss(read('css/popup.css'));
  const popupHtml = extractPanelHtml(read('popup.html'));
  const popupJs = read('js/popup.js');
  const modules = jsFiles.map(f => `\n  /* ---------- ${f} ---------- */\n${read(f)}\n`).join('\n');

  const header = [
    '// ==UserScript==',
    '// @name         抖音净播 · Douyin Clean',
    '// @namespace    https://github.com/XLNC-L/douyin-clean',
    '// @version      ' + version,
    '// @description  ' + manifest.description,
    '// @author       XLNC-L',
    '// @icon         ' + iconDataUri(),
    '// @homepageURL  https://github.com/XLNC-L/douyin-clean',
    '// @supportURL   https://github.com/XLNC-L/douyin-clean/issues',
    '// @updateURL    ' + UPDATE_URL,
    '// @downloadURL  ' + UPDATE_URL,
    '// @match        https://www.douyin.com/*',
    '// @match        https://live.douyin.com/*',
    '// @run-at       document-start',
    '// @noframes',
    '// @grant        GM_getValue',
    '// @grant        GM_setValue',
    '// @grant        GM_addValueChangeListener',
    '// @grant        GM_registerMenuCommand',
    '// @grant        GM_addStyle',
    '// @grant        GM_xmlhttpRequest',
    '// @connect      raw.githubusercontent.com',
    '// ==/UserScript==',
    ''
  ].join('\n');

  const out = header + `
/* 抖音净播 · 油猴版 v${version}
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

${shimSource(version)}
  // ===== 2. 内容样式（与扩展版 css/content.css 同一份）=====
  try {
    if (typeof GM_addStyle === 'function') GM_addStyle(${JSON.stringify(contentCss)});
  } catch (e) { /* 忽略 */ }

  // ===== 3. 内容脚本模块（与扩展版同一份源码，按 manifest 顺序）=====
${modules}
${panelSource(popupCss, popupHtml, popupJs)}})();
`;

  return out;
}

// ---------- CLI ----------
const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
  const outPath = resolve(ROOT, 'dist/douyin-clean.user.js');
  const text = buildUserscript();
  if (process.argv.includes('--check')) {
    if (!existsSync(outPath)) {
      console.error('✗ 缺少 dist/douyin-clean.user.js，请运行 node scripts/build-userscript.mjs');
      process.exit(1);
    }
    const cur = readFileSync(outPath, 'utf8');
    if (cur !== text) {
      console.error('✗ dist/douyin-clean.user.js 与源码不一致，请重新运行 node scripts/build-userscript.mjs');
      process.exit(1);
    }
    console.log('✓ dist/douyin-clean.user.js 是最新的');
    process.exit(0);
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, 'utf8');
  try {
    execFileSync(process.execPath, ['--check', outPath], { stdio: 'pipe' });
  } catch (e) {
    console.error('✗ 产物语法错误：\n' + String(e.stderr || e.message));
    process.exit(1);
  }
  console.log('✓ 已生成 dist/douyin-clean.user.js（' + text.length + ' 字节）');
}

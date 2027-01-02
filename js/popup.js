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

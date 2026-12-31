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

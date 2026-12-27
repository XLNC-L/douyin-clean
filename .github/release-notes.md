## 抖音净播 v2.3.3

Chrome 扩展和油猴脚本同步更新。请按使用方式选择一个附件安装，避免两版同时运行。

- Chrome 扩展请下载 `douyin-clean-v2.3.3.zip`，解压后加载扩展。
- Tampermonkey 或 Violentmonkey 用户请安装 `douyin-clean.user.js`。

### 修复：隐藏标题后画面铺满“过一会失效”

- 底部 48px 的铺满规则改为纯 CSS 生效，不再依赖 JS 的 `dyc-vfill` 状态类：隐藏「标题文案 / 作者信息 / 商品卡片 / AI / 识别画面 / 控制条」或浮层收起后，直接把 `.xg-video-container` 拉到底；
- `dyc-vfill` / `dyc-vcover` 改为粘性状态：换片 / 换流瞬间 `videoWidth=0`、播放器重渲染、暂停遮挡都不再清掉铺满状态；
- 主视频选择改为「活动卡片视频 → 面积最大的非弹层视频」，主视频暂停时旁边的小预览在播，也不会按预览宽高比把 16:9 的 cover 状态去掉；
- 页面里出现直播预览（`html.dyc-live`）不再让普通视频的铺满整体失效；只有当前视频确实在直播房间（`living-container` / `LivePlayer_` / `webcast-chatroom`）时才退出铺满；
- 每秒看门狗无条件自愈一次并单独兜底，状态类被外部清掉会在 1 秒内恢复。

### 保留 v2.3.2 的改动

- 16:9 等上下有黑边的宽画面用 `object-fit: cover` 裁两侧填满；竖屏 / 4:3 保持 `contain` 只放大不裁主体；
- 4K 闩锁：本页实测切到过 4K 后，后续视频不再重复切清晰度；换页、关开清晰度、修改清晰度上限才重置。

### 安装 / 升级

Chrome：下载 `douyin-clean-v2.3.3.zip` → 解压覆盖原来的扩展目录 → 打开 `chrome://extensions` 点该扩展的刷新 → 刷新抖音页面。  
油猴：用新附件覆盖安装 `douyin-clean.user.js`。

> 升级后控制台应打印 `抖音净播 v2.3.3 已注入`；如果没有，说明加载的还是旧目录。

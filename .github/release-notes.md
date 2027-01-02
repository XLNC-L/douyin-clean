## 抖音净播 v3.3.1

- 好友分享视频加载期间沿用上一幅背景色。关闭弹层时核对原视频和播放状态，保留手动暂停。
- 合并快速滑动时的重复任务，进度条跟随视频帧更新，减少后台标签页的定时检查。
- 氛围背景支持静态画面减绘、切镜识别和短暂闪光过滤。负载降低后逐级恢复取色，4K 每秒最多取色 3 次。
- 氛围设置分组折叠，支持搜索定位。新增当前标签页临时停用，切换时刷新页面并保留设置。

### 安装与升级

- **Chrome 扩展**下载 [douyin-clean-v3.3.1.zip](https://github.com/XLNC-L/douyin-clean/releases/download/v3.3.1/douyin-clean-v3.3.1.zip)。首次安装时解压，在扩展管理页开启开发者模式，加载包含 `manifest.json` 的目录。升级时覆盖原安装目录，再点击重新加载。
- **油猴脚本**使用 Tampermonkey 或 Violentmonkey 安装 [douyin-clean.user.js](https://github.com/XLNC-L/douyin-clean/releases/download/v3.3.1/douyin-clean.user.js)。

两个版本任选其一，更新后刷新已打开的抖音页面。[查看使用说明](https://github.com/XLNC-L/douyin-clean/blob/v3.3.1/README.md)

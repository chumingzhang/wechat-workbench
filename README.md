# 微信工作台 · 宣传网站

仿照 [moect](https://mofan6.github.io/moect/) 的项目宣传站，纯静态（HTML + CSS + 原生 JS），无构建、无依赖，可托管到任意静态服务。

色系取自项目桌面应用默认的浅色主题（`frontend/src/styles/globals.css` 的 `:root` token）：主色 `#00c375`、背景 `#f0f7f2`、文字 `#191919`。

## 目录结构

```
website/                       # 本宣传站（推到 Gitee 仓库根目录）
├── index.html                 # 页面结构 + 全部文案
├── styles.css                 # 样式（浅色 token）
├── app.js                     # 交互（模块切换 / 灯箱 / 动效）+ SITE 链接配置
├── assets/
│   ├── icon.png               # 站点 logo（与桌面应用同款图标，128px 透明底）
│   ├── icon.svg               # 同款 logo 的 SVG 备用版
│   ├── favicon*.png / apple-touch-icon.png
│   ├── og.png                 # 社交分享封面
│   ├── wechat-qr.png          # 微信二维码（左侧悬浮）
│   └── shot-*.webp            # 五个模块界面截图
└── README.md
```

> **安装包不进 Git 仓库。** Gitee 普通仓库单文件上限 50 MB、且公开仓库里大于 10 MB 的文件走 raw 下载会要求登录，所以安装包统一放到 Gitee「发行版（Release）」附件（单附件 ≤ 100 MB、下载无需登录）。当前发行版 `v1.3.0.4` 只有一个附件：`WeChatWorkbench-1.3.0.4-Setup-x64.exe`。

## 本地预览

直接用浏览器打开 `index.html` 即可；或起一个静态服务器：

```bash
# 在 website/ 目录下
python -m http.server 8080
# 然后访问 http://localhost:8080
```

## 部署到 Gitee

仓库地址：<https://gitee.com/zcmmmm/wechat-workbench>

1. 把 `website/` 里的**内容**（不是 `website/` 这层目录）推到仓库根目录：`index.html`、`styles.css`、`app.js`、`assets/`、`README.md`。
2. **建发行版、传安装包**（只需做一次）：
   - 打开仓库「发行版 → 新建发行版」，标签填 `v1.3.0.4`；
   - 上传附件：`WeChatWorkbench-1.3.0.4-Setup-x64.exe`；
   - 发布后下载直链形如 `https://gitee.com/zcmmmm/wechat-workbench/releases/download/v1.3.0.4/<文件名>`，与 `app.js` 里已填好的 `SITE` 一致。
3. `app.js` 顶部的 `SITE` 已按发行版直链填好：

```js
const SITE = {
  version: "1.3.0.4",
  releaseDate: "2026 年 12 月",
  repoUrl: "https://gitee.com/zcmmmm/wechat-workbench",
  releasesUrl: "https://gitee.com/zcmmmm/wechat-workbench/releases",
  setupUrl: "https://gitee.com/zcmmmm/wechat-workbench/releases/download/v1.3.0.4/WeChatWorkbench-1.3.0.4-Setup-x64.exe",
};
```

4. （可选）上线后把 `index.html` 里 `<meta property="og:image" content="assets/og.png" />` 改成带域名的完整地址，社交分享才能显示封面图。

## 镜像到 GitHub

仓库已同步到 <https://github.com/chumingzhang/wechat-workbench>（内容与 Gitee 完全一致：`master` 分支 + `v1.3.0.4` 标签，17 个文件，不含安装包）。

`website/` 里已经加好 `github` 远端，之后两边一起推：

```bash
git push origin master --tags    # Gitee
git push github master --tags    # GitHub（凭据由 Git Credential Manager 管理）
```

想用 GitHub Pages 托管：仓库 **Settings → Pages → Build and deployment** 选「Deploy from a branch」，分支选 `master`、目录选 `/(root)`，保存后几分钟可访问 <https://chumingzhang.github.io/wechat-workbench/>。国内访问速度一般，正式对外建议仍用下表的国内方案。

> 安装包不在 GitHub 仓库里（GitHub 普通仓库不适合放大文件，且已在 Gitee 建好发行版），所以页面上的下载按钮依旧指向 Gitee 发行版附件，跨站链接可正常下载。

## 托管地址（Gitee Pages 已下线）

**Gitee Pages 于 2024 年 5 月起停止服务**，仓库本身只剩「代码托管 + 发行版」，不能直接开静态站。国内可用平替：

| 方案 | 说明 |
| --- | --- |
| **腾讯云 EdgeOne Pages** | 免费套餐、国内 CDN，支持 GitHub/Gitee 仓库或直接上传；国内站 <https://console.cloud.tencent.com/edgeone>（需领取免费套餐），国际站 <https://edgeone.ai/get-free-plan> |
| **腾讯云 CloudBase 静态托管** | 免费 5 GB 存储 / 5 GB 流量，默认域名 `*.tcloudbaseapp.com` 免备案，控制台「静态网站托管」上传 `website/` 内容即可 |
| **阿里云 OSS / 七牛 / 腾讯云 COS + CDN** | 对象存储开静态网站托管，绑定自定义域名（国内域名需备案） |
| GitHub Pages / Cloudflare Pages / Netlify / Vercel | 免费好用，但国内访问速度不稳定 |

> EdgeOne Pages 和 CloudBase 都支持「上传目录」方式，不需要把 Gitee 仓库接进去；域名与 HTTPS 在控制台里一键开启。

## 需要更新内容时

| 要改什么 | 改哪里 |
| --- | --- |
| 下载 / 仓库链接 | `app.js` 的 `SITE` 配置 |
| 版本号、文案、FAQ、二维码 | `index.html` 对应区块 |
| 左侧悬浮二维码位置 | `styles.css` 的 `.qr-float`（默认左侧竖直居中，窄屏隐藏） |
| 颜色 / 样式 | `styles.css`（`:root` 里的 token 与项目 `globals.css` 一致） |
| 模块截图（功能概览卡片） | 替换 `assets/shot-*.webp`（用 `tools/gen_site_assets.py` 重新生成） |
| 图标 / og 分享图 / 二维码 | 替换 `assets/` 下对应文件，或重跑 `tools/gen_site_assets.py` |

## 重新生成素材

`tools/gen_site_assets.py` 从仓库根目录「工作台 W 图标.png」和 `imgs/` 下的截图生成 `website/assets/`：

```bash
python tools/gen_site_assets.py
```

二维码源图在 `D:\RPA\熬日科技微信二维码.png`，已缩放为 `assets/wechat-qr.png`（420×624），页面左侧悬浮展示。

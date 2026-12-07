# 微信工作台 · 宣传网站

仿照 [moect](https://mofan6.github.io/moect/) 的项目宣传站，纯静态（HTML + CSS + 原生 JS），无构建、无依赖，可直接托管到 Gitee Pages。

色系取自项目桌面应用默认的浅色主题（`frontend/src/styles/globals.css` 的 `:root` token）：主色 `#00c375`、背景 `#f0f7f2`、文字 `#191919`。

## 目录结构

```
website/                       # 本宣传站（推到 Gitee 仓库根目录）
├── index.html                 # 页面结构 + 全部文案
├── styles.css                 # 样式（浅色 token）
├── app.js                     # 交互（模块切换 / 灯箱 / 动效）+ SITE 链接配置
├── assets/
│   ├── icon.svg               # 站点图标（与桌面应用同款 W 标记）
│   ├── favicon*.png / apple-touch-icon.png
│   ├── og.png                 # 社交分享封面
│   ├── wechat-qr.png          # 微信二维码（扫码咨询）
│   └── shot-*.webp            # 五个模块界面截图
└── README.md
```

Gitee 仓库根目录放安装版；便携版因超过平台单文件上限，拆成两个分卷放在 `portable/`：

```
WeChatWorkbench-1.3.0.4-Setup-x64.exe                    # 安装版，约 95.7 MiB
portable/WeChatWorkbench-1.3.0.4-Windows-x64.zip.part1   # 便携版分卷 1，约 63.5 MiB
portable/WeChatWorkbench-1.3.0.4-Windows-x64.zip.part2   # 便携版分卷 2，约 63.5 MiB
portable/合并说明.txt                                    # 合并命令说明
```

## 本地预览

直接用浏览器打开 `index.html` 即可；或起一个静态服务器：

```bash
# 在 website/ 目录下
python -m http.server 8080
# 然后访问 http://localhost:8080
```

## 部署到 Gitee

仓库地址：<https://gitee.com/zcmmmm/wechat-workbench>

1. 把 `website/` 里的**内容**（不是 `website/` 这层目录）推到仓库根目录，再把两个安装包放到根目录。
2. `app.js` 顶部的 `SITE` 已按「安装包放在仓库根目录 / 便携版分卷放在 `portable/`、走 raw 直链」填好：

```js
const SITE = {
  version: "1.3.0.4",
  releaseDate: "2026 年 12 月",
  repoUrl: "https://gitee.com/zcmmmm/wechat-workbench",
  setupUrl: "https://gitee.com/zcmmmm/wechat-workbench/raw/master/WeChatWorkbench-1.3.0.4-Setup-x64.exe",
  zipUrl:  "https://gitee.com/zcmmmm/wechat-workbench/raw/master/portable/WeChatWorkbench-1.3.0.4-Windows-x64.zip.part1",
  zip2Url: "https://gitee.com/zcmmmm/wechat-workbench/raw/master/portable/WeChatWorkbench-1.3.0.4-Windows-x64.zip.part2",
};
```

   - 若仓库默认分支是 `main`，把 `raw/master` 全部改成 `raw/main`。

3. **单文件 100 MB 限制**：Gitee 普通仓库单文件上限约 100 MB。安装版（95.7 MiB）可单个推送；便携版（127 MiB）已拆成两个约 63.5 MiB 的分卷，页面上的「下载便携版」按钮指向分卷 1/2，旁边给出分卷 2/2 与合并说明。若想单文件下载，可在 Gitee 仓库「发行版」上传完整 zip 作为附件，再把 `zipUrl` 改成附件直链。
4. 开启 Gitee Pages：仓库「服务 → Gitee Pages」，部署分支选 `master`，目录留空。
5. （可选）上线后把 `index.html` 里 `<meta property="og:image" content="assets/og.png" />` 改成带域名的完整地址，社交分享才能显示封面图。

## 需要更新内容时

| 要改什么 | 改哪里 |
| --- | --- |
| 下载 / 仓库链接 | `app.js` 的 `SITE` 配置 |
| 版本号、文案、FAQ、二维码 | `index.html` 对应区块 |
| 颜色 / 样式 | `styles.css`（`:root` 里的 token 与项目 `globals.css` 一致） |
| 截图 | 替换 `assets/shot-*.webp`（用 `tools/gen_site_assets.py` 重新生成） |
| 图标 / og 分享图 / 二维码 | 替换 `assets/` 下对应文件，或重跑 `tools/gen_site_assets.py` |

## 重新生成素材

`tools/gen_site_assets.py` 从仓库根目录「工作台 W 图标.png」和 `imgs/` 下的截图生成 `website/assets/`：

```bash
python tools/gen_site_assets.py
```

二维码源图在 `D:\RPA\熬日科技微信二维码.png`，已缩放为 `assets/wechat-qr.png`（420×624）。

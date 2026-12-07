# 微信工作台 · 把重复的微信操作批量做完

<p>
  <img alt="版本" src="https://img.shields.io/badge/v1.3.0.4-已发布-00c375" />
  <img alt="平台" src="https://img.shields.io/badge/Windows-10%20%2F%2011%20x64-191919" />
  <img alt="微信" src="https://img.shields.io/badge/微信-4.x-00c375" />
  <img alt="处理方式" src="https://img.shields.io/badge/数据-本机处理-5f6b63" />
</p>

面向 **Windows 微信 4.x 桌面端** 的批量自动化工具。批量添加好友、发送消息、转发消息、导出通讯录、微信多开——五个模块，把琐碎的手工操作变成一次运行。

[**下载 Windows 版**](https://gitee.com/zcmmmm/wechat-workbench/releases/download/v1.3.0.4/WeChatWorkbench-1.3.0.4-Setup-x64.exe)　·　Windows 10 / 11 · x64　·　微信 4.x　·　本机处理

![添加好友](assets/shot-add.webp)

## 五大模块

以「添加好友」为主打模块，另外四个覆盖发消息、转发、导出与多开。点击截图可放大查看。

### 01 · 添加好友 <sub>主打模块</sub>

![添加好友](assets/shot-add.webp)

从 Excel / CSV 导入名单，搜索、申请、留言、备注、标签全自动，结果回写表格。支持「仅预演」先核对名单与目标能否定位，已是好友的自动跳过。

### 02 · 发送消息

![发送消息](assets/shot-send.webp)

勾选好友（可按标签筛选、一键全选），右侧编辑文本与文件，一次群发给所有选中的人，右侧日志实时记录每一步。

### 03 · 转发消息

![转发消息](assets/shot-forward.webp)

从文件传输助手选择消息，再勾选目标好友，一次完成转发，支持文本 / 文件 / 图片 / 视频。

### 04 · 导出通讯录

![导出通讯录](assets/shot-export.webp)

查看好友列表，按标签筛选，勾选后导出为 Excel，14 列字段含备注与标签，全程本地生成。

### 05 · 微信多开

![微信多开](assets/shot-multi.webp)

输入要打开的数量，自动找到微信后一次性连续启动，1 ~ 50 个实例，逐个扫码登录。

## 数据与隐私

聊天数据与所有操作都在你的电脑上完成。软件不建立云端账号，也不把聊天内容上传到任何服务器。

- **本机读取与解析** —— 消息与通讯录数据在本地数据库读取，不出本机。
- **先「仅预演」再运行** —— 每次批量操作前先核对名单与目标能否定位，确认无误再正式运行。
- **随时停止** —— 运行中日志坞实时打印每一步，需要时一键停止。

## 快速上手

从安装到第一次批量运行，只需要几分钟。

1. **安装并登录微信** —— 下载安装微信工作台，登录电脑微信并保持窗口不最小化。
2. **先「仅预演」核对名单** —— 五个模块都支持先预演，确认名单与目标都能定位，再正式运行。
3. **查看日志与结果** —— 右侧日志坞实时记录每一步结果；失败项会标注原因，改好名单重跑即可。

## 版本更新

### v1.3.0.4

- **新增「添加好友」批量流程** —— 读入 Excel / CSV 名单，逐条搜索、申请、留言、备注、标签，结果自动回写表格。
- **结构化界面定位** —— 新增元素库，按路径逐层定位控件，定位更快更稳，出错自动降级兜底。
- **通讯录本地预检** —— 搜索前先查本地通讯录，已是好友的人直接跳过，不再重复申请。

## 常见问题

<details>
<summary><b>支持哪些系统与微信版本？</b></summary>

Windows 10 / 11（x64），微信 4.1.12 及以上。已在微信 4.1.15、4.2.0 系列版本验证。
</details>

<details>
<summary><b>会操作真实微信吗？</b></summary>

会。批量加好友、发送、转发、多开等需要驱动微信客户端完成；消息与通讯录则从本地数据库读取。所有操作都在本机完成。
</details>

<details>
<summary><b>数据会上传到服务器吗？</b></summary>

不会。软件不建立云端账号，不收集、不上传任何聊天内容。启动时仅联网检查更新公告。
</details>

<details>
<summary><b>「仅预演」是什么？</b></summary>

正式运行前的核对模式：先验证名单里的每个目标能否被定位到，只报告结果、不做任何操作，确认后再正式运行。
</details>

<details>
<summary><b>需要付费吗？</b></summary>

本软件为付费产品。授权与价格请扫描下方微信二维码咨询。
</details>

## 下载

当前版本 **v1.3.0.4** · Windows 10 / 11 · x64

[**下载 Windows 版**](https://gitee.com/zcmmmm/wechat-workbench/releases/download/v1.3.0.4/WeChatWorkbench-1.3.0.4-Setup-x64.exe)　安装版 · Setup-x64.exe · 约 96 MB

安装包托管在 Gitee [发行版](https://gitee.com/zcmmmm/wechat-workbench/releases)，点击直接下载；若浏览器拦截，请到发行版页面手动获取。

## 获取与咨询

![熬日科技微信二维码](assets/wechat-qr.png)

获取安装包、授权与使用支持，请扫码添加微信。

---

## 仓库说明（工程向）

本站是纯静态宣传站：HTML + CSS + 原生 JS，无构建、无依赖，可托管到任意静态服务。上面的页面内容与仓库里的 [`index.html`](index.html) 一一对应。

色系取自桌面应用默认的浅色主题（`frontend/src/styles/globals.css` 的 `:root` token）：主色 `#00c375`、背景 `#f0f7f2`、文字 `#191919`。

### 目录结构

```
.
├── index.html                 # 页面结构 + 全部文案
├── styles.css                 # 样式（浅色 token）
├── app.js                     # 交互（灯箱 / 动效 / 入场）+ SITE 链接配置
├── assets/
│   ├── icon.png               # 站点 logo（与桌面应用同款图标，128px 透明底）
│   ├── icon.svg               # 同款 logo 的 SVG 备用版
│   ├── favicon*.png / apple-touch-icon.png
│   ├── og.png                 # 社交分享封面
│   ├── wechat-qr.png          # 微信二维码（页面左侧悬浮）
│   └── shot-*.webp            # 五个模块界面截图
└── README.md
```

> **安装包不进 Git 仓库。** 仓库单文件上限 50 MB，安装包统一放到 Gitee「发行版（Release）」附件（单附件 ≤ 100 MB、下载无需登录）。当前发行版 `v1.3.0.4` 只有一个附件：`WeChatWorkbench-1.3.0.4-Setup-x64.exe`。

### 本地预览

直接用浏览器打开 `index.html` 即可；或起一个静态服务器：

```bash
python -m http.server 8080
# 然后访问 http://localhost:8080
```

### 两个仓库与部署

| 仓库 | 地址 |
| --- | --- |
| Gitee（主，含发行版） | <https://gitee.com/zcmmmm/wechat-workbench> |
| GitHub（镜像） | <https://github.com/chumingzhang/wechat-workbench> |

两边内容一致（`master` 分支 + `v1.3.0.4` 标签）。`website/` 里已加好 `github` 远端，之后两边一起推：

```bash
git push origin master --tags    # Gitee
git push github master --tags    # GitHub
```

`app.js` 顶部的 `SITE` 按 Gitee 发行版直链填好：

```js
const SITE = {
  version: "1.3.0.4",
  releaseDate: "2026 年 12 月",
  repoUrl: "https://gitee.com/zcmmmm/wechat-workbench",
  releasesUrl: "https://gitee.com/zcmmmm/wechat-workbench/releases",
  setupUrl: "https://gitee.com/zcmmmm/wechat-workbench/releases/download/v1.3.0.4/WeChatWorkbench-1.3.0.4-Setup-x64.exe",
};
```

### 托管地址

**Gitee Pages 于 2024 年 5 月起停止服务**，Gitee 仓库只剩「代码托管 + 发行版」。可用方案：

| 方案 | 说明 |
| --- | --- |
| **GitHub Pages** | 仓库 Settings → Pages → `master` / `(root)`，地址 `https://chumingzhang.github.io/wechat-workbench/`；免费，但国内访问速度一般 |
| **腾讯云 EdgeOne Pages** | 免费套餐、国内 CDN，可接 GitHub 仓库或直接上传；<https://console.cloud.tencent.com/edgeone> |
| **腾讯云 CloudBase 静态托管** | 免费 5 GB 存储 / 5 GB 流量，默认域名 `*.tcloudbaseapp.com` 免备案 |
| **阿里云 OSS / 七牛 / 腾讯云 COS + CDN** | 对象存储开静态网站托管，绑定自定义域名（国内域名需备案） |

### 需要更新内容时

| 要改什么 | 改哪里 |
| --- | --- |
| 下载 / 仓库链接 | `app.js` 的 `SITE` 配置 |
| 版本号、文案、FAQ、二维码 | `index.html` 对应区块 |
| 左侧悬浮二维码位置 | `styles.css` 的 `.qr-float`（默认左侧竖直居中，窄屏隐藏） |
| 颜色 / 样式 | `styles.css`（`:root` 里的 token 与项目 `globals.css` 一致） |
| 模块截图 | 替换 `assets/shot-*.webp`（用 `tools/gen_site_assets.py` 重新生成） |
| 图标 / og 分享图 / 二维码 | 替换 `assets/` 下对应文件，或重跑 `tools/gen_site_assets.py` |

### 重新生成素材

`tools/gen_site_assets.py` 从仓库根目录「工作台 W 图标.png」和 `imgs/` 下的截图生成 `website/assets/`：

```bash
python tools/gen_site_assets.py
```

二维码源图在 `D:\RPA\熬日科技微信二维码.png`，已缩放为 `assets/wechat-qr.png`（420×624），页面左侧悬浮展示。

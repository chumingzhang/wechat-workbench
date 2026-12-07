/* ==========================================================================
   微信工作台 · 宣传站脚本
   纯原生 JS，无依赖。所有需要后续替换的链接集中在 SITE 配置里。
   ========================================================================== */

/* --------------------------------------------------------------------------
   SITE 配置 —— 部署到 Gitee 时只需改这里（详见 README.md「部署」一节）
   把 REPLACE_ 开头的占位符换成真实 URL；留空则对应按钮置灰。
   -------------------------------------------------------------------------- */
// 下载与仓库地址集中在 SITE，换仓库 / 换版本时只改这里。
// 安装包体积超过 Gitee 普通仓库 100MB 单文件上限，走「发行版（Release）」附件：
//   https://gitee.com/zcmmmm/wechat-workbench/releases
// 发行版标签须为 v1.3.0.4，附件文件名与下面 URL 末段保持一致。
const SITE = {
  version: "1.3.0.4",
  releaseDate: "2026 年 12 月",
  repoUrl: "https://gitee.com/zcmmmm/wechat-workbench",
  releasesUrl: "https://gitee.com/zcmmmm/wechat-workbench/releases",
  setupUrl:
    "https://gitee.com/zcmmmm/wechat-workbench/releases/download/v1.3.0.4/WeChatWorkbench-1.3.0.4-Setup-x64.exe",
  zipUrl:
    "https://gitee.com/zcmmmm/wechat-workbench/releases/download/v1.3.0.4/WeChatWorkbench-1.3.0.4-Windows-x64.zip.part1",
  zip2Url:
    "https://gitee.com/zcmmmm/wechat-workbench/releases/download/v1.3.0.4/WeChatWorkbench-1.3.0.4-Windows-x64.zip.part2",
};

/* 判断某个链接是否为待填占位符 */
function isPlaceholder(url) {
  return !url || /REPLACE_|<.*>|你的账号/i.test(url);
}

/* 把 SITE 配置写到所有 data-link / data-* 节点上 */
function applyConfig() {
  const linkMap = {
    repo: SITE.repoUrl,
    setup: SITE.setupUrl,
    zip: SITE.zipUrl,
    zip2: SITE.zip2Url,
  };
  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    const url = linkMap[key];
    if (isPlaceholder(url)) {
      el.classList.add("is-placeholder");
      el.setAttribute("href", "#download");
      el.setAttribute("aria-disabled", "true");
      el.setAttribute("title", "链接待仓库就绪后更新");
      if (key !== "repo") el.setAttribute("target", "");
      el.removeAttribute("rel");
    } else {
      el.setAttribute("href", url);
    }
  });
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
  document.querySelectorAll("[data-release-date]").forEach((el) => {
    el.textContent = SITE.releaseDate;
  });
}

/* --------------------------------------------------------------------------
   移动端导航开关
   -------------------------------------------------------------------------- */
function initNav() {
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

/* --------------------------------------------------------------------------
   交互演示：切换模块 + 多开数量 +− 
   -------------------------------------------------------------------------- */
function initDemo() {
  const nav = document.getElementById("demo-nav");
  if (!nav) return;

  nav.querySelectorAll(".demo-nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      nav.querySelectorAll(".demo-nav-item").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const module = btn.getAttribute("data-module");
      document.querySelectorAll(".demo-panel").forEach((p) => p.classList.remove("is-active"));
      const panel = document.querySelector(`.demo-panel[data-panel="${module}"]`);
      if (panel) panel.classList.add("is-active");
    });
  });

  // 微信多开数量 +−
  const numEl = document.getElementById("demo-count-num");
  if (numEl) {
    const wrap = numEl.closest(".demo-count-box");
    const minus = wrap.querySelector(".demo-count-btn[aria-label='减少']");
    const plus = wrap.querySelector(".demo-count-btn[aria-label='增加']");
    let n = 3;
    const render = () => (numEl.textContent = n);
    minus.addEventListener("click", () => { n = Math.max(1, n - 1); render(); });
    plus.addEventListener("click", () => { n = Math.min(50, n + 1); render(); });
  }
}

/* --------------------------------------------------------------------------
   截图灯箱
   -------------------------------------------------------------------------- */
function initLightbox() {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const close = document.getElementById("lightbox-close");
  if (!box || !img) return;

  document.querySelectorAll("[data-shot]").forEach((el) => {
    el.addEventListener("click", () => {
      img.src = el.getAttribute("data-shot");
      img.alt = el.getAttribute("data-shot");
      box.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });
  const hide = () => {
    box.hidden = true;
    img.src = "";
    document.body.style.overflow = "";
  };
  close.addEventListener("click", hide);
  box.addEventListener("click", (e) => { if (e.target === box) hide(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) hide(); });
}

/* --------------------------------------------------------------------------
   入场动效：滚动到视口时淡入上移（IntersectionObserver，无依赖）
   -------------------------------------------------------------------------- */
function initReveal() {
  const targets = document.querySelectorAll(
    ".feature-card, .step-card, .privacy-point, .changelog-item, .faq-item, .shot, .demo-window"
  );
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-revealed");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((t) => io.observe(t));
}

/* --------------------------------------------------------------------------
   启动
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initNav();
  initDemo();
  initLightbox();
  initReveal();
});

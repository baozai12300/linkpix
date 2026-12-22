<div align="center">

<img src="public/logo.svg" alt="LinkPix Logo" width="84" height="84" />

# LinkPix · 链图

**输入商品或店铺链接，一键提取全平台高清主图、SKU 规格图与详情图，支持在线筛选、ZIP 打包与 CSV 导出。**

简体中文 | [English](README_EN.md)

[![Version](https://img.shields.io/badge/Version-1.0.0-141416?style=flat-square)](https://github.com/baozai12300/linkpix)
[![Online Demo](https://img.shields.io/badge/Online%20Demo-linkpix.us.ci-0ea5e9?style=flat-square&logo=cloudflare&logoColor=white)](https://linkpix.us.ci)
[![License](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)
[![Node](https://img.shields.io/badge/Node.js-%3E%3D18-339933?style=flat-square&logo=node.js&logoColor=white)](package.json)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker&logoColor=white)](Dockerfile)
[![GitHub Stars](https://img.shields.io/github/stars/baozai12300/linkpix?style=flat-square&logo=github&color=2563eb)](https://github.com/baozai12300/linkpix/stargazers)

[在线体验站](https://linkpix.us.ci) · [工作界面](#工作界面) · [核心特性](#核心特性) · [支持平台](#支持平台) · [快速开始](#快速开始) · [Cloudflare / Docker 部署](#cloudflare-workers-免费部署) · [官方 API 配置](#官方-api-配置) · [微信交流群](#微信交流群)

</div>

---

> [!TIP]
> **在线体验站（免部署，打开即用）**：👉 **[https://linkpix.us.ci](https://linkpix.us.ci)**

## 工作界面

[![LinkPix 工作界面](assets/Linkpix.jpg)](https://linkpix.us.ci)

---

## 核心特性

- **多模式采集**：支持单链接采集、最多 20 条链接批量并发采集、Shopify 整店商品列表扫描，以及网页文件拖拽导入（`.html`）。
- **高清原图自动还原**：自动去除各平台缩略图与压缩参数（如 AliExpress `_640x640.jpg_.webp`、Temu `?imageView2/...`、eBay `s-l1600.jpg`、Etsy `il_fullxfull`、Amazon 原图、Shopify 原图），并自动过滤 UI 图标、物流徽章与杂图。
- **双引擎智能解析**：优先使用极速 HTTP / JSON / 官方 API 解析，遇到动态渲染页面自动切换本地 Chrome / Chromium 渲染引擎。
- **可视化工作台**：内置防盗链图片代理、按分类（主图 / SKU / 详情图）和像素分辨率筛选、灯箱大图浏览、一键打包下载 ZIP、导出商品 CSV、本地采集历史管理（支持单条删除与清空）。

---

## 支持平台

| 平台 | 采集方式 | 支持内容 | 是否需要配置 |
| :--- | :--- | :--- | :--- |
| **Shopify 独立站** | `.json` 极速接口 / HTML | 单品主图、SKU 变体图、详情图、**整店扫描** | 开箱即用 |
| **Amazon 亚马逊** | HTML / 浏览器渲染 | `hiRes` 高清主图、颜色变体图、A+ 详情图 | 开箱即用 |
| **AliExpress 速卖通** | 结构化数据 / 浏览器渲染 | 高清主图画廊、SKU 属性图、详情图 | 开箱即用 |
| **Temu / 淘宝 / 1688** | 网页文件拖拽 / 源码导入 | 完整主图画廊、SKU 颜色图、详情图 | 开箱即用 |
| **Etsy** | 官方 Open API v3 | 全部 `il_fullxfull` 无损原图、标题、价格 | 可选 `.env` 配置 |
| **eBay** | 官方 Browse API | 主图 + 多规格变体组 `s-l1600.jpg` 高清原图 | 可选 `.env` 配置 |
| **BigCommerce / WooCommerce / 其他独立站** | 通用智能解析 | Shopline、Shoplazza、Wix、Squarespace、Magento 等 | 开箱即用 |

> 不同网站的页面结构、访问限制和服务条款可能变化，实际采集能力会因目标站点而异。

---

## 快速开始

### 环境要求
- Node.js 18 或更高版本
- 本机安装 Chrome 或 Edge（用于需要浏览器渲染的动态页面）

### 本地运行

```bash
git clone https://github.com/baozai12300/linkpix.git
cd linkpix
npm install
npm start
```

启动后在浏览器打开：<http://localhost:3456>

- **Windows 用户**：安装完依赖后，以后直接双击根目录下的 `启动工具.bat` 即可一键启动并自动打开网页。
- **开发模式**：`npm run dev`

---

## Cloudflare Workers 免费部署

本项目已原生适配 **Cloudflare Workers + Static Assets + Browser Run**，无需购买服务器即可免费部署到全球边缘网络：

```bash
npm install
npx cf auth login
npx cf deploy
```

如需一并上传 eBay / Etsy 官方 API 密钥，或在部署时绑定你的 Cloudflare 自定义域名：

```bash
# 上传本地 .env 中的 API 密钥为加密 Secrets
npx cf deploy --secrets-file .env

# 可选：部署时同时绑定已在 Cloudflare 托管的自定义域名
CLOUDFLARE_CUSTOM_DOMAIN=your-domain.com npx cf deploy
```

---

## Docker 部署

仓库内置了预装 Chromium 的 `Dockerfile`，可直接用于 VPS、Zeabur、Railway、Render 等平台一键部署：

```bash
docker build -t linkpix .
docker run -d --name linkpix -p 3456:3456 --env-file .env linkpix
```

在云平台部署时，直接在后台环境变量面板填入下方 API 凭据即可（无需上传 `.env` 文件）。

---

## 官方 API 配置

复制 `.env.example` 为 `.env` 并按需填入免费申请的官方 API 凭据，即可解锁 **eBay** 和 **Etsy** 的纯服务端秒级直采（无需配置时，其余平台依然正常可用；`.env` 仅保存在本地或服务器环境变量中，**切勿提交到 Git**）：

```env
PORT=3456

# eBay 官方 Browse API（免费申请：https://developer.ebay.com/）
EBAY_CLIENT_ID=
EBAY_CLIENT_SECRET=

# Etsy 官方 Open API v3（免费申请：https://www.etsy.com/developers/）
ETSY_API_KEY=
ETSY_SHARED_SECRET=

# 可选：自定义代理地址（Windows 本地默认自动继承系统代理）
# HTTPS_PROXY=http://127.0.0.1:7890
```

---

## 微信交流群

欢迎扫码加入 **AI 跨境电商独立站 / Shopify** 交流群，反馈使用问题、交流采集与独立站运营经验：

<div align="center">
  <img src="assets/wechat-group.jpg" alt="微信交流群二维码" width="260" />
</div>

---

## 使用与合规说明

请遵守目标网站的服务条款、访问限制及适用的版权与隐私法规。仅采集你有权访问和使用的商品素材；请勿将本工具用于绕过访问控制、破解验证或未经授权的大规模抓取。

---

## 许可证

本项目采用 [MIT License](LICENSE) 开源许可。

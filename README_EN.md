<div align="center">

<img src="public/logo.svg" alt="LinkPix Logo" width="84" height="84" />

# LinkPix

**Extract high-resolution product galleries, SKU variant photos, and detail images from e-commerce URLs — with visual filtering, ZIP packaging, and CSV export.**

[简体中文](README.md) | English

[![Version](https://img.shields.io/badge/Version-1.0.0-141416?style=flat-square)](https://github.com/baozai12300/linkpix)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-linkpix.us.ci-0ea5e9?style=flat-square&logo=cloudflare&logoColor=white)](https://linkpix.us.ci)
[![License](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)
[![Node](https://img.shields.io/badge/Node.js-%3E%3D18-339933?style=flat-square&logo=node.js&logoColor=white)](package.json)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker&logoColor=white)](Dockerfile)
[![GitHub Stars](https://img.shields.io/github/stars/baozai12300/linkpix?style=flat-square&logo=github&color=2563eb)](https://github.com/baozai12300/linkpix/stargazers)

[Live Demo](https://linkpix.us.ci) · [Workspace](#workspace) · [Features](#features) · [Supported Platforms](#supported-platforms) · [Quick Start](#quick-start) · [Cloudflare / Docker](#cloudflare-workers) · [Official APIs](#official-api-setup) · [Community](#community)

</div>

---

> [!TIP]
> **Live Demo (No Setup Required)**: 👉 **[https://linkpix.us.ci](https://linkpix.us.ci)**

## Workspace

[![LinkPix Workspace](assets/Linkpix.jpg)](https://linkpix.us.ci)

---

## Features

- **Flexible Collection Modes**: Single product URL, batch collection (up to 20 URLs concurrently), Shopify whole-store catalog scan, and local `.html` page drag-and-drop import.
- **Automatic High-Res Upgrade**: Strips thumbnail/compression suffixes across platforms (Shopify originals, Amazon `hiRes`, AliExpress raw `alicdn`, Temu raw `kwcdn`, Etsy `il_fullxfull`, eBay `s-l1600.jpg`) while filtering out UI icons and badges.
- **Dual Extraction Engine**: Fast HTTP / JSON / official API extraction first, with automatic fallback to local Chrome / Chromium rendering for dynamic pages.
- **Interactive Workspace**: Built-in anti-hotlink image proxy, category & resolution filtering, fullscreen lightbox, one-click ZIP download, CSV export, and local history management.

---

## Supported Platforms

| Platform | Method | Extracted Assets | Setup |
| :--- | :--- | :--- | :--- |
| **Shopify** | `.json` API / HTML | Gallery, SKU variants, detail images, **whole-store scan** | Out of the box |
| **Amazon** | HTML / Headless Browser | `hiRes` gallery, color variants, A+ detail images | Out of the box |
| **AliExpress** | Structured data / Browser | Gallery, SKU attribute images, detail images | Out of the box |
| **Temu / Taobao / 1688** | `.html` Drag & Drop / Source | Full gallery, SKU color images, detail images | Out of the box |
| **Etsy** | Official Open API v3 | All `il_fullxfull` original images, title, price | Optional `.env` |
| **eBay** | Official Browse API | Gallery + multi-variation `s-l1600.jpg` originals | Optional `.env` |
| **BigCommerce / WooCommerce / Generic** | Smart Parser | Shopline, Shoplazza, Wix, Squarespace, Magento, etc. | Out of the box |

---

## Quick Start

```bash
git clone https://github.com/baozai12300/linkpix.git
cd linkpix
npm install
npm start
```

Open <http://localhost:3456> in your browser. On Windows, you can also double-click `启动工具.bat`.

---

## Cloudflare Workers

LinkPix runs natively on **Cloudflare Workers + Static Assets + Browser Run** (free tier supported, no VPS required):

```bash
npm install
npx cf auth login
npx cf deploy

# Optional: upload eBay / Etsy API secrets or bind your own custom domain
npx cf deploy --secrets-file .env
CLOUDFLARE_CUSTOM_DOMAIN=your-domain.com npx cf deploy
```

---

## Docker

A production `Dockerfile` with pre-installed Chromium is included for VPS, Railway, Render, or Zeabur:

```bash
docker build -t linkpix .
docker run -d --name linkpix -p 3456:3456 --env-file .env linkpix
```

---

## Official API Setup

Copy `.env.example` to `.env` and optionally provide your free official developer credentials for **eBay** and **Etsy** (never commit `.env` to Git):

```env
PORT=3456
EBAY_CLIENT_ID=
EBAY_CLIENT_SECRET=
ETSY_API_KEY=
ETSY_SHARED_SECRET=
```

---

## Community

Scan the QR code below to join our **AI E-Commerce & Shopify** WeChat community for feedback and discussion:

<div align="center">
  <img src="assets/wechat-group.jpg" alt="WeChat Community QR Code" width="260" />
</div>

---

## Disclaimer & License

Please respect target websites' Terms of Service, rate limits, copyright, and privacy policies. Only collect content you have permission to access and use.

Licensed under the [MIT License](LICENSE).

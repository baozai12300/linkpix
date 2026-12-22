# <img src="public/logo.svg" alt="LinkPix" width="32" align="absmiddle" /> LinkPix · 链图

**LinkPix（链图）** 是一个支持本地与 Docker 部署的跨境电商商品图片采集工具。输入商品或店铺链接，即可自动提取高清主图、SKU 规格图和详情图，支持分辨率筛选、灯箱预览、一键打包 ZIP 下载及导出 CSV。

![工具界面 - Temu 采集示例](assets/shop-image-collector.jpg)

![工具界面 - 速卖通采集示例](assets/shop-image-collector-aliexpress.jpg)

## 支持平台

- Shopify：商品页解析及店铺商品列表采集
- AliExpress、Amazon：解析商品图片、变体图和详情图
- BigCommerce、WooCommerce、Etsy、eBay
- Shopline、Shoplazza、Wix、Squarespace、Magento 等公开商品页

不同网站的页面结构、访问限制和服务条款可能变化，采集能力会因网站而异。

## 环境要求

- Node.js 18 或更高版本
- 本地 Chrome 或 Edge 用于需要浏览器渲染的页面

## 安装与启动

```bash
npm install
npm start
```

然后打开 <http://localhost:3456>。Windows 用户也可以双击 `启动工具.bat`。

开发模式：

```bash
npm run dev
```

## Docker / 云端部署

项目内置了包含 Chromium 渲染引擎的 `Dockerfile`，可直接用于 VPS、Zeabur、Railway、Render 等平台一键部署：

```bash
docker build -t shop-image-collector .
docker run -d -p 3456:3456 --env-file .env shop-image-collector
```

在云平台部署时，直接在后台环境变量中配置 `EBAY_CLIENT_ID`、`EBAY_CLIENT_SECRET`、`ETSY_API_KEY`、`ETSY_SHARED_SECRET` 即可（无需上传 `.env` 文件）。

## 可选配置

复制 `.env.example` 为 `.env`，按需填写 eBay 或 Etsy API 凭据。没有凭据时，其他解析方式仍可使用。`.env` 只保存在本机，不要提交到 Git。

- eBay Browse API：<https://developer.ebay.com/>
- Etsy Open API：<https://www.etsy.com/developers/>
- 可选代理：在 `.env` 中设置 `HTTPS_PROXY`

## 主要功能

- 单链接采集、最多 20 条链接的批量采集、Shopify 店铺扫描
- 智能、纯 HTTP 和浏览器渲染采集模式
- 图片预览、分辨率筛选、灯箱浏览、ZIP 下载和 CSV 导出
- 本地采集历史记录

## 使用说明

请遵守目标网站的服务条款、访问限制及适用的版权和隐私规定。仅采集你有权访问和使用的内容；不要将本工具用于绕过访问控制或未经授权的批量抓取。

## 许可证

本项目采用 MIT License，详见 [LICENSE](LICENSE)。
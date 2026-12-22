# 安全政策 (Security Policy)

## 凭据与隐私保护

- 本项目通过 `.gitignore` 默认忽略 `.env` 文件。请勿在任何 Issue、Pull Request 或公开提交中包含你的 `EBAY_CLIENT_SECRET`、`ETSY_SHARED_SECRET` 或其他敏感密钥。
- 内置的图片代理接口（`/api/proxy-image`）与抓取接口均启用了 SSRF 校验，默认禁止访问本地回环及内网 IP 地址。

## 报告安全漏洞

如果你发现了潜在的安全问题（例如 SSRF 绕过、路径遍历或依赖安全风险），请通过 GitHub Security Advisories 私密反馈，不要在公开 Issue 中直接披露利用细节。

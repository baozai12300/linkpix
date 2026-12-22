# 贡献指南 (Contributing to LinkPix)

欢迎提交 Issue 和 Pull Request 来一起改进 **LinkPix · 链图**！

## 如何参与贡献

1. Fork 本仓库并创建你的特性分支（例如 `git checkout -b feat/new-platform`）。
2. 本地安装依赖并启动开发服务：
   ```bash
   npm install
   npm run dev
   ```
3. 确认修改不影响现有平台解析逻辑，且未提交 `.env` 等敏感文件。
4. 提交清晰的 Commit 信息并向 `main` 分支发起 Pull Request。

## 常见贡献方向

- 新增或优化独立站/电商平台解析器（`server/scrapers/parsers/`）
- 完善各平台高清原图升级与杂图过滤规则（`server/scrapers/imageUtils.js`）
- 改进前端交互体验、多语言或导出格式（`public/`）

# 安全與隱私審查報告（Security & Privacy Review）

## 1. Security-by-Design 實作措施

- **零敏感資料與零追蹤**：靜態網站不包含任何 API Key、Token、測試憑證、資料庫連線、訪客追蹤腳本（無 Google Analytics）或表單收集端點（`form-action 'none'`）。
- **XSS 防護**：所有專案內容透過 Astro Content Collections 嚴格型別驗證（Zod Schema），不使用 `set:html` 注入未經清理的 HTML。
- **安全外部連結**：所有外部連結（GitHub、GHSA、Kaggle、HackerOne）均加上 `target="_blank" rel="noopener noreferrer"`，防止 `window.opener` 劫持。
- **Content Security Policy (CSP)**：於 `BaseLayout.astro` 設定 `<meta http-equiv="Content-Security-Policy" ...>`，限制 `default-src 'self'`、`object-src 'none'`、`base-uri 'self'`、`form-action 'none'`。
- **Referrer Policy**：設定 `<meta name="referrer" content="strict-origin-when-cross-origin" />`。

## 2. GitHub Pages 對 HTTP 安全 Header 之平台限制說明

- GitHub Pages 託管純靜態檔案時，**不支援自訂伺服器端 HTTP Response Headers**（例如無法於 HTTP Header 層設定 `Strict-Transport-Security`、`X-Frame-Options`、`frame-ancestors` 或去除 `'unsafe-inline'` 的 Nonce CSP）。
- 本網站透過 `<meta http-equiv="Content-Security-Policy">` 落實客戶端腳本與資源白名單限制；若未來遷移至 Cloudflare Pages 或自架反向代理，建議將 CSP、`X-Frame-Options: DENY` 與 `X-Content-Type-Options: nosniff` 提升至 HTTP Response Header 層。

## 3. 公開資料與保密審查

- 嚴格排除學號、住址、私人電話、完整成績單、未授權推薦信、WPScan #66065、HackerOne #4243730 及未公開 PoC。
- 所有團隊與 AI 協作專案均明確區分個人決策、AI 協助範圍與已知限制。

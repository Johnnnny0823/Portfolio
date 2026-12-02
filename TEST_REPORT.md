# 測試與無障礙驗收報告（Test & Accessibility Report）

## 1. 靜態建置與路線驗證
- **建置工具**：`astro build`（Astro 5.x + Tailwind CSS v4）
- **建置結果**：**13 個靜態頁面全數建置成功**（首頁 `/` ＋ 12 篇獨立專案研究詳情頁 `/projects/<slug>`）。

## 2. Playwright 端對端與響應式測試（Microsoft Edge Headless）
- **桌面端（1440 × 900）**：
  - 頁面載入正常，無水平溢出（`overflow = False`）。
  - 深色模式（預設）與淺色模式切換正常；繁體中文（預設）與英文切換正常。
  - 所有圖片載入成功（`bad_imgs = []`），全站 `0` console error / `0` pageerror。
- **行動端（390 × 844）**：
  - 無水平溢出（`overflow = False`），Hero 終端機區塊與專案卡片自動垂直堆疊。
- **專案詳情頁抽測**：
  - `/projects/claude-bughunter-ghsa` 與 `/projects/chengtian` 皆正常渲染圖片與 11 項結構化研究欄位。

## 3. 無障礙（Accessibility）與連結安全檢查
- 全站單一 `<h1>` 標題層級正確，提供 Skip-to-content 鍵盤跳轉連結。
- 所有圖片皆具備 `alt` 替代文字（`missing_alt = 0`）。
- 所有外部 `target="_blank"` 連結皆含 `rel="noopener noreferrer"`（`unsafe_links = 0`）。
- 已設定 `<meta http-equiv="Content-Security-Policy">` 與 `<link rel="icon" type="image/svg+xml">`（消除 404 請求）。

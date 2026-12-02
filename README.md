# 鄭翔元（Hsiang-Yuan Cheng）— 個人資安研究與 AI 工程作品集

> 本專案為純靜態架構（Astro + TypeScript + Tailwind CSS v4），用於展示 2027 年資訊安全研究所申請成果、開源漏洞負責任揭露、AI 代理安全研究與軟體工程作品。

## 本機預覽方式

```bash
cd D:\AI-Workspace\Portfolio
npm install
npm run dev       # 本機開發預覽 (預設 http://localhost:4321/Portfolio/)
npm run build     # 型別檢查與靜態建置至 ./dist
npm run preview   # 預覽正式建置結果
```

## GitHub Pages 部署設定

1. 本專案已內建 `.github/workflows/deploy.yml` 與 `astro.config.mjs`（`site: 'https://johnnnny0823.github.io'`、`base: '/Portfolio'`）。
2. 在確認本機測試與審查無誤後，推送至 `Johnnnny0823/Portfolio` 的 `main` 分支，並於 GitHub Repository `Settings -> Pages -> Source` 選擇 **GitHub Actions** 即可自動部署。
3. **尚未擅自 Push 或公開發布**，需待申請人最終審查確認後再自行推送。

## 日後新增專案與研究成果教學

1. **準備圖片**：將經隱私與授權審查後的截圖或照片放入 `public/images/<project-name>/`（切勿放入個資、學號、金鑰或未公開漏洞截圖）。
2. **新增 Markdown 檔案**：於 `src/content/projects/` 建立 `<slug>.md`，依照現有檔案的 YAML Frontmatter 填寫 `problem`、`motivation`、`myContribution`、`aiCollaboration`、`architecture`、`methodology`、`evaluation`、`evidence`、`limitations` 與 `lessonsLearned`（中英文對照）。
3. **建置與測試**：執行 `npm run build` 確認型別與內容集合驗證通過，再執行 Playwright E2E 測試檢查渲染畫面。

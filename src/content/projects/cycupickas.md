---
order: 8
category: competition
badge:
  zh: 競賽季軍｜正式獲獎
  en: 3rd Place | Official Award
title:
  zh: 中原選課系統 AI 決策增強插件（CYCUPICKAS）
  en: CYCUPICKAS — Course Selection Decision Extension
subtitle:
  zh: 2026 第四屆解決未來問題能力競賽季軍（本地隱私保護瀏覽器擴充架構）
  en: 3rd Place at 4th CYCU Future Problem Solving Competition (Local Privacy-First Extension)
summary:
  zh: 針對大學選課時課綱分散難比較的痛點，開發本地解析課綱之 Chrome 擴充功能，於課程列表旁直接注入摘要卡與三門課並列比較，採不登入帳密、不呼叫外部 LLM 的本地架構。
  en: Built a privacy-preserving Chrome extension that parses public syllabi locally and injects summary cards and 3-course comparisons directly onto the course list without logins or external LLM calls.
status:
  zh: 2026 第四屆解決未來問題能力競賽 季軍（獎金 NTD 20,000）
  en: 3rd Place Winner (Team Award NTD 20,000)
tags: ["Chrome Extension", "Privacy-Preserving", "Local Parsing", "UX Engineering"]
repoUrl: "https://github.com/Johnnnny0823/CYCUPICKAS"
repoLabel: "GitHub: Johnnnny0823/CYCUPICKAS"
images:
  - src: "/images/photos/cycu_3rd_place_marked.png"
    captionZh: "2026 第四屆解決未來問題能力競賽季軍頒獎合影（紅色箭頭標示為本人）"
    captionEn: "3rd Place award ceremony photo (red arrow indicates author)."
  - src: "/images/cycupickas/summary-card.jpg"
    captionZh: "Chrome 擴充功能於本機 Demo 頁面注入課綱摘要卡畫面"
    captionEn: "Injected syllabus summary card in Chrome extension demo."
  - src: "/images/cycupickas/compare.jpg"
    captionZh: "最多三門課程評分與作業要求並列比較介面"
    captionEn: "Side-by-side comparison of up to three courses."
problem:
  zh: "學校選課列表僅顯示課名與時間，評分比例與作業要求深藏於個別課綱頁面，格式不一且難以一次比較。"
  en: "University course tables hide grading weights and workload inside separate per-course syllabus pages."
motivation:
  zh: "在不要求學生輸入帳密或外傳個資的前提下，消除選課資訊落差並提升決策效率。"
  en: "Eliminate course-selection information asymmetry without collecting student credentials or sending data to external APIs."
myContribution:
  zh:
    - "與團隊成員共同參與系統構想、功能開發與決賽上台簡報。"
  en:
    - "Co-designed the extension concept, contributed to implementation, and co-presented the final pitch."
aiCollaboration:
  zh: "擴充功能程式碼與規則抽取腳本皆由本人與團隊親自開發；系統隱私邊界設定與決賽展示由團隊共同完成。"
  en: "Extension code and parsing scripts were written by me and the team; privacy boundaries and presentation were team-driven."
architecture:
  zh: "離線規則式抽取課綱 PDF 重點並驗證 URL，儲存為本地 JSON 后由 Chrome Extension 注入課程列表旁。"
  en: "Offline rule-based PDF extraction with URL validation stored locally and injected by the Chrome Extension."
methodology:
  zh: "於本機模擬選課頁面驗證摘要卡注入、三門課程並列比較與「沒報告／沒考試」一鍵篩選。"
  en: "Verified DOM injection, 3-course comparison, and zero-exam/report filters on a sanitized local demo page."
evaluation:
  zh: "於中原大學第四屆解決未來問題能力競賽獲得季軍（團隊獎金新臺幣 20,000 元）。"
  en: "Awarded 3rd Place (NTD 20,000 team prize) at the 4th CYCU Future Problem Solving Competition."
evidence:
  zh:
    - "中原大學官方得獎公告與新聞報導"
    - "GitHub 公開專案 Johnnnny0823/CYCUPICKAS"
  en:
    - "CYCU official competition announcement and press release"
    - "Public repository Johnnnny0823/CYCUPICKAS"
limitations:
  zh: "自動解析無法覆蓋所有教師非標準格式課綱，需搭配人工覆寫檔補強。"
  en: "Rule-based parsing cannot cover every non-standard syllabus format without manual overrides."
lessonsLearned:
  zh: "好的工程設計能用最小權限與本地處理滿足需求，不必為了用 AI 而將敏感資料送上雲端。"
  en: "Good engineering solves user pain points locally with minimal privileges rather than sending user data to cloud APIs unnecessarily."
---

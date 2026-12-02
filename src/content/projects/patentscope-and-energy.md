---
order: 12
category: engineering
badge:
  zh: 資訊系統與資料分析
  en: Info Systems & Data Integrity
title:
  zh: PatentScope AI 與台灣綠能三問：資訊檢索與資料完整性實作
  en: PatentScope AI & Taiwan Green Energy Analytics
subtitle:
  zh: 專利引用追溯檢索、開放資料清理（移除 22,032 筆重複）與 SHA-256 校驗
  en: Patent Citation RAG (v1.0.0-mvp) & Reproducible Open-Data Integrity Verification (v2.0.0)
summary:
  zh: 整合臺灣專利自然語言／布林檢索原型（PatentScope AI），以及針對台電公開資料進行重複紀錄清理與 19 檔 SHA-256 完整性驗證的可重現研究專案（台灣綠能三問）。
  en: Combines a Taiwan patent retrieval MVP with a reproducible energy open-data integrity study that removed 22,032 duplicate rows and verified 19 files via SHA-256.
status:
  zh: PatentScope v1.0.0-mvp｜綠能三問 v2.0.0（公開整理版）
  en: PatentScope v1.0.0-mvp | Green Energy v2.0.0 (Public Release)
tags: ["RAG", "SHA-256", "Data Integrity", "Reproducibility", "SQL"]
repoUrl: "https://github.com/Johnnnny0823/taiwan-green-energy-analytics"
repoLabel: "GitHub: Johnnnny0823/taiwan-green-energy-analytics"
images:
  - src: "/images/rag/patent-workspace.png"
    captionZh: "PatentScope AI 專利檢索與來源引用追溯工作區"
    captionEn: "PatentScope AI patent search and citation workspace."
  - src: "/images/energy/daily_load_reserve.png"
    captionZh: "台灣綠能三問：資料清理後每日尖峰負載與供電餘裕分析圖表"
    captionEn: "Taiwan Green Energy Analytics: cleaned daily peak load and reserve margin chart."
problem:
  zh: "政府開放資料與專利文本常存在重複紀錄或來源難以追溯的問題，若未經清理與完整性校驗即進行分析，將導致統計結論失真。"
  en: "Public open datasets and patent corpora often suffer from silent duplicate records and weak source traceability."
motivation:
  zh: "建立具備來源引用追溯與自動化 SHA-256 校驗的資料分析與檢索工作流。"
  en: "Built retrieval and analytics pipelines featuring explicit citation provenance and automated SHA-256 verification."
myContribution:
  zh:
    - "發起綠能競賽後之資料復原與統計查核，要求建立一鍵重現與雜湊校驗。"
    - "主導 PatentScope AI 需求設計與本機測試驗收。"
  en:
    - "Initiated post-competition data recovery, duplicate auditing, and one-click reproducibility."
    - "Directed PatentScope AI requirements and local test acceptance."
aiCollaboration:
  zh: "資料清理腳本、統計檢定與檢索介面皆由本人親自撰寫；異常資料發現與研究限制揭露由本人把關。"
  en: "Cleaning scripts, statistics, and search UI were all authored by me; anomaly discovery and limitation reporting were overseen by me."
architecture:
  zh: "PatentScope AI 支援自然語言與布林檢索並保留來源追溯；綠能三問以複合鍵（DATETIME＋FUEL_TYPE＋UNIT_NAME）去重並產出 19 檔 SHA-256 清單。"
  en: "PatentScope pairs NL/Boolean search with citation provenance; Energy Analytics enforces composite-key deduplication and 19-file SHA-256 manifests."
methodology:
  zh: "透過自動化測試套件驗證資料清理前後筆數、複合鍵唯一性與統計主張。"
  en: "Verified row counts, composite-key uniqueness, and statistical claims via automated test suites."
evaluation:
  zh: "PatentScope 本機通過 15 項測試；綠能三問成功移除 2026/01/01 整天 22,032 筆重複紀錄（清理後 1,982,880 筆）、19 檔 SHA-256 校驗無不符、31 項測試全數通過。"
  en: "PatentScope passed 15 local tests; Energy Analytics removed 22,032 duplicate rows (leaving 1,982,880 clean rows), verified 19 SHA-256 hashes, and passed 31 tests."
evidence:
  zh:
    - "GitHub: Johnnnny0823/RAG (v1.0.0-mvp) 與 Johnnnny0823/taiwan-green-energy-analytics (v2.0.0)"
    - "GitHub Pages 公開分析報告頁面"
  en:
    - "GitHub: Johnnnny0823/RAG (v1.0.0-mvp) & Johnnnny0823/taiwan-green-energy-analytics (v2.0.0)"
    - "Public GitHub Pages analytics report"
limitations:
  zh: "綠能三問原競賽未入圍，且部分缺漏時間點係採用 Internet Archive 封存之代理資料（非找回官方原始檔）；PatentScope 僅本機 MVP 部署。"
  en: "Energy Analytics did not place in the original contest and uses Internet Archive proxy data for missing windows; PatentScope is local MVP only."
lessonsLearned:
  zh: "在任何 AI 或資料分析之前，「資料完整性與重複值檢查」是避免垃圾進垃圾出的第一道防線。"
  en: "Data integrity and deduplication checks must precede any statistical or AI modeling."
---

---
order: 2
category: security
badge:
  zh: 資安研究原型｜v0.1.3-alpha
  en: Security Prototype | v0.1.3-alpha
title:
  zh: CyberShield AI：證據導向涉詐與網路威脅偵測平台
  en: CyberShield AI — Evidence-Grounded Threat Detection Prototype
subtitle:
  zh: 確定性規則優先、SHA-256 證據可追溯與 165 涉詐網域實證評估
  en: Deterministic-First Risk Triage, SHA-256 Auditability, and 165 Scam-Domain Evaluation
summary:
  zh: 面向中小企業的確定性資安風險管理原型。以靜態分析、規則與 165 威脅情資產生發現事項，AI 僅負責依結構化證據產生解釋，並公開包含負面結果的實驗室評測數據。
  en: A research prototype for SME security triage where deterministic rules and threat intel produce auditable findings and AI only explains structured evidence—including transparent negative results.
status:
  zh: 研究原型 v0.1.3-alpha（含 GitHub Actions CI）
  en: Research Prototype v0.1.3-alpha (with GitHub Actions CI)
tags: ["Threat Intelligence", "Phishing Detection", "165 Dataset", "AgentDojo", "FastAPI"]
repoUrl: "https://github.com/Johnnnny0823/CyberShield"
repoLabel: "GitHub: Johnnnny0823/CyberShield"
images:
  - src: "/images/cybershield/01-system-architecture.png"
    captionZh: "CyberShield AI 整體系統架構圖（確定性規則優先，AI 僅負責證據解釋）"
    captionEn: "CyberShield AI System Architecture (deterministic rules first; AI explains evidence only)."
  - src: "/images/cybershield/02-dashboard.png"
    captionZh: "CyberShield AI 風險管理儀表板操作畫面"
    captionEn: "CyberShield AI Risk Management Dashboard."
  - src: "/images/cybershield/ci-1-main-run-summary.png"
    captionZh: "GitHub Actions CI 自動化測試通過紀錄"
    captionEn: "GitHub Actions CI automated test summary."
problem:
  zh: "中小企業缺乏專職資安人力且難以解讀傳統掃描輸出，而直接交由 LLM 判讀又容易產生幻覺或誤將未知狀態標為安全。"
  en: "SMEs lack dedicated security staff to interpret raw scanner outputs, while pure-LLM triage risks hallucinations or marking unverified targets as safe."
motivation:
  zh: "希望建立「確定性優先、未知不等於安全、預設不外連執行受檢目標」的工程原型，並以真實公開資料檢驗靜態偵測規則的實際極限。"
  en: "Designed a deterministic-first, non-executing triage pipeline and benchmarked its real-world recall limits against public scam datasets."
myContribution:
  zh:
    - "提出「資安普及化與確定性證據優先」研究定位與人工審核流程。"
    - "決定導入 165 公開涉詐網域與 AgentDojo 基準執行外部負面測試，堅持公開低召回率結果。"
    - "主導版本凍結、CI 驗收規範與已知限制界定。"
  en:
    - "Defined the deterministic-first product/research positioning and human-review workflow."
    - "Initiated external negative testing against the 165 scam-domain dataset and AgentDojo benchmark."
    - "Managed release acceptance, CI gates, and explicit limitation reporting."
aiCollaboration:
  zh: "前後端程式碼（FastAPI / Next.js / Chrome Extension）、測試腳本撰寫、研究原則制定、外部基準選用與負面結果公開決策皆由本人親自實作與主導。"
  en: "FastAPI/Next.js/Extension implementation, test scripting, architecture principles, benchmark selection, and transparent reporting were all authored and driven by me."
architecture:
  zh: "整合釣魚訊息／URL 靜態分析、AI Skill/MCP 設定稽核與授權依賴掃描，每筆發現事項皆附來源、工具版本與 SHA-256 雜湊；另含單機模擬之加法秘密分享跨企業統計原型。"
  en: "Combines static phishing/URL rules, Skill/MCP auditing, and SHA-256 evidence chaining, plus a single-host simulated additive secret-sharing prototype."
methodology:
  zh: "於 docs/RESULTS.md 嚴格區分「模擬」與「實驗室」評測，事前鎖定判定規則並記錄執行環境與資料集雜湊。"
  en: "Strictly separates simulated vs. lab evaluations in docs/RESULTS.md with pre-locked rules and dataset hashes."
evaluation:
  zh: "H2 合成釣魚資料集（40 筆）達 Precision 0.882、Recall 0.750、F1 0.811、FPR 0.100；T1 針對 96,707 個 165 涉詐網域測試，純網域啟發式規則召回率僅 0.10%–0.38%（Tranco 誤報 0.32%）；T3 AgentDojo 整體偵測率 24.0%（正常欄位誤報 0/527）；H8 22 項跨前後端測試向量通過（0.66 ms 中位數）。"
  en: "H2 synthetic phishing (n=40): F1 0.811 (P=0.882, R=0.750, FPR=0.100); T1 165 dataset (96,707 domains): 0.10%–0.38% recall (0.32% Tranco FPR); T3 AgentDojo: 24.0% detection (0/527 benign FP); H8: 22/22 shared vectors passed (0.66 ms)."
evidence:
  zh:
    - "GitHub Actions CI 通過紀錄與 v0.1.3-alpha Release 驗收文件"
    - "docs/RESULTS.md 完整量測數據與負面結果紀錄"
    - "前後端共用 22 項測試向量（pytest + Vitest）"
  en:
    - "GitHub Actions CI run logs and v0.1.3-alpha acceptance docs"
    - "docs/RESULTS.md reproducible metrics including negative results"
    - "22 shared test vectors verified in pytest and Vitest"
limitations:
  zh: "165 涉詐網域保留集尚未評估；純靜態網域規則對短生命週期詐騙網域召回率極低；H1/H3/H7 尚未執行人體或真實企業場域實驗。"
  en: "165 holdout set not yet evaluated; static domain heuristics show low recall on short-lived scam domains; H1/H3/H7 remain unvalidated in field studies."
lessonsLearned:
  zh: "體認到「未量測過的規則不應宣稱有效」，誠實呈現低召回率比美化合成指標更有研究價值。"
  en: "Learned that unmeasured heuristics must never be claimed effective, and reporting negative recall transparently is essential for credible security engineering."
---

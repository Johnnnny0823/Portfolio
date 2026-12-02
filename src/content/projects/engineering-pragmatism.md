---
order: 6
category: ai-security
badge:
  zh: 開源 Agent Skill｜MIT
  en: Open-Source Agent Skill | MIT
title:
  zh: Engineering Pragmatism Skill：AI 程式代理工程與安全規範
  en: Engineering Pragmatism Skill — Governance for AI Coding Agents
subtitle:
  zh: 最小必要變更、證據導向開發與軟體供應鏈安全規範
  en: Minimal Change, Evidence-Driven Development, and Software Supply Chain Security
summary:
  zh: 為 Claude Code 與 Codex 等 AI Coding Agent 設計的開源 Markdown 工程規範，避免過度工程與未驗證遠端腳本執行，並明確區分提示詞引導與強制安全沙盒的邊界。
  en: An open-source Markdown skill instilling evidence-driven decisions, minimal diffs, and supply-chain caution in AI coding agents—while distinguishing prompt guidance from OS sandboxes.
status:
  zh: 已開源發布（v1.0.0 暨 Decision-driven Refinement 候選版）
  en: Open-Source Release (v1.0.0 & Decision-driven Refinement Candidate)
tags: ["AI Governance", "Supply Chain Security", "Minimal Change", "Claude Code", "Codex"]
repoUrl: "https://github.com/Johnnnny0823/engineering-pragmatism"
repoLabel: "GitHub: Johnnnny0823/engineering-pragmatism"
images:
  - src: "/images/pragmatism/social-preview.png"
    captionZh: "Engineering Pragmatism Skill 專案核心原則視覺"
    captionEn: "Engineering Pragmatism core principles visual."
problem:
  zh: "AI Coding Agent 在開發時常出現未經查證即重寫架構、重複造輪子，或直接執行未驗證遠端安裝腳本與讀取敏感檔案等風險。"
  en: "AI coding agents often over-engineer, reinvent existing helpers, or execute unverified remote install scripts without checking evidence first."
motivation:
  zh: "將實務開發踩坑累積的工程紀律與安全檢查，轉化為輕量、無執行期依賴的標準化規範。"
  en: "Codified practical engineering discipline and supply-chain checks into a lightweight, zero-dependency Markdown skill."
myContribution:
  zh:
    - "發想工程決策規則並觀察 AI 開發常見失效模式。"
    - "主導版本迭代、規範精簡目標與安全邊界界定。"
  en:
    - "Originated the rule requirements from observing common AI coding agent failures."
    - "Directed iterative refinement and strict distinction between guidance and enforcement."
aiCollaboration:
  zh: "AI 協助精簡結構與產生多輪測試案例；規範內容取捨與拒絕過度誇大安全保證由本人決定。"
  en: "AI assisted with structural tightening and test scenarios; rule scope and honest security framing were decided by me."
architecture:
  zh: "純 Markdown 規範檔（SKILL.md），零腳本與零執行期依賴，定義證據蒐集、最小變更與供應鏈檢查原則。"
  en: "Pure Markdown specification (SKILL.md) with zero scripts or runtime dependencies."
methodology:
  zh: "透過 RC1–RC3 與 Decision-driven Skill Refinement 進行結構壓縮與規則覆蓋矩陣檢查。"
  en: "Iterated through RC1–RC3 and Decision-driven Refinement with rule-coverage matrices."
evaluation:
  zh: "依據 metrics.json，將規範精簡收斂至 1,046 英文詞（8,258 bytes，由 1,261 詞精簡）；審查報告維持 CONDITIONAL GO，誠實標示僅改善資訊密度而不直接宣稱提升模型安全性。"
  en: "Per metrics.json, refined from 1,261 to 1,046 English words (8,258 bytes); review marked CONDITIONAL GO without overclaiming model safety gains."
evidence:
  zh:
    - "GitHub 開源儲存庫 Johnnnny0823/engineering-pragmatism"
    - "metrics.json 與 rule-coverage-matrix 驗收產物"
  en:
    - "Public repository Johnnnny0823/engineering-pragmatism"
    - "metrics.json and rule-coverage-matrix review artifacts"
limitations:
  zh: "Skill 屬於提示詞層級規範，不等同作業系統 Sandbox 或強制存取控制（Reference Monitor），無法保證模型絕對不繞過。"
  en: "Prompt-level skills are advisory, not OS sandboxes or reference monitors, and cannot guarantee zero bypass."
lessonsLearned:
  zh: "理解「規範引導」與「技術強制隔離」的本質差異，進而催生後續在執行層實作策略閘門的研究方向。"
  en: "Recognized the boundary between advisory rules and hard enforcement, motivating execution-layer policy gates."
---

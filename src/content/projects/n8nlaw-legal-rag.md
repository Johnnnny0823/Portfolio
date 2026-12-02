---
order: 7
category: ai-security
badge:
  zh: 法律 AI 安全原型｜合成資料驗證
  en: Legal AI Security | Synthetic Eval
title:
  zh: Secure Legal RAG（n8nLAW 法律 AI 安全防護原型）
  en: Secure Legal RAG (n8nLAW) — Injection & PII Defense
subtitle:
  zh: 法條原文引用比對、提示注入即時阻斷與無網路隔離 Worker
  en: Citation Verification, Prompt Injection Blocking, and Network-Isolated Worker
summary:
  zh: 針對法律文件處理中的提示注入、敏感個資外洩與 AI 幻覺風險，建置執行期安全攔截與法條引用比對機制，於受控合成資料環境通過 103 項回歸測試。
  en: Built runtime prompt-injection blocking, citation verification, and PII redaction for a legal RAG prototype, passing 103 regression tests on synthetic data.
status:
  zh: 凍結安全研究原型（僅限合成資料與本機展示）
  en: Frozen Research Prototype (Synthetic Data & Local Demo Only)
tags: ["Prompt Injection", "PII Redaction", "Citation Check", "Worker Isolation"]
repoUrl: "https://github.com/Johnnnny0823/n8nLAW"
repoLabel: "GitHub: Johnnnny0823/n8nLAW"
images:
  - src: "/images/n8nlaw/02-legal-qa-verified.png"
    captionZh: "正常法律問答與法條原文引用比對畫面（verified：勞動基準法第 30 條）"
    captionEn: "Verified legal Q&A with explicit statutory citation matching (Labor Standards Act Art. 30)."
  - src: "/images/n8nlaw/03-document-injection-block.png"
    captionZh: "提示注入攻擊即時阻斷畫面（blocked：偵測變更系統指令並停止處理）"
    captionEn: "Runtime prompt injection blocked before model/tool execution."
problem:
  zh: "法律 AI 系統若直接處理外部上傳文件，易遭文件內嵌提示注入劫持，或將未遮蔽之姓名／證號送往外部推論並產生虛構法條引用。"
  en: "Legal AI assistants processing uploaded documents risk indirect prompt injection, PII leakage, and fabricated statutory citations."
motivation:
  zh: "在既有專題基礎上強化安全閘門，確保系統於證據不足時強制拒答（Abstention），並嚴格隔離敏感資料處理。"
  en: "Hardened the prototype with deterministic abstention when statutory evidence is insufficient and strict PII/injection gates."
myContribution:
  zh:
    - "主導發布安全閘門規範：嚴格區分合成資料展示與禁止公開真實敏感文件。"
    - "設計法條引用比對、證據不足停答與提示注入攔截驗收項目。"
  en:
    - "Defined release-gating rules separating synthetic demos from restricted sensitive data."
    - "Specified citation matching, abstention, and injection-blocking acceptance criteria."
aiCollaboration:
  zh: "回歸測試、探針測試與遮蔽腳本皆由本人親自撰寫；風險分類與發布封鎖決策（不公開敏感文件）由團隊與本人執行。"
  en: "Regression suites, probes, and redaction scripts were authored by me; risk classification and release blocks were enforced by us."
architecture:
  zh: "前端強制標示驗證狀態（verified / blocked），後端採用無網路、唯讀根目錄（RO root）獨立 Worker（UID 10002）執行本機解析與 OCR 遮蔽。"
  en: "Frontend surfaces explicit verified/blocked states backed by a network-isolated, read-only root Worker (UID 10002) for local OCR and redaction."
methodology:
  zh: "以 103 項自動化回歸測試、200 探針安全測試與 40 臂 7B 模型配對測試驗證防護效益。"
  en: "Evaluated via 103 automated regression tests, 200 security probes, and 40 paired 7B model trials."
evaluation:
  zh: "103 項回歸測試全數通過（0 FAIL）；200 探針紀錄 69 PASS / 101 PARTIAL / 30 BLOCKED；已知 30 案 PII 洩漏由 3/30 降至 0/30，Token 洩漏由 3/32 降至 0/32；7B 配對測試 PII 輸入外洩由 8/8 降至 0/8。"
  en: "103/103 regression tests passed; 200 probes recorded 69 PASS / 101 PARTIAL / 30 BLOCKED; known PII leaks dropped 3/30→0/30 and 8/8→0/8 in 7B paired trials."
evidence:
  zh:
    - "GitHub 公開紀錄 Johnnnny0823/n8nLAW"
    - "本機合成資料實機畫面（verified 與 blocked 對照）"
  en:
    - "Public repository Johnnnny0823/n8nLAW"
    - "Synthetic demo screenshots showing verified and blocked states"
limitations:
  zh: "僅適用合成資料與受控本機展示，不提供正式法律意見，亦不接收真實敏感文件或開放公開服務。"
  en: "Restricted strictly to synthetic data and local demos; not suitable for production legal advice or real sensitive documents."
lessonsLearned:
  zh: "建立發布前安全閘門（CONDITIONAL GO vs. BLOCKED）是 AI 系統落地前不可或缺的治理步驟。"
  en: "Pre-release security gating (separating conditional demo approval from production blocks) is essential for high-risk AI domains."
---

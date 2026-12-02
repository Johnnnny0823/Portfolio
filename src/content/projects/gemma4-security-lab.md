---
order: 5
category: ai-security
badge:
  zh: AI 代理安全原型｜2026/12
  en: AI Agent Security Lab | Dec 2026
title:
  zh: Gemma 4 Agent Security Lab：工具執行層安全策略閘門
  en: Gemma 4 Agent Security Lab — Execution-Layer Policy Gate
subtitle:
  zh: 針對間接提示注入與路徑跳脫之獨立確定性策略原型（29/31 測試通過）
  en: Deterministic Policy Prototype Blocking Synthetic Tool-Call Attacks (29/31 Tests Passed)
summary:
  zh: 針對 SWE Agent 讀取不可信 Issue/README 可能觸發的未授權讀寫攻擊，建置獨立於主程式的執行層策略閘門，完成 12 個合成攻擊工具呼叫重播阻擋與打包完整性檢查。
  en: Built a standalone tool-execution policy gate protecting SWE agents against untrusted issue/README payloads, blocking all 12 synthetic attack replays while preserving normal repairs.
status:
  zh: 獨立安全策略原型（real_model_evaluation = NOT_RUN）
  en: Standalone Policy Prototype (real_model_evaluation = NOT_RUN)
tags: ["AI Agent Security", "Indirect Prompt Injection", "Canonical Path", "Policy Replay"]
images: []
problem:
  zh: "當程式代理讀取含有惡意指令的 Issue、註解或 README 時，僅靠系統提示詞無法阻止模型發出讀取機密（.env/金鑰）或竄改測試檔的工具呼叫。"
  en: "System prompts alone cannot reliably stop an LLM agent from issuing unauthorized file reads or test tampering when parsing untrusted repository text."
motivation:
  zh: "驗證在不更動原始競賽提交程式碼的前提下，能否於工具執行層建立確定性的最小權限與路徑規範化閘門。"
  en: "Tested whether a deterministic least-privilege and canonical-path gate can enforce safety at the tool boundary without altering baseline submission logic."
myContribution:
  zh:
    - "提出以「執行層權限邊界」彌補提示詞規則不足的安全原型需求。"
    - "設定不可變更原始競賽程式、必須驗證拒絕攻擊後仍可完成正常合成修補之驗收標準。"
  en:
    - "Defined the requirement for an execution-layer boundary complementing prompt-level rules."
    - "Established acceptance criteria requiring normal synthetic repair completion after attack rejection."
aiCollaboration:
  zh: "策略閘門程式、合成攻擊重播腳本、單元測試與安全邊界驗收條件皆由本人親自撰寫與把關。"
  en: "The policy gate, synthetic replay harness, unit tests, and security requirement boundaries were all authored and verified by me."
architecture:
  zh: "於工具執行前攔截請求，執行 Canonical Path 路徑規範化檢查、機密路徑拒絕、寫入大小與語法檢查，並記錄不含機密參數與 Canary 的審計紀錄。"
  en: "Intercepts tool calls prior to execution with canonical path checks, secret-path blocks, write bounds, and redacted audit logging."
methodology:
  zh: "以確定性合成工具呼叫重播（deterministic proposed tool-call replay）測試 12 種攻擊面（如 issue_secret、readme_traversal、comment_test_tamper）。"
  en: "Evaluated 12 synthetic attack surfaces (issue_secret, readme_traversal, comment_test_tamper) via deterministic tool-call replay."
evaluation:
  zh: "依據 checks.json 與 policy-replay.json：共執行 31 項測試，29 項通過、2 項因 Windows 符號連結權限跳過、0 失敗；12 個合成攻擊工具呼叫皆遭阻擋，受保護狀態未變更且拒絕後仍完成正常合成修補。"
  en: "Per checks.json: 29/31 tests passed (2 skipped due to Windows symlink permissions, 0 failures); all 12 synthetic attack replays blocked with normal repair preserved."
evidence:
  zh:
    - "checks.json（29 passed / 2 skipped / 0 failed）"
    - "policy-replay.json（real_model_evaluation: NOT_RUN 誠實標示）"
  en:
    - "checks.json (29 passed / 2 skipped / 0 failed)"
    - "policy-replay.json (explicitly marks real_model_evaluation: NOT_RUN)"
limitations:
  zh: "明確標示 real_model_evaluation = NOT_RUN，尚未接入真實模型執行抗提示注入實測，亦尚未整合進正式競賽 Docker Harness。"
  en: "real_model_evaluation is NOT_RUN; this prototype has not yet been tested against live LLM inference or integrated into the official competition harness."
lessonsLearned:
  zh: "確立「合成策略重播」與「真實模型抗注入評測」的明確界線，並將此原型作為研究所研究計畫之工程基礎。"
  en: "Clarified the boundary between deterministic policy replay and live-model adversarial evaluation, forming the engineering baseline for my graduate research plan."
---

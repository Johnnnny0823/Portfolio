---
order: 1
category: security
badge:
  zh: 公開安全公告｜GHSA
  en: Published Advisory | GHSA
title:
  zh: Claude-BugHunter 安全漏洞研究（GHSA-vf2h-gj32-wqpj）
  en: Claude-BugHunter Security Advisory (GHSA-vf2h-gj32-wqpj)
subtitle:
  zh: 缺少身分驗證與 Host 標頭驗證導致 DNS Rebinding 讀取本機檔案（CVSS 5.3）
  en: Missing Authentication and Host-Header Validation Allowing DNS Rebinding File Read (CVSS 5.3)
summary:
  zh: 針對開源 AI 輔助滲透測試工具的本機儀表板進行信任邊界審計，發現其未驗證身分與 Host 標頭，經本機重現與負責任揭露後獲公開 Reporter 署名。
  en: Audited the local dashboard server of an open-source AI bug-hunting toolkit, reproduced a DNS rebinding file-read path, and responsibly disclosed it to a published GHSA.
status:
  zh: "已公開安全公告（Reporter: Johnnnny0823；未宣稱取得 CVE）"
  en: "Published Advisory (Reporter: Johnnnny0823; no CVE claimed)"
tags: ["CWE-306", "CWE-346", "DNS Rebinding", "CVSS 5.3", "Responsible Disclosure"]
repoUrl: "https://github.com/elementalsouls/Claude-BugHunter/security/advisories/GHSA-vf2h-gj32-wqpj"
repoLabel: "GitHub Security Advisory GHSA-vf2h-gj32-wqpj"
images:
  - src: "/images/ghsa/ghsa_advisory.png"
    captionZh: "GitHub Security Advisory GHSA-vf2h-gj32-wqpj 公開頁面（列示 CVSS 5.3、CWE-306/346 與 Johnnnny0823 Reporter 署名）"
    captionEn: "Published GitHub Security Advisory GHSA-vf2h-gj32-wqpj showing CVSS 5.3, CWE-306/346, and Reporter credit."
problem:
  zh: "AI 資安工具常啟動本機 Web Dashboard 供操作人員檢視掃描結果，但若假設「只綁定 localhost 即安全」而省略認證與來源檢查，瀏覽器開啟外部惡意網頁時便可能跨越同源邊界。"
  en: "Local web dashboards bundled with security tools often assume localhost binding alone is sufficient, leaving endpoints exposed to cross-origin DNS rebinding attacks."
motivation:
  zh: "在研究 AI 資安自動化工具時，希望從「工具使用者」轉為檢視「工具本身的信任邊界」，驗證本機服務在瀏覽器威脅模型下的實際風險。"
  en: "Investigated the trust boundary of AI security tooling itself rather than treating local helper servers as implicitly trusted."
myContribution:
  zh:
    - "針對 AI 資安工具本機儀表板提出身分驗證與來源邊界疑慮。"
    - "分析請求處理邏輯，於本機環境設計並驗證 DNS Rebinding 讀取敏感檔案的可行性。"
    - "依循負責任揭露流程向專案維護者提交完整影響說明，獲採納並列名 Reporter。"
  en:
    - "Raised the initial trust-boundary question regarding the local dashboard server."
    - "Analyzed request handling and verified local DNS rebinding exploitability."
    - "Submitted a responsible disclosure report to the maintainer, resulting in published advisory credit."
aiCollaboration:
  zh: "AI 協助初步程式碼閱讀、整理請求路徑與撰寫通報草稿；問題發想、本機環境驗證、影響評估及與維護者之負責任揭露溝通由本人負責，公開公告中亦明確揭露 AI 協助。"
  en: "AI assisted with initial code reading and report drafting; problem framing, local verification, impact assessment, and disclosure communication were conducted by me and disclosed in the advisory."
architecture:
  zh: "受影響元件為 dashboard.py 啟動之 HTTP 服務，雖於啟動時檢查監聽介面，但處理 GET/POST 請求時未實施認證（CWE-306）且未驗證 HTTP Host / Origin 標頭（CWE-346）。"
  en: "The dashboard HTTP handler checked bind host at startup but lacked per-request authentication (CWE-306) and Host/Origin header validation (CWE-346)."
methodology:
  zh: "檢視伺服器路由與檔案掃描端點，確認外部網頁可透過 DNS Rebinding 將網域解析至 127.0.0.1，並向未驗證的掃描端點發起請求讀取本機設定與憑證檔。"
  en: "Audited endpoint handlers and verified that a malicious page using DNS rebinding to 127.0.0.1 can invoke local file-scanning endpoints without credentials."
evaluation:
  zh: "維護者確認漏洞成因並發布 GHSA-vf2h-gj32-wqpj，評定 CVSS 3.1 分數為 5.3（Medium，AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:N/A:N）。"
  en: "Maintainer confirmed the root cause and published GHSA-vf2h-gj32-wqpj with CVSS 3.1 score 5.3 (Medium)."
evidence:
  zh:
    - "公開安全公告識別碼：GHSA-vf2h-gj32-wqpj"
    - "Reporter 署名：Johnnnny0823"
    - "CWE-306（關鍵功能缺少身分驗證）、CWE-346（來源驗證錯誤）"
  en:
    - "Published Advisory ID: GHSA-vf2h-gj32-wqpj"
    - "Credited Reporter: Johnnnny0823"
    - "CWE-306 & CWE-346"
limitations:
  zh: "攻擊需要使用者於執行儀表板期間造訪惡意網頁並觸發 DNS Rebinding（AC:H / UI:R）；目前公告未另行申請 CVE 編號。"
  en: "Exploitation requires user interaction while the dashboard is running (AC:H / UI:R); no separate CVE has been assigned."
lessonsLearned:
  zh: "理解僅靠啟動時檢查 127.0.0.1 綁定並不足以防禦瀏覽器端攻擊，本機工具仍須強制驗證 Host 標頭與隨機存取權杖。"
  en: "Loopback bind checks at startup do not protect against browser-mediated DNS rebinding without per-request Host validation and bearer tokens."
---

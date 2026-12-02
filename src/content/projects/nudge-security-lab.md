---
order: 3
category: security
badge:
  zh: 畢業專題 × 安全架構研究
  en: Capstone × Security Architecture
title:
  zh: Nudge 自律管理系統與安全架構研究
  en: Nudge Self-Discipline System & Security Architecture Lab
subtitle:
  zh: 敏感健康資料隱私保護、角色同意權隔離與 Deletion Fence 帳號刪除圍欄
  en: Health-Data Privacy, Role-Scoped Consent, and Account Deletion Fence Architecture
summary:
  zh: 將大學畢業專題延伸為雲端存取控制與帳號生命週期安全研究，設計 Cloud-owned 隱私請求流程與 account_deletion_fences 鎖定機制，防止刪除過程中的 TOCTOU 復活風險。
  en: Extended our university capstone into a cloud access-control study implementing App Check-protected privacy workflows and account deletion fences to prevent TOCTOU account resurrection.
status:
  zh: 畢業專題系統整合與安全架構設計（合併單一項目）
  en: Capstone System Integration & Security Lab (Unified Entry)
tags: ["Firestore Rules", "App Check", "Deletion Fence", "Access Control", "ADR 0014"]
repoUrl: "https://github.com/z1nnz/graduation-project-nudge"
repoLabel: "GitHub: z1nnz/graduation-project-nudge"
images:
  - src: "/images/nudge/lobby-group-hall.png"
    captionZh: "Nudge 最新「團體會館」大廳介面（共讀大日曆、共同進度長桌與挑戰拼圖）"
    captionEn: "Nudge Group Hall lobby interface (shared calendar, progress table, and group challenge)."
  - src: "/images/nudge/study-room-live.png"
    captionZh: "Nudge 最新「期末衝刺自習室」即時讀書房與多人共讀畫面"
    captionEn: "Nudge Study Room live focus session interface."
  - src: "/images/nudge/admin-dashboard.png"
    captionZh: "Nudge 營運與隱私資料請求管理後台驗收畫面"
    captionEn: "Nudge Admin Dashboard for privacy data-request operations."
problem:
  zh: "自律平台整合生理健康資料（步數、心率、睡眠）與家長－學生跨帳號關係，若僅於前端隱藏按鈕或清除本機快取，無法防止越權讀取或帳號刪除後的資料殘留與復活。"
  en: "Self-discipline platforms handling health telemetry and Guardian-Child links cannot rely on client-side hiding or local cache clearing, which leaves cloud data exposed or resurrectable."
motivation:
  zh: "希望在畢業專題實際業務場景中，練習將「身分驗證（AuthN）」與「伺服器端授權（AuthZ）」徹底分離，實作可稽核的隱私資料生命週期。"
  en: "Applied strict separation of authentication and server-side authorization to protect sensitive health records and formal account deletion."
myContribution:
  zh:
    - "參與畢業專題系統規劃與開發，並主導延伸安全架構分析（Nudge Security Lab）。"
    - "參與定義家長－學生同意權隔離與 Cloud-owned 隱私請求流程規格。"
    - "針對帳號刪除中的競爭條件（TOCTOU）提出 Deletion Fence 與操作租約鎖定設計方向。"
  en:
    - "Co-developed the capstone platform and led the security architecture extension (Nudge Security Lab)."
    - "Defined Guardian-Child consent isolation and Cloud-owned privacy request specifications."
    - "Designed the Deletion Fence and operation-lease locking direction to mitigate TOCTOU races."
aiCollaboration:
  zh: "Cloud Functions、Firestore Rules 規則、自動化單元／驗收測試、威脅模型分析與 ADR 隱私規範審查皆由本人與團隊親自開發及主導。"
  en: "Cloud Functions, Firestore Rules, widget/unit tests, threat modeling, and ADR privacy reviews were authored and directed by me and the team."
architecture:
  zh: "依據 ADR 0009 與 ADR 0014：資料匯出與刪除皆經受 App Check 保護之 Cloud Callable 執行；啟動刪除時寫入 account_deletion_fences/{uid} 使 Firestore Rules 立即 Fail-closed，並以 account_operation_leases/{uid} 拒絕並行操作。"
  en: "Per ADR 0009/0014: exports and deletions run via App Check callables; execution activates account_deletion_fences/{uid} for fail-closed Firestore rules alongside short operation leases."
methodology:
  zh: "設計高低權限與跨關係測試情境（Guardian 嘗試寫入 Child 私有文件、刪除後舊邀請重新綁定等），驗證刪除前後兩次資料清排與最小化墓碑留存。"
  en: "Tested cross-role authorization boundaries and double-drain erasure followed by pseudonymous 365-day evidence tombstones."
evaluation:
  zh: "完成 20 餘份架構決策紀錄（ADR）與本機模擬器驗收截圖，驗證個人總覽、團體會館、讀書房與營運管理後台之角色存取邊界。"
  en: "Documented 20+ ADRs and verified role boundaries across personal, group hall, study room, and admin surfaces in emulator acceptance runs."
evidence:
  zh:
    - "ADR 0009（版本化健康同意權與稽核）、ADR 0014（正式隱私資料權利工作流）"
    - "本機模擬器驗收測試截圖集（大廳、讀書房、營運後台）"
  en:
    - "ADR 0009 (Versioned Health Consent) & ADR 0014 (Formal Privacy Data-Rights Workflow)"
    - "Emulator acceptance screenshots across Lobby, Study Room, and Admin Dashboard"
limitations:
  zh: "跨裝置雲端同步與端到端刪除下載流程尚須於正式生產環境完成最後驗收。"
  en: "Full cross-device production sync and end-to-end export/deletion verification in live cloud remain pending."
lessonsLearned:
  zh: "體認到帳號刪除不是單純的 DELETE 語句，而是牽涉到租約鎖定、規則失效封閉與關係不可復活的分散式狀態機問題。"
  en: "Learned that secure account deletion is a distributed state-machine problem requiring leases, fail-closed rules, and resurrection prevention."
---

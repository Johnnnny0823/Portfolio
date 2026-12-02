---
order: 9
category: competition
badge:
  zh: 新竹政策黑客松｜決賽入圍
  en: Hsinchu Hackathon | Finalist
title:
  zh: 竹聘安 AI：移工聘僱合規助手
  en: Zhupin-An AI — Migrant Employment Compliance Assistant
subtitle:
  zh: 115 年新竹政策黑客松決賽入圍（FastAPI + PaddleOCR + Qdrant 法規檢索）
  en: 2026 Hsinchu Policy Hackathon Finalist (FastAPI + Local OCR + Qdrant Legal RAG)
summary:
  zh: 協助聘僱移工之家庭與產業雇主，透過本機 OCR 遮蔽與法規檢索將許可函與通報證明整理為具法源依據及期限計算的待辦清單。
  en: Assists employers in converting migrant-worker permits into legally grounded deadline checklists using local PaddleOCR redaction and Qdrant statute retrieval.
status:
  zh: 115 年新竹政策黑客松 決賽入圍（未獲獎；合成資料展示）
  en: 2026 Hsinchu Policy Hackathon Finalist (Non-winning; synthetic demo)
tags: ["FastAPI", "PaddleOCR", "Qdrant", "Compliance", "PII Redaction"]
repoUrl: "https://github.com/Johnnnny0823/ai.zhupinan"
repoLabel: "GitHub: Johnnnny0823/ai.zhupinan"
images:
  - src: "/images/photos/hsinchu_hackathon_marked.jpg"
    captionZh: "115 年新竹政策黑客松競賽現場（紅色箭頭標示為本人）"
    captionEn: "2026 Hsinchu Policy Hackathon site photo (red arrow indicates author)."
  - src: "/images/zhupinan/live_todos.jpg"
    captionZh: "竹聘安 AI 實機系統畫面（公文擷取與法定待辦期限追蹤）"
    captionEn: "Zhupin-An AI live demo showing extracted statutory deadlines."
problem:
  zh: "家庭與中小企業雇主聘僱移工時面臨繁複的法定通報期限（體檢、聘僱許可、展延等），漏辦即面臨高額罰鍰。"
  en: "Employers face complex statutory reporting deadlines for migrant workers where missed filings result in heavy fines."
motivation:
  zh: "將政策法規轉化為可追溯法條原文的確定性待辦清單，同時避免敏感公文個資直接外流。"
  en: "Translate complex labor regulations into verifiable deadline checklists while redacting PII locally via PaddleOCR."
myContribution:
  zh:
    - "參與團隊競賽開發、法規待辦流程設計與決賽現場展示。"
  en:
    - "Participated in team development, compliance workflow design, and final pitch."
aiCollaboration:
  zh: "FastAPI/SQLite 程式實作與前端介面建置皆由本人與團隊親自開發；政策需求對接與展示驗證由團隊執行。"
  en: "FastAPI/SQLite implementation and UI development were authored by me and the team; policy alignment and demo verification were handled by the team."
architecture:
  zh: "FastAPI + SQLite 後端搭配本機 PaddleOCR 掃描擷取遮蔽、Qdrant 向量法規檢索與確定性期限規則計算。"
  en: "FastAPI + SQLite backend with local PaddleOCR redaction, Qdrant vector retrieval, and deterministic deadline rules."
methodology:
  zh: "以合成聘僱許可函與入國通報書測試擷取欄位、人工確認步驟與期限計算正確性。"
  en: "Tested field extraction, human confirmation, and statutory deadline calculation using synthetic permit documents."
evaluation:
  zh: "成功入圍 115 年新竹政策黑客松（智慧城市・社福安居組）決賽（最終未獲獎）。"
  en: "Selected as Finalist in the 2026 Hsinchu Policy Hackathon (Smart City & Social Welfare track)."
evidence:
  zh:
    - "GitHub 公開專案 Johnnnny0823/ai.zhupinan"
    - "活動公開手冊名單與決賽現場實機畫面"
  en:
    - "Public repository Johnnnny0823/ai.zhupinan"
    - "Official event booklet listing and live demo screenshots"
limitations:
  zh: "屬競賽決賽示範系統，使用合成公文資料，實際案件期限仍須由當事人或主管機關核對。"
  en: "Hackathon prototype demonstrated on synthetic documents; real-world filings must still be verified with authorities."
lessonsLearned:
  zh: "在法規與合規場景中，AI 適合負責非結構化文件解析，但期限計算必須交給確定性規則以確保可稽核性。"
  en: "In legal compliance, AI should handle document parsing while deterministic rules must compute statutory deadlines."
---

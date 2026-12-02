export const SITE_META = {
  nameZh: '鄭翔元',
  nameEn: 'Hsiang-Yuan Cheng',
  handle: 'Johnnnny0823',
  hackerone: 'johnsnow94823',
  kaggle: 'johnsnowmanyoyoyo',
  githubUrl: 'https://github.com/Johnnnny0823',
  hackeroneUrl: 'https://hackerone.com/johnsnow94823',
  taglineZh: '資訊管理學系大四學生｜AI 輔助安全研究｜軟體安全與 AI 系統工程',
  taglineEn: 'Information Management Student | AI-Assisted Security Research | Software Security & AI Engineering',
};

export const TERMINAL_LINES = [
  { key: 'user', zh: 'johnnnny0823@ntut-applicant:~$ whoami', en: 'johnnnny0823@ntut-applicant:~$ whoami' },
  { key: '學歷 / Role', zh: '中原大學 資訊管理學系（2027 畢業）→ 報考資安碩士班', en: 'B.B.A. Information Management (CYCU, 2027) -> M.S. InfoSec Applicant' },
  { key: '安全公告 / Advisory', zh: 'GHSA-vf2h-gj32-wqpj（Reporter）｜CVSS 5.3｜CWE-306 / 346', en: 'GHSA-vf2h-gj32-wqpj (Reporter) | CVSS 5.3 | CWE-306 / CWE-346' },
  { key: '研究主軸 / Focus', zh: '應用安全 · 間接提示注入 · AI 代理工具執行防禦', en: 'AppSec · Indirect Prompt Injection · Tool Execution Guardrails' },
  { key: '語文 / English', zh: 'TOEIC 805｜純靜態無追蹤安全架構', en: 'TOEIC 805 | Security-by-Design Static Portfolio' },
];

export const DISCLOSURES = [
  {
    id: 'GHSA-vf2h-gj32-wqpj',
    typeZh: '公開 GitHub 安全公告',
    typeEn: 'Published GitHub Security Advisory',
    target: 'elementalsouls/Claude-BugHunter (dashboard.py)',
    severity: 'CVSS 3.1: 5.3 (Medium) · CWE-306, CWE-346',
    roleZh: 'Reporter 署名：Johnnnny0823（公告已揭露 AI 協助研究；未宣稱取得 CVE）',
    roleEn: 'Credited Reporter: Johnnnny0823 (AI-assisted analysis disclosed; no CVE claimed)',
    summaryZh:
      '發現本機儀表板元件缺少身分驗證且未檢查 HTTP Host 標頭，惡意網頁可透過 DNS Rebinding 繞過同源政策讀取任意本機檔案並外洩機密憑證。',
    summaryEn:
      'Identified missing authentication and Host-header validation in the local dashboard server, allowing DNS rebinding to read arbitrary local files and exfiltrate secrets.',
    link: 'https://github.com/elementalsouls/Claude-BugHunter/security/advisories/GHSA-vf2h-gj32-wqpj',
  },
  {
    id: 'CVE-2025-64245',
    typeZh: '公開 CVE 本機重現分析',
    typeEn: 'Known CVE Local Reproduction',
    target: 'WordPress Plugin: Import external attachments (≤ 1.5.12)',
    severity: 'CVSS 3.1: 4.3 (Medium) · CWE-862 (Missing Authorization)',
    roleZh: 'AI 輔助分析與本機重現既有 CVE（經平台比對為 Duplicate，非原始發現者）',
    roleEn: 'AI-assisted local reproduction of existing CVE (confirmed Duplicate; not original discoverer)',
    summaryZh:
      '於隔離本機環境使用管理員與低權限 Subscriber 帳號進行對照測試，驗證低權限使用者越權觸發外部附件匯入之授權缺失行為。',
    summaryEn:
      'Reproduced missing authorization behavior locally by comparing Admin and low-privilege Subscriber requests against attachment import endpoints.',
    link: 'https://nvd.nist.gov/vuln/detail/CVE-2025-64245',
  },
  {
    id: 'Falsification-Reflections',
    typeZh: '第三方否證回饋與研究方法修正',
    typeEn: 'Methodology Refinement from Closed Cases',
    target: '已結案之公開原則反思（不揭露未公開或受限案件細節）',
    severity: 'Rejected / Informative 結案反思',
    roleZh: '建立「端到端外部請求路徑驗證」與「區分預設組態與強化建議」原則',
    roleEn: 'Established end-to-end external path verification and default-config threat modeling',
    summaryZh:
      '從第三方審查駁回與 Informative 結案中修正研究方法：不再直接呼叫內部函式充當 PoC，而是從不可信外部 HTTP 入口完整驗證並核對預設組態。',
    summaryEn:
      'Learned from Rejected/Informative feedback to validate PoCs end-to-end from untrusted external entry points rather than calling internal helpers.',
    link: '',
  },
];

export const RESEARCH_INTERESTS = [
  {
    title: 'Software & Application Security',
    descZh: '存取控制邊界、身分驗證與授權分離（Authentication vs. Authorization）、商業邏輯與資料生命週期安全。',
    descEn: 'Access control boundaries, authentication/authorization separation, and account lifecycle security.',
  },
  {
    title: 'Vulnerability Research & Responsible Disclosure',
    descZh: '開源軟體程式碼審計、本機隔離重現、端到端威脅模型界定與負責任揭露流程。',
    descEn: 'Open-source code auditing, isolated reproduction, threat modeling, and responsible disclosure.',
  },
  {
    title: 'AI Agent Security & Indirect Prompt Injection',
    descZh: '研究 AI 程式代理讀取不可信外部資料時的工具呼叫劫持風險，以及執行層最小權限策略閘門與效用權衡。',
    descEn: 'Evaluating indirect prompt injection risks and execution-layer least-privilege guardrails vs. utility trade-offs.',
  },
  {
    title: 'AI-Assisted Secure Development & Testing',
    descZh: '探索 AI 輔助安全測試的人工驗證門檻、可重現評測環境建置與統計檢定（如 Exact McNemar Test）。',
    descEn: 'Human-in-the-loop validation for AI-assisted security testing, reproducible harnesses, and statistical rigor.',
  },
];

export const WRITEUPS = [
  {
    titleZh: 'Tokens, Not Tools: Anatomy of a Wall-Clock-Bound Gemma 4 SWE Agent',
    titleEn: 'Tokens, Not Tools: Anatomy of a Wall-Clock-Bound Gemma 4 SWE Agent',
    venueZh: 'Kaggle Hackathon Writeup（Google Gemma 4 Developer Agent Paper Track，2026/11/12 提交，評選中；非同儕審查論文）',
    venueEn: 'Kaggle Hackathon Writeup (Google Gemma 4 Developer Agent Paper Track, Nov 2026, Judging in progress; non-peer-reviewed)',
    summaryZh:
      '探討在 4×L4 GPU、32k 上下文與 12 小時限制下 SWE Agent 之時間瓶頸。40 任務 9 次控制實驗平均解決 18.2 ± 1.6 題（p ≥ 0.125）；另透過依賴固定將有效評測任務由 48 恢復至 100/129 題。',
    summaryEn:
      'Analyzes wall-clock bottlenecks of a 31B W4A16 SWE agent on 4×L4 GPUs. Nine controlled runs solve 18.2 ± 1.6/40 tasks (p ≥ 0.125); per-task dependency pinning restores valid evals from 48 to 100/129.',
    url: 'https://www.kaggle.com/datasets/johnsnowmanyoyoyo/tokens-not-tools-code',
  },
];

export const COMPETITIONS = [
  {
    year: '2026',
    nameZh: '中原大學第四屆解決未來問題能力競賽',
    nameEn: '4th CYCU Future Problem Solving Competition',
    teamZh: 'AI 幫你監｜中原選課系統 AI 決策增強插件',
    teamEn: 'AI Watchdog | CYCUPICKAS Course Decision Extension',
    resultZh: '正式獲獎：季軍（團隊獎金新臺幣 20,000 元）',
    resultEn: '3rd Place (Team Award: NTD 20,000)',
    natureZh: '實際系統開發與決賽簡報',
    natureEn: 'Implemented Chrome Extension & Final Pitch',
    photo: '/images/photos/cycu_3rd_place_marked.png',
    captionZh: '季軍頒獎合影（紅色箭頭為本人）',
    captionEn: '3rd Place award photo (red arrow indicates author)',
  },
  {
    year: '2026',
    nameZh: 'OWASP BeNeLux 2026 Wargame',
    nameEn: 'OWASP BeNeLux 2026 Wargame (SecDim Play)',
    teamZh: '個人參賽（johnsnow94823）',
    teamEn: 'Individual Participant (johnsnow94823)',
    resultZh: '官方參賽證書｜主辦方來信列為 Top-ranked participant（最終名次待公布；含 AI 輔助解題）',
    resultEn: 'Official Certificate | Organizer email noted "one of our top-ranked participants" (final rank pending; AI-assisted)',
    natureZh: '防禦性安全程式修補競賽',
    natureEn: 'Defensive Secure Coding Wargame',
    photo: '/images/certificates/secdim_owasp_benelux_2026.png',
    captionZh: 'SecDim 官方核發參賽證書',
    captionEn: 'SecDim Official Participation Certificate',
  },
  {
    year: '2026',
    nameZh: '115 年新竹政策黑客松',
    nameEn: '2026 Hsinchu Policy Hackathon',
    teamZh: '竹聘安 AI｜移工聘僱合規助手',
    teamEn: 'Zhupin-An AI | Migrant Worker Compliance Assistant',
    resultZh: '決賽入圍（未獲獎）',
    resultEn: 'Finalist (Non-winning)',
    natureZh: '政策實作展示與決賽簡報',
    natureEn: 'Policy Prototype & Final Pitch',
    photo: '/images/photos/hsinchu_hackathon_marked.jpg',
    captionZh: '競賽現場討論交流（紅色箭頭為本人）',
    captionEn: 'Hackathon discussion (red arrow indicates author)',
  },
  {
    year: '2025',
    nameZh: '衛星數位應用創新大賽（數位產業署）',
    nameEn: '2025 Satellite Digital Application Innovation Contest',
    teamZh: 'AI 幫你監｜DeepBlue Eye 深藍之眼',
    teamEn: 'AI Watchdog | DeepBlue Eye',
    resultZh: '決賽入圍（未獲獎；僅創意構想與簡報，未實際研發）',
    resultEn: 'Finalist (Conceptual proposal only; no implementation)',
    natureZh: '創意構想提案與決審簡報',
    natureEn: 'Conceptual Proposal & Pitch',
    photo: '/images/photos/satellite_finalist.jpg',
    captionZh: '決賽入圍證書紀念照',
    captionEn: 'Finalist certificate commemorative photo',
  },
];

export const CERTIFICATES = [
  {
    date: '2026-12-01',
    titleZh: '網路安全法規：隱私權與合規治理',
    titleEn: 'Cybersecurity Law: Navigating Privacy and Compliance',
    issuerZh: '伊利諾大學厄巴納-香檳分校（Coursera）',
    issuerEn: 'University of Illinois Urbana-Champaign (Coursera)',
    image: '/images/certificates/coursera_cyber_law_privacy.png',
    verifyUrl: 'https://coursera.org/verify/0KK3R9ZSBQ0O',
    verifyLabel: 'Verify: 0KK3R9ZSBQ0O',
  },
  {
    date: '2026-12-01',
    titleZh: '網路安全法規：法律與供應商風險管理',
    titleEn: 'Cybersecurity Law: Managing Legal and Vendor Risk',
    issuerZh: '伊利諾大學厄巴納-香檳分校（Coursera）',
    issuerEn: 'University of Illinois Urbana-Champaign (Coursera)',
    image: '/images/certificates/coursera_cyber_law_vendor.png',
    verifyUrl: 'https://coursera.org/verify/20GGOR0LMDRM',
    verifyLabel: 'Verify: 20GGOR0LMDRM',
  },
  {
    date: '2026-12-01',
    titleZh: '網路安全與隱私保護（Microsoft）',
    titleEn: 'Cybersecurity and Privacy',
    issuerZh: 'Microsoft（Coursera）',
    issuerEn: 'Microsoft (Coursera)',
    image: '/images/certificates/coursera_microsoft_cyber_privacy.png',
    verifyUrl: 'https://coursera.org/verify/8UJZNAR9BBWD',
    verifyLabel: 'Verify: 8UJZNAR9BBWD',
  },
  {
    date: '2025-11-19',
    titleZh: '深度學習基礎理論與實踐（能力認證）',
    titleEn: 'Fundamentals of Deep Learning (Certificate of Competency)',
    issuerZh: 'NVIDIA Deep Learning Institute',
    issuerEn: 'NVIDIA Deep Learning Institute',
    image: '/images/certificates/nvidia_deep_learning_2025.png',
    verifyUrl: '',
    verifyLabel: 'ID: NKvM8gNIRZOzqSBdxCTzfA',
  },
  {
    date: '2026-10-18',
    titleZh: 'Google 認證教育家 第 2 級',
    titleEn: 'Google Certified Educator Level 2',
    issuerZh: 'Google for Education（效期至 2029/10/18）',
    issuerEn: 'Google for Education (Valid through 2029/10/18)',
    image: '/images/certificates/google_educator_lv2.png',
    verifyUrl: '',
    verifyLabel: '2026/10/18 – 2029/10/18',
  },
  {
    date: '2026-10-18',
    titleZh: 'Google 認證教育家 第 1 級',
    titleEn: 'Google Certified Educator Level 1',
    issuerZh: 'Google for Education（效期至 2029/10/18）',
    issuerEn: 'Google for Education (Valid through 2029/10/18)',
    image: '/images/certificates/google_educator_lv1.png',
    verifyUrl: '',
    verifyLabel: '2026/10/18 – 2029/10/18',
  },
];

export const SKILLS_ROADMAP = {
  currentZh: [
    '資訊系統開發與關聯式資料庫（SQL / MySQL / PostgreSQL）',
    'Python / TypeScript / JavaScript / Dart（系統開發與安全驗證）',
    'Web 與雲端存取控制分析（Authentication / Authorization / Firestore Rules）',
    '本機安全測試、Git/GitHub PR 與 CI 自動化驗證',
    'AI Coding Agent 工作流設計與實證評測基礎',
  ],
  currentEn: [
    'Information Systems & Relational Databases (SQL / MySQL / PostgreSQL)',
    'Python / TypeScript / JavaScript / Dart (Software development & verification)',
    'Web & Cloud Access Control Analysis (AuthN/AuthZ, Firestore Rules)',
    'Local Security Testing, Git/GitHub PR Workflows & CI Verification',
    'AI Coding Agent Workflows & Empirical Evaluation Foundations',
  ],
  learningZh: [
    'Linux 作業系統底層與系統安全機制',
    '密碼學數學基礎與安全協定分析',
    '逆向工程（Reverse Engineering）與二進位分析（Binary Analysis）',
    '自動化漏洞偵測、符號執行與形式化驗證方法',
    '目標進修：PortSwigger Web Security Academy、picoCTF 與 AIS3 新型態資安暑期課程',
  ],
  learningEn: [
    'Linux OS Internals & Systems Security',
    'Applied Cryptography & Security Protocol Analysis',
    'Reverse Engineering & Binary Analysis (Planned)',
    'Automated Vulnerability Detection, Symbolic Execution & Formal Verification',
    'Planned Practice: PortSwigger Web Security Academy, picoCTF & AIS3 Summer Course',
  ],
};

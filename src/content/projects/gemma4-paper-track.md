---
order: 4
category: ai-security
badge:
  zh: Kaggle Paper Track｜2026
  en: Kaggle Paper Track | 2026
title:
  zh: "Tokens, Not Tools: Gemma 4 SWE 代理實證瓶頸分析"
  en: "Tokens, Not Tools: Wall-Clock-Bound Gemma 4 SWE Agent Study"
subtitle:
  zh: 探討固定 GPU 與時間預算下之程式修補瓶頸、評測可靠性修復與多層 Watchdog
  en: Empirical Bottleneck Anatomy, Local Eval Restoration (48→100), and Layered Watchdog
summary:
  zh: 向 Google Gemma 4 Developer Agent Paper Track 提交之實證研究文章。發現 31B W4A16 代理受限於 Token 生成速度，但單純增加工具或時間預算未見統計顯著改善（p ≥ 0.125）；同時修復了無 Docker 環境評測有效性。
  en: Submitted writeup to the Gemma 4 Paper Track. Showed token generation dominates wall-clock time yet extra tool/time budgets yield no significant gain (p ≥ 0.125), while fixing local eval reliability.
status:
  zh: 已提交競賽研究文章（Judging in progress；非同儕審查論文）
  en: Submitted Hackathon Writeup (Judging in progress; non-peer-reviewed)
tags: ["LLM Agents", "SWE-bench", "Exact McNemar", "vLLM", "System Reliability"]
repoUrl: "https://www.kaggle.com/datasets/johnsnowmanyoyoyo/tokens-not-tools-code"
repoLabel: "Kaggle Dataset: johnsnowmanyoyoyo/tokens-not-tools-code"
images: []
problem:
  zh: "公開競賽榜單常只比較單次分數微幅起伏，卻忽略模型推論隨機性與評測環境依賴版本錯誤，導致研究人員誤判調參方向。"
  en: "Public leaderboard comparisons often mistake run-to-run stochastic noise and broken local grading environments for real agent improvements."
motivation:
  zh: "在固定 4×L4 GPU 與 12 小時限制的競賽條件下，釐清真正限制開源權重模型程式修補成功率的瓶頸，並解決無人監督 GPU 實驗凍結問題。"
  en: "Diagnosed what actually binds a local 31B quantized SWE agent under a 12-hour 4×L4 budget and prevented silent GPU job freezes."
myContribution:
  zh:
    - "提出研究發想並參與競賽整體策略制定。"
    - "觀察每次 Kaggle 提交的排行榜回饋，提出推理時間、工具預算與配置調整方向進行多輪迭代。"
    - "完成競賽研究文章與公開程式碼集提交。"
  en:
    - "Proposed the core research question and guided competition strategy."
    - "Observed leaderboard feedback across submissions and directed parameter/time-cap iterations."
    - "Submitted the final writeup and public code dataset."
aiCollaboration:
  zh: "實驗腳本撰寫、執行紀錄分析與 Exact McNemar 統計檢定皆由本人親自實作與執行；調整方向屬 Agent 配置參數調整（Parameter Tuning），而非模型權重微調（Fine-tuning）。"
  en: "Experiment scripting, trace analysis, and Exact McNemar testing were authored and executed by me. Tuning refers strictly to agent configuration parameters, not model weight fine-tuning."
architecture:
  zh: "採用單一 ReAct 工具呼叫代理（Gemma 4 31B W4A16，vLLM Tensor Parallelism=4，32,768 Context），搭配外層程序監督、Task Watchdog 與程序群組終止清理機制。"
  en: "Single-agent ReAct loop on Gemma 4 31B W4A16 (vLLM TP=4, 32k context) guarded by a multi-layer process-group watchdog."
methodology:
  zh: "先以 Gold Patch（應通過）與 Empty Patch（應失敗）驗證本機評測有效性，再於 40 個有效任務上以 Exact McNemar Test 比較 8 種配置、9 次控制實驗。"
  en: "Validated tasks via Gold/Empty patch checks, then evaluated 8 configurations across 9 runs on 40 validated tasks using Exact McNemar tests."
evaluation:
  zh: "模型生成速度約 31 tokens/s；9 次控制實驗平均解決 18.2 ± 1.6 / 40 題（範圍 15–21，配對 p ≥ 0.125），未見統計顯著改善；逐任務固定依賴版本使有效評測任務由 48 恢復至 100/129 題；5 種 Linux 故障注入情境下 Watchdog 皆於期限內完成清理。"
  en: "Generation averaged ~31 tok/s; 9 runs solved 18.2 ± 1.6/40 tasks (p ≥ 0.125, no detectable gain); per-task dependency pinning restored 48→100/129 valid tasks; watchdog bounded all 5 fault-injection freezes."
evidence:
  zh:
    - "Kaggle 公開研究程式碼資料集（tokens-not-tools-code）"
    - "2026/11/12 提交之完整英文 Hackathon Writeup"
  en:
    - "Kaggle public dataset (tokens-not-tools-code)"
    - "Full Hackathon Writeup submitted Nov 12, 2026"
limitations:
  zh: "主要控制實驗僅 40 題、多數配置重複次數有限、Subprocess 環境不等同官方 Docker，且不能將未達顯著差異誤解為證明各方法完全相同。"
  en: "Controlled runs cover 40 tasks with limited repeats; subprocess grading differs from official Docker; non-significance does not prove equivalence."
lessonsLearned:
  zh: "學會區分排行榜雜訊與統計證據（p ≥ 0.125 不得宣稱有效），並認識到可靠評測基礎設施對實證研究的決定性影響。"
  en: "Learned not to overclaim leaderboard fluctuations as improvements (p ≥ 0.125) and why evaluation validity must precede tuning."
---

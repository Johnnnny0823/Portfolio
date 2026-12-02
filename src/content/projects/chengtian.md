---
order: 11
category: engineering
badge:
  zh: 團隊遊戲開發｜3D 環境建模
  en: Team Game Dev | 3D Modeling
title:
  zh: 《承天》多人修仙生活 RPG 團隊開發
  en: Chengtian — Team RPG 3D Environment & GitHub Collaboration
subtitle:
  zh: Blender Python 程式化建模（山城街屋、殿堂、岩石、樹木）與 GitHub PR/CI 協作
  en: Blender Python Modeling (Street Houses, Halls, Rocks, Trees) & GitHub PR/CI Workflow
summary:
  zh: 在多人 RPG 遊戲《承天》團隊開發中擔任環境資產製作者，完成山城街屋、傳統殿堂、河流溪岸、岩石與垂柳樹木等 3D 建模，並依團隊 GitHub PR 與 CI 規格審查流程合併交付。
  en: Contributed 3D environment assets (mountain street houses, traditional halls, rocks, trees, and riverbanks) to a team RPG via Blender/Python and strict GitHub PR/CI review workflows.
status:
  zh: 團隊協作開發中（負責環境資產建模與合併交付）
  en: Active Team Development (Environment Assets Merged via PR/CI)
tags: ["Blender", "Unity", "Python", "GitHub PR/CI", "LOD"]
repoUrl: "https://github.com/z1nnz/chengtian"
repoLabel: "GitHub: z1nnz/chengtian"
images:
  - src: "/images/chengtian/ct_street_houses.jpg"
    captionZh: "《承天》山城街屋建築群 3D 建模（木構店面、燈籠與屋瓦）"
    captionEn: "Chengtian mountain street houses 3D modeling."
  - src: "/images/chengtian/ct_courtyard_hall.jpg"
    captionZh: "《承天》傳統中式殿堂／議事堂建築 3D 建模與庭院光影"
    captionEn: "Chengtian traditional hall architecture and courtyard lighting."
  - src: "/images/chengtian/ct_moss_rock.jpg"
    captionZh: "《承天》苔蘚岩石與蕨類植被 3D 建模"
    captionEn: "Chengtian mossy boulder and fern vegetation modeling."
  - src: "/images/chengtian/ct_willow_tree.jpg"
    captionZh: "《承天》垂柳樹木 3D 模型（含比例尺參照）"
    captionEn: "Chengtian willow tree 3D asset with scale reference."
problem:
  zh: "多人團隊開發 3D 遊戲場景時，若各成員資產比例、原點與 LOD 規範不一致，匯入 Unity 時會產生破圖、碰撞錯誤與效能瓶頸。"
  en: "Multi-author 3D game worlds break quickly in Unity without strict scale, origin, collision, and LOD standards."
motivation:
  zh: "在真實多人協作環境中練習依規格交付工程資產，並熟悉 Git LFS、Pull Request 審查與 CI 品質閘門。"
  en: "Practiced specification-driven asset delivery with Git LFS, Pull Request reviews, and automated CI checks."
myContribution:
  zh:
    - "擔任遊戲環境資產的實際製作者，完成山城街屋、傳統殿堂、河流溪岸、苔蘚岩石、垂柳樹木與地形植被建模。"
    - "執行 LOD0/1/2 減面與匯出規範檢查，並依團隊審查意見完成多輪修正與合併。"
  en:
    - "Authored 3D environment assets including street houses, halls, riverbanks, rocks, willow trees, and terrain."
    - "Performed LOD0/1/2 checks and resolved review feedback through GitHub PRs."
aiCollaboration:
  zh: "Blender Python 程式化建模腳本、模型調整、規格驗證與 GitHub 分支合併皆由本人親自撰寫與執行（不將整體遊戲視為本人獨立開發）。"
  en: "Blender Python scripts, asset refinement, spec checks, and PR submissions were all authored and performed by me."
architecture:
  zh: "採用獨立分支開發 → Blender/Python 建模與 FBX/GLB 匯出檢查 → GitHub Pull Request 與 CI 規格審查 → 合併至 main 主分支匯入 Unity。"
  en: "Feature branch → Blender/Python modeling & FBX/GLB export validation → GitHub PR & CI review → merge to main for Unity integration."
methodology:
  zh: "樣品優先審查與分批建模，確保接縫、材質與多層細節（LOD）符合 Unity 整合標準。"
  en: "Sample-first review and batch modeling to guarantee clean seams, materials, and LOD compliance."
evaluation:
  zh: "多批環境資產（含河流溪岸、山城街屋與後院練功場模組）皆已通過團隊審查並合併至主分支。"
  en: "Multiple asset batches (riverbanks, street houses, courtyard modules) passed team review and merged into main."
evidence:
  zh:
    - "GitHub 公開儲存庫 z1nnz/chengtian 與合併 PR 紀錄"
    - "五張真實 Blender 3D 建模渲染圖（街屋、殿堂、岩石、垂柳、地形）"
  en:
    - "Public repository z1nnz/chengtian and merged PR history"
    - "Five verified Blender 3D modeling renders"
limitations:
  zh: "遊戲目前處於早期原型階段，核心系統（人物、劇情、伺服器）由其他團隊成員負責，手機效能優化仍在進行中。"
  en: "The game is in early prototype stage; core character/server systems are owned by other teammates."
lessonsLearned:
  zh: "體認到所有工程資產仍須經過嚴格的規格檢查與版本控制審查，才能安全整合進團隊主線。"
  en: "Engineered assets still require strict specification validation and PR review before merging into a shared codebase."
---

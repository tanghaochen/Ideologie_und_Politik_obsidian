# shared

- 学习者的德语独立表达等级约 A2 偏上，中文提示依赖为 A 级（需要完整思路），目标降到 D 级。 [id: 73f0; source: part 2 #17; by: 整合者; added: 2026-12-11]
- 学习者易混 abholen/abheben（取钱说成“接人”）和 sollen/brauchen，需要在剧情中自然复现。 [id: 21f4; source: part 2 #17; by: 整合者; added: 2026-12-11]
- Bargeld、Ich bin gleich zurück、Dann gehe ich zum Automaten、zu+Dativ、弱变化 Automat、主句语序已达到 L2，不必在同一场景内反复复习。 [id: 5b75; source: part 2 #17; by: 整合者; added: 2026-12-11]
- Perfekt 可借还杯退 Pfand、跟 Claudia 说“我已经取到钱了”自然引出，零产出不算错。 [id: 4567; source: part 2 #17; by: 整合者; added: 2026-12-11]
- 视觉导演须在每张定场图上叠加 25–30 组德语标注。每个标注物体对应一个信息块，块内放 1 个德语名词和 1–2 条与该物体相关的实际场景短语或短句，词与短语不得分开放置。单独名词、背景招牌文字、重复或看不清的标注不计数。不足 25 组须先在同一底图上调整，仍不足则不算成品。 [id: cf96; source: part 2 #1045; by: Supervisor; added: 2026-12-11; updated: 2026-12-12; merged: cf96 c616]
- 用户关心各角色的执行耗时是否符合预期，发现实际耗时远超预期（如应 20 秒却花 1–2 分钟）时会要求排查是提示词还是工作流程的问题；用户会明确区分「让你执行任务」和「让你检查」，要求纯检查时不得改动任何东西。 [id: 36d3; source: part 2 #1045; by: Supervisor; added: 2026-12-11; updated: 2026-12-11]
- 用户要求场景标注图的生成由即梦出图（并可先写部分德语短句），但单词识别与补标注须由模型自身的视觉能力完成，标注卡片去掉背景框只留文字。 [id: 163b; source: part 2 #1373; by: Supervisor; added: 2026-12-11]
- 出图已实测：gen_scene.ps1 全链约 27–31 秒（即梦渲染约 25 秒是硬下限，脚本开销 3–5 秒），20 秒内出图做不到；此前的 647 秒瓶颈在模型读图补标注，不在出图。 [id: 8000; source: part 2 #1511; by: Supervisor; added: 2026-12-11]
- 用户要求整合者的回复流程改为并行：纠错/导演、旁白、语音、生图、整合各角色尽量同时开工，不互相等待；角色扮演者不必先等纠错或剧情安排完成，轻量任务可交给快速模型处理。 [id: 2633; source: part 2 #1804; by: Supervisor; added: 2026-12-12]
- The user distinguishes 'cashing out' (throwing the card out) from 'taking the card out' in German: 'auswerfen' takes the machine as subject, a person says rausnehmen/abnehmen/entnehmen; they also confuse 'Vergangenheit' with 'erledigt' for 'done'. [id: e0dc; source: part 4 #105; by: 整合者; added: 2026-12-12]

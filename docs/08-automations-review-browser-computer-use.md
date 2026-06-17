# 08 自动化、Review、Browser 与 Computer Use

## 学习目标

- 能设计定期检查、提醒和线程续跑类任务。
- 能区分 code review、browser 验证、Chrome 登录态和桌面 UI 操作。
- 能把自动化任务写成可验证而不是“看一眼”的模糊请求。

## 官方文档解剖

manual 在 CLI/App/Cloud 大章中描述 automations、review、Computer Use、in-app browser 等能力，说明这些不是孤立功能，而是 Codex 执行工作流的一部分。[S08]

Automations 关注周期性或延迟执行；Review 关注对代码变更做检查；Browser 和 Computer Use 关注可视化或桌面交互验证。它们的共同点是都需要明确输入、输出和成功标准。[S08]

Browser 与 Computer Use 的出现说明：Codex 可以处理代码以外的操作，但这类操作更依赖当前会话、登录态、窗口状态和可见 UI，因此更需要安全边界。[S08]

## 中文深度拆解

好的自动化不是“每天帮我看看”，而是“按固定频率检查哪些源、记录哪些证据、什么情况提醒、什么情况不动作”。自动化提示应该自包含，不能依赖你临时记忆。[S08]

Code review 模式要优先找 bug、回归、风险和缺失测试，而不是把 diff 重新讲一遍。它适合 PR 质量控制，不适合替代完整测试和 CI。[S08]

Browser 验证适合本地网页、表单、截图、交互流程；Chrome extension 适合需要你本人 Chrome 登录态的任务；Computer Use 适合 Windows app 或系统 UI。三者风险不同，不能混用。[S08]

任何可视化或桌面操作都应避免把私密内容写进公开仓库。公开课程只描述流程，不提交真实截图、邮箱、OAuth code 或私密页面正文。[S08]

## 适用场景

- 每周检查申请进度：automation，输出状态和证据，不重复提交。[S08]
- PR 审查：review，重点列问题和文件位置。[S08]
- 本地网页 UI 验证：Browser Use，记录截图或关键断言。[S08]
- 需要已有 Chrome 登录态：Chrome extension，而不是普通 browser。[S08]
- Windows 应用操作：Computer Use，先确认可见窗口和风险。[S08]

## 常见误区

- 误区一：自动化提示不写检查源和停止条件。结果会变成不可复盘的“随便看看”。[S08]
- 误区二：让 review 写总结而不找风险。代码审查应先列发现的问题。[S08]
- 误区三：把桌面 UI 操作当低风险。它可能点击真实账号、真实网页或真实应用。[S08]

## 本机 Lab

完成 [Lab 08](../labs/lab-08.md)，设计一个每周检查型自动化提示和一个 PR review checklist。

## 验收清单

- [ ] 自动化提示包含频率、目标、数据源、提醒条件和不做什么。
- [ ] Review checklist 优先检查 bug、测试和行为回归。
- [ ] Browser/Chrome/Computer Use 的边界判断正确。

## 自测题

完成 [Quiz 08](../quizzes/quiz-08.md)。

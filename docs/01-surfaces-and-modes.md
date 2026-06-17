# 01 Codex 产品面与使用边界

## 学习目标

- 能说清 Codex 不是单一界面，而是一组面向不同开发场景的产品面。
- 能把“CLI、IDE、App、Cloud/Web、Browser、Chrome、Computer Use”映射到正确任务。
- 能识别学习资料、自动化、代码变更、网页验证、桌面操作分别该放在哪个 Codex surface。

## 官方文档解剖

官方 manual 先给出 Codex 的总定位，然后把 surfaces、modes、价格和成熟度放在前面，这是为了让使用者先理解“在哪个入口做事”，再学习命令和配置。[S01]

这一部分不是命令教程，而是产品地图。它告诉你 Codex 的能力会因入口不同而不同：本地 CLI 更接近终端工作流，IDE extension 更贴近编辑器，Codex app 更适合交互式计划、审阅和桌面侧协作，Cloud/Web 更适合托管和并行任务。[S01]

Feature maturity 的存在说明：学习 Codex 时不能把所有入口都当成同等稳定、同等权限、同等上下文。课程后面所有 Lab 都会先问“在哪个 surface 做”，再问“怎么做”。[S01]

## 中文深度拆解

理解 Codex 的第一步是放弃“一个万能聊天框”的想法。Codex 的核心价值是把模型、工具、文件系统、浏览器、外部连接器和审批策略组合成工程代理；不同 surface 只是这些能力的不同包装。[S01]

CLI 适合终端优先的人：你能明确当前目录、git 状态、命令输出和本地依赖。IDE 适合代码编辑上下文：你关心文件、选区和编辑器体验。App 适合长任务协作：你需要计划、浏览器、桌面能力、连接器和持续对话。Cloud/Web 适合把任务托管出去，但本地文件、凭据和交互方式会变。[S01]

Browser Use、Chrome extension 和 Computer Use 要分开理解。Browser Use 偏 Codex 控制的浏览器测试；Chrome extension 偏使用你已有 Chrome 登录态；Computer Use 偏 Windows 应用和系统 UI 操作。不要把它们当作同一种“上网能力”。[S01]

产品面选择会影响安全边界。能在 CLI 做的 git diff 检查，不一定适合用 Computer Use；需要你 Chrome 登录态的网页任务，也不应该默认改成无状态浏览器。先选 surface，后选工具，是减少误操作的关键。[S01]

## 适用场景

- 本地代码实现、测试、提交：优先 CLI 或 Codex app 的本地工作区。[S01]
- 编辑器内修复、选区解释、轻量重构：优先 IDE extension。[S01]
- 需要浏览器验证、网页表单、外部连接器或长线程复盘：优先 Codex app。[S01]
- 需要托管并行任务、远程执行或 GitHub 工作流接入：考虑 Cloud/Web 和 GitHub 相关能力。[S01]

## 常见误区

- 误区一：以为“Codex 能做”就等于“所有入口都能做”。正确做法是先确认当前 surface 暴露了哪些工具和权限。[S01]
- 误区二：把 Browser Use 和 Chrome extension 混用。前者不一定有你的登录态，后者依赖你的 Chrome 状态。[S01]
- 误区三：把本地私密数据直接拿去做公开课程截图。公开项目只应写抽象流程和脱敏示例。[S01]

## 本机 Lab

完成 [Lab 01](../labs/lab-01.md)，为 8 种任务选择正确 Codex surface，并写出原因。

## 验收清单

- [ ] 能用一句话解释每个 Codex surface 的主要用途。
- [ ] 能说明 Browser Use、Chrome extension、Computer Use 的区别。
- [ ] 能在任务开始前判断是否需要本地文件、浏览器登录态、桌面操作或远端托管。

## 自测题

完成 [Quiz 01](../quizzes/quiz-01.md)。

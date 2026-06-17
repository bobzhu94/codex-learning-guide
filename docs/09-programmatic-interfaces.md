# 09 非交互、SDK 与 GitHub Action

## 学习目标

- 能理解 Codex 的非交互和程序化入口适合什么任务。
- 能区分 App Server、GitHub Action、SDK、non-interactive mode 和 Agents SDK 集成。
- 能为批处理、CI 或工具化任务设计输入输出。

## 官方文档解剖

manual 的 programmatic interfaces 大章覆盖 App Server、Codex GitHub Action、Codex SDK、non-interactive mode、Agents SDK，说明 Codex 不只服务交互式聊天，也可以嵌入自动化系统。[S09]

这些接口的共同点是：交互减少，确定性要求提高。你不能依赖来回追问，必须提前给清晰 prompt、环境、权限、输出格式和失败处理。[S09]

GitHub Action 和 SDK 的存在说明 Codex 可被纳入工程流水线，但这也意味着必须更严格处理权限、secret、日志、审查和可回滚性。[S09]

## 中文深度拆解

非交互模式适合“输入明确、输出可检查”的任务，例如生成报告、跑静态检查、批量解释 diff、根据模板创建 issue 草稿。它不适合目标模糊、需要大量人类判断的任务。[S09]

SDK 适合把 Codex 能力嵌入自建工具；GitHub Action 适合在代码托管流程里触发检查或辅助修复；App Server 更偏把 Codex app 能力接入本地或自定义服务。[S09]

程序化入口的核心不是“更自动”，而是“更可控”。你要固定输入、输出 schema、失败状态、日志脱敏和权限范围，否则自动化会放大错误。[S09]

公开课程中讲 SDK 或 Action 时，应使用伪数据和最小示例，不要提交真实 secret、组织 ID、访问 token 或私有 repo 名称。[S09]

## 适用场景

- 生成固定格式报告：non-interactive mode。[S09]
- 在 PR 上自动审查：GitHub Action 或 GitHub connector 工作流。[S09]
- 自建内部工具调用 Codex：SDK。[S09]
- 把 Codex app 能力服务化：App Server。[S09]

## 常见误区

- 误区一：把非交互任务写得像聊天。程序化入口需要更严格输入输出。[S09]
- 误区二：CI 中给过大权限。Action 权限应尽量最小化。[S09]
- 误区三：把失败日志直接公开。日志可能包含路径、环境变量或私密上下文。[S09]

## 本机 Lab

完成 [Lab 09](../labs/lab-09.md)，设计一个非交互课程链接检查任务。

## 验收清单

- [ ] 能说明非交互模式适合哪些任务。
- [ ] 能写出输入、输出、失败状态和日志边界。
- [ ] 能解释 GitHub Action 中 secret 和权限的风险。

## 自测题

完成 [Quiz 09](../quizzes/quiz-09.md)。

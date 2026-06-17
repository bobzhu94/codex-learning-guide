# 10 企业治理、Hooks、Plugins 与 Windows

## 学习目标

- 能理解环境变量、access token、admin setup、governance、managed configuration、permissions 的关系。
- 能区分 Hooks、Plugins、Subagents、Memories、Remote connections、Sites、Windows platform。
- 能为团队或个人项目设计可治理、可审计的 Codex 使用规范。

## 官方文档解剖

manual 最后一大章覆盖 environment variables、access tokens、admin setup、auto-review、governance、managed configuration、subagents、plugins、hooks、memories、permissions、remote connections、sites、Windows platform 等内容，说明 Codex 在个人使用之外也涉及组织治理和平台集成。[S10]

Hooks 和 Plugins 属于扩展机制；Permissions 和 managed configuration 属于控制机制；Memories 和 remote connections 属于上下文机制；Windows platform 属于平台差异说明。[S10]

这些主题放在 caveats 附近，说明它们容易产生误解：功能越强，越需要明确边界、所有权、审计方式和故障处理。[S10]

## 中文深度拆解

企业治理关注“谁能用、能访问什么、默认策略是什么、如何审计”。个人配置能解决个人效率，组织配置解决一致性和风险控制。[S10]

Hooks 适合在生命周期节点做机械约束，例如命令前检查、提交前验证、工具调用前后策略。它不是写长篇行为说明的地方；长篇规则更适合 `AGENTS.md` 或 Skill。[S10]

Plugins 是可安装能力包，通常包括 skills、工具、MCP、hook、assets 或 app 配置。它比单个 Skill 更重，适合分发完整能力，而不是写一个教程段落。[S10]

Windows 平台学习要重视路径、编码、shell、权限、信任项目和本地状态。本课程采用 Windows 友好的路径写法，但公开内容不依赖你本机私密目录。[S11]

权限系统和审批策略要合并理解：一个团队可以通过 managed config 限制默认行为，也可以通过 repo 规则和 CI 约束具体项目。[S12]

## 适用场景

- 团队统一默认行为：managed configuration 和 governance。[S10]
- 对工具调用做硬性检查：hooks。[S10]
- 分发一套复用能力：plugins。[S10]
- 保存个人偏好或长期上下文：memories，但不要把 memory 当作当前事实来源。[S10]
- Windows 本机课程和 Lab：显式处理路径、编码和权限。[S11]

## 常见误区

- 误区一：用 memory 代替官方文档。记忆适合偏好和历史，不适合当前产品事实。[S10]
- 误区二：把 plugin 和 skill 混同。Plugin 是包，Skill 是其中一种可复用工作流。[S10]
- 误区三：忽略 Windows 差异。路径空格、PowerShell 编码和权限会直接影响 Lab 是否可复现。[S11]

## 本机 Lab

完成 [Lab 10](../labs/lab-10.md)，为一个团队 Codex 使用规范设计治理层级。

## 验收清单

- [ ] 能区分 hooks、plugins、skills、rules 的责任。
- [ ] 能解释 managed configuration 和个人配置的区别。
- [ ] 能列出 Windows 上公开课程项目的 3 个注意事项。

## 自测题

完成 [Quiz 10](../quizzes/quiz-10.md)。

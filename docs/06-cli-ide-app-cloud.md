# 06 CLI、IDE、App 与 Cloud

## 学习目标

- 能比较 CLI、IDE extension、Codex app、Cloud/Web 的上下文和限制。
- 能理解工作树、Windows app、故障排查和本地环境对任务结果的影响。
- 能为不同开发任务选择合适入口和验证方式。

## 官方文档解剖

manual 的 CLI/IDE/App/Cloud 大章跨度很大，包含 CLI command reference、internet access、automations、cloud environments、app commands、app features、settings、Chrome extension、CLI features、IDE features、Computer Use、browser、review、worktrees、Windows app 和 troubleshooting。[S06]

这种结构说明 Codex 不是单一“命令行工具”。同一能力可能在不同入口有不同开关、上下文、授权方式和验证路径。[S06]

Worktrees 和 troubleshooting 被放在同一大区域，提醒学习者：很多看似“Codex 不会做”的问题，实际来自 git 根目录、工作树隔离、依赖安装、登录态、网络或平台差异。[S06]

## 中文深度拆解

CLI 的优势是明确、可脚本化、贴近 git 和测试命令。它适合本地 repo 内的可重复工程任务，但需要你理解当前目录、shell、环境变量和依赖状态。[S06]

IDE extension 的优势是贴近编辑器上下文，适合解释当前文件、局部修改和代码导航。它不一定适合长时间跨系统自动化，因为上下文和交互方式不同。[S06]

Codex app 的优势是长线程、工具组合和桌面协作。它能把计划、文件、浏览器、连接器、GitHub 操作和最终汇总放在同一任务里，但更需要清晰的权限和发布边界。[S06]

Cloud/Web 的优势是托管和并行，但学习时要特别区分“本地 repo 状态”和“远端环境状态”。如果任务依赖本机 Chrome 登录态、Windows 文件或本地缓存，Cloud 不一定是正确入口。[S06]

## 适用场景

- 需要直接跑本地测试：CLI 或本地 App 工作区。[S06]
- 需要编辑器局部协作：IDE extension。[S06]
- 需要跨 GitHub、浏览器和本机文件的长任务：Codex app。[S06]
- 需要远端托管任务或并行探索：Cloud/Web，但要先确认环境和凭据。[S06]

## 常见误区

- 误区一：把 CLI 命令教程直接搬到 App 或 Cloud。入口不同，权限和上下文也不同。[S06]
- 误区二：忽略工作树。Codex 看见哪个 git root，会影响 status、diff、提交和 PR。[S06]
- 误区三：在 Windows 上忽略路径空格、编码和 shell 差异。[S06]

## 本机 Lab

完成 [Lab 06](../labs/lab-06.md)，为 12 个任务选择 CLI、IDE、App 或 Cloud。

## 验收清单

- [ ] 能解释本地工作区和远端环境的区别。
- [ ] 能识别工作树和 git root 对 Codex 的影响。
- [ ] 能为 Windows 路径和 PowerShell 差异写出注意事项。

## 自测题

完成 [Quiz 06](../quizzes/quiz-06.md)。

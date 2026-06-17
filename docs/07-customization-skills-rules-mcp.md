# 07 AGENTS、Skills、Rules 与 MCP

## 学习目标

- 能区分 `AGENTS.md`、Skills、Rules、Custom Prompts、MCP 和 Plugins 的用途。
- 能判断一个长期要求应该写在哪里。
- 能设计一个不会泄露隐私、不会过度泛化的 Codex 定制方案。

## 官方文档解剖

manual 的 customization 大章把 Agent Skills、GitHub review、AGENTS.md、custom prompts、customization、MCP、rules、Linear、Slack 放在一起，说明定制层既包括本地规则，也包括外部系统连接。[S07]

`AGENTS.md` 关注仓库内长期约束；Skills 关注可复用任务流程；MCP 关注给模型提供外部工具和上下文；Rules 和 prompts 更偏行为指导和复用提示。[S07]

这些概念容易混在一起，所以学习重点不是背定义，而是判断作用域：一次性、线程级、仓库级、个人级、组织级、工具级、外部系统级。[S07]

## 中文深度拆解

`AGENTS.md` 适合写仓库约定：如何测试、如何提交、哪些目录不能碰、怎样写文档、怎样处理公开信息。它不适合写所有项目都要遵守的个人偏好。[S07]

Skill 适合封装可复用流程，比如“生成 session history 报告”“创建插件”“读取 OpenAI docs”。它应该包含明确触发场景、参考文件和脚本，而不是变成泛泛说明。[S07]

MCP 适合让 Codex 访问外部系统或私有上下文，例如 GitHub、Google Drive、Notion 或自建工具。它不是普通网页搜索，也不是模型记忆；它的价值在于可授权、可调用、可验证。[S07]

Rules 和 custom prompts 更适合轻量行为约束。它们可以提升一致性，但不能代替测试、权限控制或真实数据连接。[S07]

## 适用场景

- 只影响当前任务：写在 prompt 或当前线程说明里。[S07]
- 影响某个仓库：写 `AGENTS.md`。[S07]
- 可复用工作流：做 Skill。[S07]
- 需要外部工具或私有数据：用 MCP 或连接器。[S07]
- 需要可安装能力包：考虑 Plugin。[S07]

## 常见误区

- 误区一：把所有规则都写进 `AGENTS.md`。这会让仓库规则变得臃肿，甚至和其他项目冲突。[S07]
- 误区二：把 Skill 当成普通笔记。Skill 应该能触发实际工作流。[S07]
- 误区三：用网页搜索替代已授权连接器。私有数据应走连接器或 MCP，而不是靠搜索和记忆。[S07]

## 本机 Lab

完成 [Lab 07](../labs/lab-07.md)，为不同规则选择正确承载面。

## 验收清单

- [ ] 能解释 `AGENTS.md` 和 Skill 的区别。
- [ ] 能说明 MCP 与普通文档搜索的区别。
- [ ] 能把一个混合需求拆成 prompt、AGENTS、Skill、MCP 几部分。

## 自测题

完成 [Quiz 07](../quizzes/quiz-07.md)。

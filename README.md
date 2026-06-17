# Codex 中文深度课程

这是一个面向中文学习者的 Codex 深度课程仓库。目标不是复刻官方文档，而是把官方 Codex manual 拆成可学习、可练习、可复盘的课程体系：每章包含官方文档解剖、中文解释、适用场景、常见误区、本机 Lab、验收清单和自测题。

## 官方来源

主要来源是 OpenAI 官方 Codex manual：<https://developers.openai.com/codex/codex-manual.md>。本仓库使用 2026-06-17 刷新的 manual 作为 v1 课程基线，并在 [`sources/codex-manual-source-map.md`](sources/codex-manual-source-map.md) 中记录章节来源、行段和引用边界。

## 学习路径

| 顺序 | 章节 | Lab | Quiz |
| --- | --- | --- | --- |
| 01 | [Codex 产品面与使用边界](docs/01-surfaces-and-modes.md) | [Lab 01](labs/lab-01.md) | [Quiz 01](quizzes/quiz-01.md) |
| 02 | [执行模型与工作流](docs/02-execution-model-and-workflows.md) | [Lab 02](labs/lab-02.md) | [Quiz 02](quizzes/quiz-02.md) |
| 03 | [Prompting 与速度策略](docs/03-prompting-and-speed.md) | [Lab 03](labs/lab-03.md) | [Quiz 03](quizzes/quiz-03.md) |
| 04 | [审批、沙箱与安全](docs/04-approvals-sandboxing-security.md) | [Lab 04](labs/lab-04.md) | [Quiz 04](quizzes/quiz-04.md) |
| 05 | [配置、认证与模型](docs/05-configuration-authentication-models.md) | [Lab 05](labs/lab-05.md) | [Quiz 05](quizzes/quiz-05.md) |
| 06 | [CLI、IDE、App 与 Cloud](docs/06-cli-ide-app-cloud.md) | [Lab 06](labs/lab-06.md) | [Quiz 06](quizzes/quiz-06.md) |
| 07 | [AGENTS、Skills、Rules 与 MCP](docs/07-customization-skills-rules-mcp.md) | [Lab 07](labs/lab-07.md) | [Quiz 07](quizzes/quiz-07.md) |
| 08 | [自动化、Review、Browser 与 Computer Use](docs/08-automations-review-browser-computer-use.md) | [Lab 08](labs/lab-08.md) | [Quiz 08](quizzes/quiz-08.md) |
| 09 | [非交互、SDK 与 GitHub Action](docs/09-programmatic-interfaces.md) | [Lab 09](labs/lab-09.md) | [Quiz 09](quizzes/quiz-09.md) |
| 10 | [企业治理、Hooks、Plugins 与 Windows](docs/10-platform-enterprise-caveats.md) | [Lab 10](labs/lab-10.md) | [Quiz 10](quizzes/quiz-10.md) |

## 怎么学

1. 先读每章的“学习目标”和“官方文档解剖”，建立官方结构感。
2. 再读“中文深度拆解”，把产品面、配置面、安全面和工程面串起来。
3. 做对应 Lab。Lab 都标明风险等级和是否修改文件，默认优先选择只读或低风险练习。
4. 用 quiz 检查自己是否能解释概念、判断适用场景、识别误区。
5. 用 [`checklists/course-completion.md`](checklists/course-completion.md) 做最后复盘。

## 引用和版权边界

本课程是原创中文讲解，使用 MIT License。官方文档只做短引、转述和链接，不大段复制。正文中的 `[S01]` 这类标记指向 source map，不代表本仓库复制了对应官方原文。

## 本地验证

```powershell
node tools\validate-course.mjs
```

验证内容包括章节完整性、Lab 结构、Quiz 答案、source ID、相对链接和长引用风险。

## 适合谁

- 想系统学习 Codex，而不是只看零散命令的人。
- 想把 Codex Desktop、CLI、IDE、Cloud、Skills、MCP、Hooks、自动化等概念统一起来的人。
- 想在 Windows 本机环境里安全练习 Codex 工作流的人。

## 不包含什么

- 不包含 OpenAI 账号、token、私有会话历史或本地隐私数据。
- 不承诺访问权限、价格、企业策略或功能可用性；这些内容以官方当前文档和账号实际状态为准。
- 不把官方文档全文搬运进仓库。

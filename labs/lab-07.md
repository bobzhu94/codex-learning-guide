# Lab 07：规则应该放在哪里

## 目标

把混合规则拆分到 prompt、`AGENTS.md`、Skill、MCP、Plugin、Automation 或 Hook。

## 风险等级

低风险。

## 是否修改文件

否。

## 操作步骤

1. 读取 [第 07 章](../docs/07-customization-skills-rules-mcp.md)。
2. 判断这些要求的归属：本次任务不要发布、这个仓库所有测试命令、每周检查申请进度、复用文档生成流程、访问 GitHub PR、命令前禁止删除目录、安装一组工具能力。
3. 每条写出推荐承载面和原因。
4. 写一个反例：把所有规则都写进 `AGENTS.md` 会发生什么问题。

## 验收标准

- 至少 7 条规则完成归类。
- 能解释 Skill 与 Plugin 的差异。
- 能解释 MCP 与网页搜索的差异。

## 回滚或清理

无。

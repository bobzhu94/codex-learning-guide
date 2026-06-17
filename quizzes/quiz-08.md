# Quiz 08：自动化、Review、Browser 与 Computer Use

## 题目

1. 一个好的自动化提示必须包含什么？
2. Code review 输出为什么应先列问题？
3. Browser Use 和 Chrome extension 的关键差别是什么？
4. Computer Use 为什么风险更高？
5. 自动化默认不应做哪些事情？

## 参考答案

1. 频率、目标、检查源、提醒条件、输出格式、禁止事项。
2. Review 的价值是发现 bug、回归、风险和测试缺口，而不是复述 diff。
3. Chrome extension 可依赖用户 Chrome 登录态，Browser Use 不一定。
4. 它可能操作真实桌面应用、账号窗口和系统设置。
5. 不应自动提交表单、购买、发布、删除或改变高风险状态，除非明确授权。

## ADDED Requirements

### Requirement: robots.txt 允许爬虫索引
站点根路径 SHALL 提供 `robots.txt` 文件，明确允许 Google 爬虫（Googlebot）索引全站内容。

#### Scenario: robots.txt 文件可访问
- **WHEN** 爬虫或用户访问 `/robots.txt`
- **THEN** 返回有效的 robots.txt 文件，HTTP 状态码为 200

#### Scenario: Googlebot 被允许索引全站
- **WHEN** Googlebot 读取 robots.txt
- **THEN** 规则允许 Googlebot 爬取所有路径（`Allow: /` 或无 Disallow 规则）

#### Scenario: 不存在 Disallow 全站的规则
- **GIVEN** robots.txt 文件存在
- **WHEN** 任意爬虫读取 robots.txt
- **THEN** 文件中不包含 `Disallow: /` 规则，不阻止全站索引

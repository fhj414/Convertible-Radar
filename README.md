# Convertible Radar / 开篷雷达

面向敞篷车兴趣用户的垂直汽车情报网站。项目包含车型库、二手行情、价格趋势、城市政策、避坑文章、AI 买车顾问、车源体检和简单后台。

## 技术栈

- Next.js App Router + TypeScript
- Tailwind CSS
- Prisma ORM + SQLite
- OpenRouter AI API
- Recharts 价格趋势图
- Next.js API Route 模拟行情定时更新

## 环境要求

- Node.js `18.17+`
- npm

当前项目固定使用 Next.js `14.2.35`。如果本机 Node 低于 18.17，请先升级 Node。

## 快速启动

```bash
npm install
cp .env.example .env
npx prisma db push
npm run seed
npm run dev
```

默认启动地址：

```text
http://localhost:3000
```

如果 3000 被占用，Next.js 会自动使用 3001 等后续端口。

如果首次执行 `npx prisma db push` 时遇到 SQLite 文件创建相关异常，可以先执行：

```bash
touch prisma/dev.db
npx prisma db push
```

## 环境变量

复制 `.env.example` 为 `.env`：

```env
DATABASE_URL="file:./dev.db"
OPENROUTER_API_KEY="your_openrouter_api_key"
OPENROUTER_MODEL="openai/gpt-4o-mini"
ADMIN_PASSWORD="admin123"
```

说明：

- `DATABASE_URL`：默认 SQLite，本地数据库会生成在 `prisma/dev.db`。
- `OPENROUTER_API_KEY`：AI 买车顾问和车源体检需要。
- `OPENROUTER_MODEL`：默认 `openai/gpt-4o-mini`，可替换为 OpenRouter 支持的模型。
- `ADMIN_PASSWORD`：访问 `/admin` 的简单后台密码。

## 常用命令

```bash
npm run dev        # 启动开发服务
npm run build      # 生产构建
npm run start      # 启动生产服务
npm run lint       # 代码检查
npm run seed       # 写入种子数据
npx prisma db push # 同步数据库结构
```

## Vercel 部署准备

部署到 Vercel 前需要准备：

- GitHub 仓库：把项目推送到 GitHub 后，在 Vercel 选择 Import Git Repository。
- Node.js：项目要求 `18.17+`，Vercel 默认 Node 版本通常可满足；如需固定版本，可在 Vercel Project Settings 中设置。
- 环境变量：在 Vercel Project Settings -> Environment Variables 中配置 `DATABASE_URL`、`OPENROUTER_API_KEY`、`OPENROUTER_MODEL`、`ADMIN_PASSWORD`。
- 生产数据库：当前项目默认使用 SQLite，适合本地开发。Vercel Serverless 环境不适合直接使用本地 `prisma/dev.db`，生产建议换成 Vercel Postgres、Neon、Supabase 或其他托管 PostgreSQL，并把 `prisma/schema.prisma` 的 datasource provider 改为 `postgresql`。
- 数据初始化：生产数据库建好后，需要执行 Prisma 建表和 seed。常见做法是先本地连接生产库执行 `npx prisma db push && npm run seed`，或改成 migration 流程后在部署时执行 `npx prisma migrate deploy`。
- AI 功能：如果不配置 `OPENROUTER_API_KEY`，车型库、行情等页面可用，但 AI 买车顾问和车源体检接口会不可用。

Vercel 默认配置通常即可：

```text
Install Command: npm install
Build Command: npm run build
Output Directory: .next
```

## 页面

- `/` 首页
- `/cars` 车型库
- `/cars/[slug]` 车型详情
- `/listings` 二手行情
- `/market` 价格趋势
- `/ai-advisor` AI 买车顾问
- `/check` 车源体检
- `/policies` 城市政策
- `/articles` 避坑文章
- `/articles/[slug]` 文章详情
- `/contact` 联系我 / 微信二维码
- `/admin` 简单后台

## OpenRouter 接入

OpenRouter 封装在 `lib/openrouter.ts`：

- 从 `OPENROUTER_API_KEY` 读取密钥
- 从 `OPENROUTER_MODEL` 读取模型，默认 `openai/gpt-4o-mini`
- 暴露 `askOpenRouter(messages)` 通用函数
- API 层负责错误处理和 AI 报告落库

AI Prompt 位于 `lib/ai-prompts.ts`，输出尽量要求 JSON，前端会按结构化字段展示。

## 后台管理

访问 `/admin`，输入 `.env` 中的 `ADMIN_PASSWORD`。

当前后台支持：

- 新增 / 删除车型
- 新增 / 删除二手车源
- 新增 / 删除城市政策
- 新增 / 删除文章

车型支持 `imageUrl` 图片地址，默认使用 `public/hero-convertible.png`。如果要替换为真实车型图片，把图片放到 `public/` 下，然后在后台填写类似 `/cars/bmw-z4.jpg` 的路径。

第一版没有复杂登录系统，使用 HttpOnly Cookie 保存简单登录状态。生产环境应替换为正式认证和权限系统。

## 模拟行情更新

项目使用 Next.js API Route 模拟定时行情更新：

```text
GET  /api/market/update
POST /api/market/update
```

调用后会为每个车型生成或更新当天的 `PriceSnapshot`。真实业务中可以把它替换为 cron job、队列任务或第三方数据源采集。

## 种子数据

`prisma/seed.ts` 会写入：

- 8 个敞篷车型
- 96 条二手车源
- 240 条近 30 天价格趋势快照
- 城市政策
- 避坑文章

当前车源是本地模拟数据，不是实时真实车源；字段参考常见二手车平台展示信息，用来验证筛选、风险标签和 AI 分析流程。

预置车型包括：

- Porsche 718 Boxster
- BMW Z4
- MINI Cooper Cabrio
- Mazda MX-5
- Audi TT Roadster
- Mercedes-Benz SLK / SLC
- Porsche 911 Cabriolet
- BMW 2 Series Convertible

## 项目结构

```text
app/                  Next.js App Router 页面和 API Route
components/           页面组件、图表、AI 表单
lib/                  Prisma、OpenRouter、Prompt、格式化工具
prisma/schema.prisma  数据模型
prisma/seed.ts        种子数据
public/               首页汽车视觉资产
```

## 联系我二维码

联系页会优先读取：

```text
public/wechat-qr.jpg
```

如果文件不存在，会显示 `public/wechat-qr-placeholder.svg` 占位图。把真实微信二维码图片保存成 `public/wechat-qr.jpg` 后，`/contact` 会自动显示真实二维码。

## 数据扩展建议

- 为 `CarModel` 和 `CarListing` 建立真实关联关系
- 增加车源采集任务和去重逻辑
- 保存历史检测报告并支持用户收藏
- 增加城市政策来源链接和版本记录
- 后台替换为正式认证、编辑表单和审计日志

import Image from "next/image";
import Link from "next/link";
import { CarCard } from "@/components/car-card";
import { SectionHeading } from "@/components/section-heading";
import { StatCard } from "@/components/stat-card";
import { formatDate, formatWan } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [popularCars, listingStats, latestListing, highRiskCount, articles] = await Promise.all([
    prisma.carModel.findMany({
      orderBy: [{ recommendScore: "desc" }, { usedPriceMin: "asc" }],
      take: 4
    }),
    prisma.carListing.aggregate({
      _avg: { price: true },
      _min: { price: true },
      _max: { price: true },
      _count: true
    }),
    prisma.carListing.findFirst({ orderBy: { fetchedAt: "desc" } }),
    prisma.carListing.count({ where: { riskScore: { gte: 60 } } }),
    prisma.article.findMany({ orderBy: { createdAt: "desc" }, take: 3 })
  ]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <Image
          alt="黑色敞篷跑车停在城市夜景前"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          fill
          priority
          src="/hero-convertible.png"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/82 to-ink/22" />
        <div className="container-shell relative grid min-h-[620px] items-center py-16">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Convertible Intelligence Platform
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
              开篷雷达，帮你判断一台敞篷车值不值得买
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-300 md:text-lg">
              聚合车型知识、二手车行情、价格趋势、迁入政策和 AI 车源分析，把敞篷车的浪漫和风险放在同一张雷达图上。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="btn-primary text-center" href="/ai-advisor">
                AI 买车顾问
              </Link>
              <Link className="btn-secondary text-center" href="/listings">
                查看二手行情
              </Link>
              <Link className="btn-secondary text-center" href="/contact">
                联系我
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-14">
        <SectionHeading
          action="进入车型库"
          description="按推荐指数、二手预算和品牌筛选，快速找到适合自己的敞篷车。"
          eyebrow="Hot Models"
          href="/cars"
          title="热门车型"
        />
        {popularCars.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {popularCars.map((car) => (
              <CarCard car={car} key={car.id} />
            ))}
          </div>
        ) : (
          <EmptyState text="暂无车型数据，请先运行 seed。" />
        )}
      </section>

      <section className="container-shell pb-14">
        <SectionHeading
          action="查看价格趋势"
          description="本地演示数据会模拟每日行情快照，后续可以替换为真实采集任务。"
          eyebrow="Today"
          href="/market"
          title="今日行情摘要"
        />
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard label="车源数量" note="本地样本库" value={`${listingStats._count} 台`} />
          <StatCard label="平均报价" tone="gold" value={formatWan(listingStats._avg.price || 0)} />
          <StatCard
            label="报价区间"
            value={`${formatWan(listingStats._min.price || 0)} - ${formatWan(listingStats._max.price || 0)}`}
          />
          <StatCard
            label="高风险车源"
            note={latestListing ? `最新更新 ${formatDate(latestListing.fetchedAt)}` : "暂无更新"}
            tone="danger"
            value={`${highRiskCount} 台`}
          />
        </div>
      </section>

      <section className="container-shell pb-14">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          <div className="surface rounded-lg p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">AI Advisor</p>
            <h2 className="mt-3 text-2xl font-semibold">把车源丢给 AI，先筛一遍风险</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-400">
              输入预算、城市、车况和报价，AI 会按预算、价格、年份、里程、车主数、敞篷机构、发动机、变速箱和事故记录输出结构化判断。
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link className="btn-primary text-center" href="/ai-advisor">
                分析一台车
              </Link>
              <Link className="btn-secondary text-center" href="/check">
                粘贴车源体检
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["合理价格区间", "判断报价是否偏高或异常低价"],
              ["主要风险", "识别敞篷机构、事故、排放和改装风险"],
              ["砍价理由", "把检测点转成可执行谈价依据"],
              ["两年亏损", "粗估持有 2 年后的折损和养护压力"]
            ].map(([title, text]) => (
              <div className="surface rounded-lg p-5" key={title}>
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell pb-16">
        <SectionHeading
          action="查看全部文章"
          description="围绕软顶漏水、硬顶机构、低价车、预算和检测流程沉淀买车知识。"
          eyebrow="Pitfall Notes"
          href="/articles"
          title="最新避坑文章"
        />
        {articles.length ? (
          <div className="grid gap-4 md:grid-cols-3">
            {articles.map((article) => (
              <Link className="surface rounded-lg p-5 transition hover:border-gold/50" href={`/articles/${article.slug}`} key={article.id}>
                <span className="badge">{article.category}</span>
                <h3 className="mt-4 text-lg font-semibold text-white">{article.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-500">{article.summary}</p>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState text="暂无文章数据，请先运行 seed。" />
        )}
      </section>
    </>
  );
}

function EmptyState({ text }: { text: string }) {
  return <div className="surface rounded-lg p-8 text-sm text-zinc-500">{text}</div>;
}

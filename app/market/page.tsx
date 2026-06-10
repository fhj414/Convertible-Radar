import Link from "next/link";
import { PriceChart, type PricePoint } from "@/components/price-chart";
import { SectionHeading } from "@/components/section-heading";
import { StatCard } from "@/components/stat-card";
import { formatDate, formatWan } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type SearchParams = {
  model?: string;
};

export default async function MarketPage({ searchParams }: { searchParams: SearchParams }) {
  const cars = await prisma.carModel.findMany({
    orderBy: [{ recommendScore: "desc" }, { brand: "asc" }],
    select: { brand: true, series: true, modelName: true }
  });
  const selected =
    cars.find((car) => `${car.brand}|${car.series}` === searchParams.model) || cars[0];

  const snapshots = selected
    ? await prisma.priceSnapshot.findMany({
        where: { brand: selected.brand, series: selected.series, year: 0 },
        orderBy: { date: "asc" },
        take: 30
      })
    : [];

  const chartData: PricePoint[] = snapshots.map((snapshot) => ({
    date: formatDate(snapshot.date).slice(5),
    avgPrice: snapshot.avgPrice,
    minPrice: snapshot.minPrice,
    maxPrice: snapshot.maxPrice,
    listingCount: snapshot.listingCount
  }));

  const latest = snapshots.at(-1);

  return (
    <section className="container-shell py-12">
      <SectionHeading
        description="展示某一车型近 30 天平均价格、最低价、最高价和车源数量。"
        eyebrow="Market"
        title="价格趋势"
      />

      <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_auto]">
        <form className="surface grid gap-4 rounded-lg p-4 md:grid-cols-[1fr_auto]" method="get">
          <label className="text-sm">
            <span className="mb-2 block text-zinc-400">选择车型</span>
            <select className="field" name="model" defaultValue={selected ? `${selected.brand}|${selected.series}` : ""}>
              {cars.map((car) => (
                <option key={`${car.brand}-${car.series}`} value={`${car.brand}|${car.series}`}>
                  {car.brand} {car.modelName}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-end">
            <button className="btn-primary w-full">查看</button>
          </div>
        </form>
        <div className="surface rounded-lg p-4 text-sm text-zinc-400">
          <p className="font-semibold text-white">模拟更新</p>
          <p className="mt-2">调用 API 可生成今日行情快照。</p>
          <Link className="mt-3 inline-flex text-gold hover:text-yellow-300" href="/api/market/update" target="_blank">
            /api/market/update
          </Link>
        </div>
      </div>

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <StatCard label="最低价" value={latest ? formatWan(latest.minPrice) : "--"} />
        <StatCard label="最高价" value={latest ? formatWan(latest.maxPrice) : "--"} />
        <StatCard label="平均价" tone="gold" value={latest ? formatWan(latest.avgPrice) : "--"} />
        <StatCard label="车源数量" value={latest ? `${latest.listingCount} 台` : "--"} />
      </div>

      {chartData.length ? (
        <PriceChart data={chartData} />
      ) : (
        <div className="surface rounded-lg p-8 text-sm text-zinc-500">暂无趋势数据，请先运行 seed。</div>
      )}
    </section>
  );
}

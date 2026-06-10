import { notFound } from "next/navigation";
import Image from "next/image";
import { StatCard } from "@/components/stat-card";
import { getCarImageUrl } from "@/lib/car-images";
import { formatWan, parseJsonList } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function CarDetailPage({ params }: { params: { slug: string } }) {
  const car = await prisma.carModel.findUnique({
    where: { slug: params.slug }
  });

  if (!car) {
    notFound();
  }

  const imageUrl = getCarImageUrl(car);

  return (
    <section className="container-shell py-12">
      <div className="mb-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-white/10">
            <Image
              alt={`${car.brand} ${car.modelName}`}
              className="object-cover"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              src={imageUrl}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.18em] text-gold">{car.brand}</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">{car.modelName}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-400">{car.intro}</p>
        </div>
        <div className="surface rounded-lg p-5">
          <div className="rounded-lg border border-gold/45 bg-gold/10 px-5 py-4 text-center">
            <p className="text-xs text-zinc-500">推荐指数</p>
            <p className="text-4xl font-bold text-gold">{car.recommendScore}</p>
          </div>
          <div className="mt-4 grid gap-3 text-sm text-zinc-400">
            <p>顶篷：{car.roofType}</p>
            <p>二手价：{formatWan(car.usedPriceMin)} - {formatWan(car.usedPriceMax)}</p>
            <p>年成本：{car.maintenanceCost.toFixed(1)} 万左右</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="新车价格" value={`${formatWan(car.priceMin)} - ${formatWan(car.priceMax)}`} />
        <StatCard label="二手价格" tone="gold" value={`${formatWan(car.usedPriceMin)} - ${formatWan(car.usedPriceMax)}`} />
        <StatCard label="年养车成本" value={`${car.maintenanceCost.toFixed(1)} 万`} />
        <StatCard label="座位 / 动力" value={`${car.seats} 座 · ${car.power}`} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <InfoPanel
          items={[
            ["品牌", car.brand],
            ["车系", car.series],
            ["车型名称", car.modelName],
            ["车身类型", car.bodyType],
            ["顶篷类型", car.roofType],
            ["发动机", car.engine]
          ]}
          title="基础信息"
        />
        <ListPanel items={parseJsonList(car.pros)} title="优点" />
        <ListPanel danger items={parseJsonList(car.cons)} title="缺点" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <ListPanel items={parseJsonList(car.commonIssues)} title="常见问题 / 必查项目" />
        <InfoPanel
          items={[
            ["推荐年份", `${Math.max(2017, new Date().getFullYear() - 7)} 年后，优先维保记录完整车源`],
            ["适合人群", parseJsonList(car.suitableFor).join(" / ")],
            ["不适合人群", parseJsonList(car.notSuitableFor).join(" / ")]
          ]}
          title="人群匹配"
        />
      </div>
    </section>
  );
}

function InfoPanel({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <section className="surface rounded-lg p-5">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <div className="mt-4 space-y-3">
        {items.map(([label, value]) => (
          <div className="border-b border-white/10 pb-3 last:border-0 last:pb-0" key={label}>
            <p className="text-xs text-zinc-500">{label}</p>
            <p className="mt-1 text-sm leading-6 text-zinc-200">{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ListPanel({ title, items, danger = false }: { title: string; items: string[]; danger?: boolean }) {
  return (
    <section className="surface rounded-lg p-5">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <div className="mt-4 grid gap-2">
        {items.map((item) => (
          <p
            className={`rounded-lg border px-3 py-2 text-sm leading-6 ${
              danger ? "border-danger/35 bg-danger/10 text-red-100" : "border-white/10 bg-white/5 text-zinc-200"
            }`}
            key={item}
          >
            {item}
          </p>
        ))}
      </div>
    </section>
  );
}

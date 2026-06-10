import { Prisma } from "@prisma/client";
import Link from "next/link";
import { ListingCard } from "@/components/listing-card";
import { SectionHeading } from "@/components/section-heading";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type SearchParams = {
  brand?: string;
  city?: string;
  minPrice?: string;
  maxPrice?: string;
  year?: string;
};

export default async function ListingsPage({ searchParams }: { searchParams: SearchParams }) {
  const where: Prisma.CarListingWhereInput = {
    ...(searchParams.brand ? { brand: searchParams.brand } : {}),
    ...(searchParams.city ? { city: searchParams.city } : {}),
    ...(searchParams.year ? { year: Number(searchParams.year) } : {}),
    ...(searchParams.minPrice || searchParams.maxPrice
      ? {
          price: {
            ...(searchParams.minPrice ? { gte: Number(searchParams.minPrice) } : {}),
            ...(searchParams.maxPrice ? { lte: Number(searchParams.maxPrice) } : {})
          }
        }
      : {})
  };

  const [brands, cities, years, listings, cars, totalCount, filteredCount] = await Promise.all([
    prisma.carListing.findMany({ distinct: ["brand"], orderBy: { brand: "asc" }, select: { brand: true } }),
    prisma.carListing.findMany({ distinct: ["city"], orderBy: { city: "asc" }, select: { city: true } }),
    prisma.carListing.findMany({ distinct: ["year"], orderBy: { year: "desc" }, select: { year: true } }),
    prisma.carListing.findMany({ where, orderBy: [{ riskScore: "desc" }, { fetchedAt: "desc" }], take: 160 }),
    prisma.carModel.findMany({ select: { brand: true, series: true, usedPriceMin: true, usedPriceMax: true } }),
    prisma.carListing.count(),
    prisma.carListing.count({ where })
  ]);

  const carMap = new Map(cars.map((car) => [`${car.brand}-${car.series}`, car]));
  const enrichedListings = listings.map((listing) => ({
    ...listing,
    marketCar: carMap.get(`${listing.brand}-${listing.series}`) || null
  }));

  return (
    <section className="container-shell py-12">
      <SectionHeading
        description="按品牌、城市、年份和价格过滤车源，优先关注疑似低价和高风险标签。"
        eyebrow="Listings"
        title="二手行情"
      />
      <div className="surface mb-6 grid gap-4 rounded-lg p-5 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="text-lg font-semibold text-white">数据来源说明</h2>
          <p className="mt-2 text-sm leading-7 text-zinc-400">
            当前车源来自 `prisma/seed.ts` 本地模拟数据，字段结构参考常见二手车平台公开展示字段，并不是实时真实车源。
            这版用于验证筛选、风险标签、行情和 AI 分析流程，后续可以接入真实平台采集、商家 API 或手动后台录入。
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <p className="text-xs text-zinc-500">样本总量</p>
            <p className="mt-2 text-2xl font-semibold text-gold">{totalCount} 台</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <p className="text-xs text-zinc-500">当前筛选</p>
            <p className="mt-2 text-2xl font-semibold text-white">{filteredCount} 台</p>
          </div>
        </div>
      </div>
      <form className="surface mb-6 grid gap-4 rounded-lg p-4 md:grid-cols-6" method="get">
        <SelectFilter label="品牌" name="brand" options={brands.map((item) => item.brand)} value={searchParams.brand} />
        <SelectFilter label="城市" name="city" options={cities.map((item) => item.city)} value={searchParams.city} />
        <SelectFilter label="年份" name="year" options={years.map((item) => String(item.year))} value={searchParams.year} />
        <InputFilter label="最低价" name="minPrice" placeholder="万元" value={searchParams.minPrice} />
        <InputFilter label="最高价" name="maxPrice" placeholder="万元" value={searchParams.maxPrice} />
        <div className="flex items-end">
          <button className="btn-primary w-full">筛选</button>
        </div>
      </form>

      <div className="mb-6 flex flex-col gap-3 rounded-lg border border-gold/30 bg-gold/10 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-semibold text-white">没找到想看的车源？</h2>
          <p className="mt-1 text-sm text-zinc-400">把车型、预算、城市或车源链接发给我，可以补充样本或做人工初筛。</p>
        </div>
        <Link className="btn-primary w-fit" href="/contact">
          联系我
        </Link>
      </div>

      <div className="grid gap-4">
        {enrichedListings.length ? (
          enrichedListings.map((listing) => <ListingCard key={listing.id} listing={listing} />)
        ) : (
          <div className="surface rounded-lg p-8 text-sm text-zinc-500">没有匹配车源。</div>
        )}
      </div>
    </section>
  );
}

function SelectFilter({ label, name, options, value }: { label: string; name: string; options: string[]; value?: string }) {
  return (
    <label className="text-sm">
      <span className="mb-2 block text-zinc-400">{label}</span>
      <select className="field" name={name} defaultValue={value || ""}>
        <option value="">全部</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function InputFilter({ label, name, placeholder, value }: { label: string; name: string; placeholder: string; value?: string }) {
  return (
    <label className="text-sm">
      <span className="mb-2 block text-zinc-400">{label}</span>
      <input className="field" defaultValue={value || ""} name={name} placeholder={placeholder} />
    </label>
  );
}

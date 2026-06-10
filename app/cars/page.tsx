import { CarCard } from "@/components/car-card";
import { SectionHeading } from "@/components/section-heading";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type SearchParams = {
  brand?: string;
  budget?: string;
  sort?: string;
};

const budgetMap: Record<string, { label: string; min: number; max: number }> = {
  "under-20": { label: "20 万以内", min: 0, max: 20 },
  "20-40": { label: "20-40 万", min: 20, max: 40 },
  "40-80": { label: "40-80 万", min: 40, max: 80 },
  "80-plus": { label: "80 万以上", min: 80, max: 999 }
};

export default async function CarsPage({ searchParams }: { searchParams: SearchParams }) {
  const selectedBudget = searchParams.budget ? budgetMap[searchParams.budget] : null;
  const [brands, cars] = await Promise.all([
    prisma.carModel.findMany({
      distinct: ["brand"],
      orderBy: { brand: "asc" },
      select: { brand: true }
    }),
    prisma.carModel.findMany({
      where: {
        ...(searchParams.brand ? { brand: searchParams.brand } : {}),
        ...(selectedBudget
          ? {
              usedPriceMin: { lte: selectedBudget.max },
              usedPriceMax: { gte: selectedBudget.min }
            }
          : {})
      },
      orderBy:
        searchParams.sort === "price"
          ? [{ usedPriceMin: "asc" }, { recommendScore: "desc" }]
          : [{ recommendScore: "desc" }, { usedPriceMin: "asc" }]
    })
  ]);

  return (
    <section className="container-shell py-12">
      <SectionHeading
        description="筛选品牌、预算和推荐指数，先从车型层面判断是否适合自己。"
        eyebrow="Garage"
        title="敞篷车型库"
      />
      <form className="surface mb-6 grid gap-4 rounded-lg p-4 md:grid-cols-4" method="get">
        <label className="text-sm">
          <span className="mb-2 block text-zinc-400">品牌</span>
          <select className="field" name="brand" defaultValue={searchParams.brand || ""}>
            <option value="">全部品牌</option>
            {brands.map(({ brand }) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-2 block text-zinc-400">预算</span>
          <select className="field" name="budget" defaultValue={searchParams.budget || ""}>
            <option value="">全部预算</option>
            {Object.entries(budgetMap).map(([value, option]) => (
              <option key={value} value={value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-2 block text-zinc-400">排序</span>
          <select className="field" name="sort" defaultValue={searchParams.sort || "score"}>
            <option value="score">推荐指数优先</option>
            <option value="price">二手价从低到高</option>
          </select>
        </label>
        <div className="flex items-end">
          <button className="btn-primary w-full">筛选</button>
        </div>
      </form>

      {cars.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cars.map((car) => (
            <CarCard car={car} key={car.id} />
          ))}
        </div>
      ) : (
        <div className="surface rounded-lg p-8 text-sm text-zinc-500">没有匹配车型，调整筛选条件试试。</div>
      )}
    </section>
  );
}

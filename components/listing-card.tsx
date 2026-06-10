import type { CarListing, CarModel } from "@prisma/client";
import { formatDate, formatKmWan, formatWan, getRiskTags } from "@/lib/format";

type ListingWithCar = CarListing & {
  marketCar?: Pick<CarModel, "usedPriceMin" | "usedPriceMax"> | null;
};

export function ListingCard({ listing }: { listing: ListingWithCar }) {
  const tags = getRiskTags(
    listing.riskScore,
    listing.price,
    listing.marketCar?.usedPriceMin,
    listing.marketCar?.usedPriceMax
  );

  return (
    <article className="surface rounded-lg p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap gap-2">
            <span className="badge">{listing.brand}</span>
            <span className="badge">{listing.city}</span>
            <span className="badge">{listing.emissionStandard}</span>
            {tags.map((tag) => (
              <span
                key={tag}
                className={`badge ${tag.includes("风险") ? "border-danger/50 bg-danger/10 text-red-200" : "border-gold/50 bg-gold/10 text-gold"}`}
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="mt-4 text-lg font-semibold text-white">{listing.title}</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-400">{listing.aiSummary}</p>
        </div>
        <div className="md:text-right">
          <p className="text-2xl font-bold text-gold">{formatWan(listing.price)}</p>
          <p className="mt-1 text-sm text-zinc-500">风险分 {listing.riskScore}/100</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-sm md:grid-cols-6">
        <Info label="年份" value={`${listing.year}`} />
        <Info label="里程" value={formatKmWan(listing.mileage)} />
        <Info label="车主" value={`${listing.ownerCount} 任`} />
        <Info label="来源" value={listing.source} />
        <Info label="更新" value={formatDate(listing.fetchedAt)} />
        <Info label="车系" value={listing.series} />
      </div>
    </article>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-zinc-500">{label}</p>
      <p className="mt-1 text-zinc-200">{value}</p>
    </div>
  );
}

import type { CarModel } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { getCarImageUrl } from "@/lib/car-images";
import { formatWan, parseJsonList } from "@/lib/format";

export function CarCard({ car }: { car: CarModel }) {
  const pros = parseJsonList(car.pros).slice(0, 3);
  const imageUrl = getCarImageUrl(car);

  return (
    <Link
      href={`/cars/${car.slug}`}
      className="surface block overflow-hidden rounded-lg transition hover:-translate-y-0.5 hover:border-gold/50"
    >
      <div className="relative aspect-[16/9] border-b border-white/10">
        <Image
          alt={`${car.brand} ${car.modelName}`}
          className="object-cover"
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
          src={imageUrl}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
      </div>
      <div className="flex items-start justify-between gap-4 p-5 pb-0">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">{car.brand}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{car.modelName}</h3>
          <p className="mt-1 text-sm text-zinc-500">{car.bodyType}</p>
        </div>
        <div className="rounded-lg border border-gold/35 bg-gold/10 px-3 py-2 text-center">
          <p className="text-xs text-zinc-500">推荐</p>
          <p className="text-lg font-bold text-gold">{car.recommendScore}</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 px-5 text-sm">
        <div>
          <p className="text-zinc-500">顶篷</p>
          <p className="mt-1 text-zinc-200">{car.roofType}</p>
        </div>
        <div>
          <p className="text-zinc-500">二手价</p>
          <p className="mt-1 text-zinc-200">
            {formatWan(car.usedPriceMin)} - {formatWan(car.usedPriceMax)}
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2 p-5 pt-0">
        {pros.map((item) => (
          <span className="badge" key={item}>
            {item}
          </span>
        ))}
      </div>
    </Link>
  );
}

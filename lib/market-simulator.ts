import { prisma } from "@/lib/prisma";

function todayAtMidnight() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

export async function simulateMarketUpdate() {
  const today = todayAtMidnight();
  const cars = await prisma.carModel.findMany({
    select: {
      brand: true,
      series: true,
      usedPriceMin: true,
      usedPriceMax: true
    }
  });

  let updated = 0;

  for (const car of cars) {
    const latest = await prisma.priceSnapshot.findFirst({
      where: {
        brand: car.brand,
        series: car.series,
        year: 0
      },
      orderBy: {
        date: "desc"
      }
    });

    const anchor = latest?.avgPrice ?? (car.usedPriceMin + car.usedPriceMax) / 2;
    const drift = (Math.random() - 0.48) * 1.8;
    const avgPrice = Number(Math.max(car.usedPriceMin, anchor + drift).toFixed(1));
    const spread = Math.max(2.5, (car.usedPriceMax - car.usedPriceMin) * 0.08);

    await prisma.priceSnapshot.upsert({
      where: {
        brand_series_year_date: {
          brand: car.brand,
          series: car.series,
          year: 0,
          date: today
        }
      },
      create: {
        brand: car.brand,
        series: car.series,
        year: 0,
        avgPrice,
        minPrice: Number(Math.max(car.usedPriceMin, avgPrice - spread).toFixed(1)),
        maxPrice: Number(Math.min(car.usedPriceMax, avgPrice + spread).toFixed(1)),
        listingCount: 8 + Math.floor(Math.random() * 18),
        date: today
      },
      update: {
        avgPrice,
        minPrice: Number(Math.max(car.usedPriceMin, avgPrice - spread).toFixed(1)),
        maxPrice: Number(Math.min(car.usedPriceMax, avgPrice + spread).toFixed(1)),
        listingCount: 8 + Math.floor(Math.random() * 18)
      }
    });

    updated += 1;
  }

  return {
    updated,
    date: today.toISOString()
  };
}

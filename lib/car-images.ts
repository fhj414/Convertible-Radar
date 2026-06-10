export const DEFAULT_CAR_IMAGE_URL = "/hero-convertible.png";

export const CAR_IMAGE_BY_SLUG: Record<string, string> = {
  "porsche-718-boxster": "/cars/porsche-718-boxster.svg",
  "bmw-z4": "/cars/bmw-z4.svg",
  "mini-cooper-cabrio": "/cars/mini-cooper-cabrio.svg",
  "mazda-mx-5": "/cars/mazda-mx-5.svg",
  "audi-tt-roadster": "/cars/audi-tt-roadster.svg",
  "mercedes-benz-slk-slc": "/cars/mercedes-benz-slk-slc.svg",
  "porsche-911-cabriolet": "/cars/porsche-911-cabriolet.svg",
  "bmw-2-series-convertible": "/cars/bmw-2-series-convertible.svg"
};

export function imageUrlForSlug(slug: string) {
  return CAR_IMAGE_BY_SLUG[slug] ?? DEFAULT_CAR_IMAGE_URL;
}

export function getCarImageUrl(car: { slug: string; imageUrl?: string | null }) {
  const imageUrl = car.imageUrl?.trim();

  if (!imageUrl || imageUrl === DEFAULT_CAR_IMAGE_URL) {
    return imageUrlForSlug(car.slug);
  }

  return imageUrl;
}

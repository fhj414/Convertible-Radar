export const DEFAULT_CAR_IMAGE_URL = "/hero-convertible.png";

export const CAR_IMAGE_BY_SLUG: Record<string, string> = {
  "porsche-718-boxster": "/cars/porsche-718-boxster.jpg",
  "bmw-z4": "/cars/bmw-z4.jpg",
  "mini-cooper-cabrio": "/cars/mini-cooper-cabrio.jpg",
  "mazda-mx-5": "/cars/mazda-mx-5.jpg",
  "audi-tt-roadster": "/cars/audi-tt-roadster.jpg",
  "mercedes-benz-slk-slc": "/cars/mercedes-benz-slk-slc.jpg",
  "porsche-911-cabriolet": "/cars/porsche-911-cabriolet.jpg",
  "bmw-2-series-convertible": "/cars/bmw-2-series-convertible.jpg"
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

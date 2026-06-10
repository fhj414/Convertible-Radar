export function formatWan(value: number) {
  return `${Number(value).toFixed(value >= 100 ? 0 : 1)} 万`;
}

export function formatKmWan(value: number) {
  return `${Number(value).toFixed(1)} 万公里`;
}

export function formatDate(value: Date | string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date(value));
}

export function parseJsonList(value: string | null | undefined) {
  if (!value) {
    return [];
  }

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return value
      .split(/[,\n，]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
}

export function toJsonList(value: FormDataEntryValue | null, fallback: string[] = []) {
  if (!value) {
    return JSON.stringify(fallback);
  }

  return JSON.stringify(
    String(value)
      .split(/[,\n，]/)
      .map((item) => item.trim())
      .filter(Boolean)
  );
}

export function numberFromForm(value: FormDataEntryValue | null, fallback = 0) {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : fallback;
}

export function stringFromForm(value: FormDataEntryValue | null, fallback = "") {
  const text = value ? String(value).trim() : "";
  return text || fallback;
}

export function getRiskTags(riskScore: number, price?: number, lowAnchor?: number, highAnchor?: number) {
  const tags: string[] = [];

  if (riskScore >= 60) {
    tags.push("疑似高风险");
  }

  if (typeof price === "number" && typeof lowAnchor === "number" && price < lowAnchor * 0.9) {
    tags.push("疑似低价");
  }

  if (typeof price === "number" && typeof highAnchor === "number" && price > highAnchor * 1.08) {
    tags.push("疑似高价");
  }

  return tags;
}

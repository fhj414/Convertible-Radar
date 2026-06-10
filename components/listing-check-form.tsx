"use client";

import { FormEvent, useState } from "react";

type Report = Record<string, unknown>;

const resultFields = [
  ["model", "车型"],
  ["year", "年份"],
  ["mileage", "里程"],
  ["price", "价格"],
  ["worthViewing", "是否值得看车"],
  ["summary", "判断摘要"],
  ["riskTags", "风险标签"],
  ["inspectionChecklist", "看车检查清单"],
  ["questionsForSeller", "追问卖家"]
] as const;

export function ListingCheckForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState<Report | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setReport(null);

    const formData = new FormData(event.currentTarget);
    const description = String(formData.get("description") || "");

    try {
      const response = await fetch("/api/ai/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description })
      });
      const data = (await response.json()) as { report?: Report; error?: string };

      if (!response.ok) {
        throw new Error(data.error || "车源体检失败");
      }

      setReport(data.report || null);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "车源体检失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <form className="surface rounded-lg p-5" onSubmit={onSubmit}>
        <label className="block text-sm">
          <span className="mb-2 block text-zinc-400">车源描述</span>
          <textarea
            className="field min-h-[320px] resize-y"
            name="description"
            placeholder="粘贴车源标题、价格、年份、里程、车况、卖家描述、事故和维保信息"
            required
          />
        </label>
        <button className="btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-60" disabled={loading}>
          {loading ? "体检中..." : "开始车源体检"}
        </button>
        {error ? <p className="mt-4 rounded-lg border border-danger/50 bg-danger/10 p-3 text-sm text-red-200">{error}</p> : null}
      </form>

      <section className="surface rounded-lg p-5">
        <p className="text-xs uppercase tracking-[0.16em] text-gold">Listing Check</p>
        <h2 className="mt-2 text-xl font-semibold">体检结果</h2>
        {report ? (
          <div className="mt-5 space-y-4">
            {resultFields.map(([key, label]) =>
              key in report ? <ReportBlock key={key} label={label} value={report[key]} /> : null
            )}
          </div>
        ) : (
          <div className="mt-5 rounded-lg border border-dashed border-white/15 p-8 text-sm leading-6 text-zinc-500">
            AI 会提取车型、年份、里程和价格，并输出风险标签、看车价值和检查清单。
          </div>
        )}
      </section>
    </div>
  );
}

function ReportBlock({ label, value }: { label: string; value: unknown }) {
  return (
    <div className="border-b border-white/10 pb-4">
      <p className="mb-2 text-xs text-zinc-500">{label}</p>
      {Array.isArray(value) ? (
        <div className="flex flex-wrap gap-2">
          {value.map((item) => (
            <span className="badge" key={String(item)}>
              {String(item)}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm leading-6 text-zinc-200">{String(value)}</p>
      )}
    </div>
  );
}

"use client";

import { FormEvent, useState } from "react";

type Report = Record<string, unknown>;

const fields = [
  ["budget", "预算", "例如：35 万"],
  ["city", "城市", "例如：上海"],
  ["targetModel", "目标车型", "例如：BMW Z4"],
  ["year", "年份", "例如：2020"],
  ["mileage", "里程", "例如：3.5 万公里"],
  ["ownerCount", "车主数", "例如：1"],
  ["price", "报价", "例如：33.8 万"]
] as const;

const reportOrder = [
  ["decision", "购买建议"],
  ["summary", "一句话结论"],
  ["budgetFit", "预算判断"],
  ["fairPriceRange", "合理价格区间"],
  ["priceJudgement", "价格判断"],
  ["mainRisks", "主要风险"],
  ["bargainReasons", "砍价理由"],
  ["mustCheckItems", "必查项目"],
  ["estimatedAnnualCost", "预计年成本"],
  ["estimatedTwoYearLoss", "玩 2 年预计亏损"],
  ["score", "综合评分"],
  ["scoreReason", "评分理由"]
] as const;

export function AiAdvisorForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState<Report | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setReport(null);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/ai/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = (await response.json()) as { report?: Report; error?: string };

      if (!response.ok) {
        throw new Error(data.error || "AI 分析失败");
      }

      setReport(data.report || null);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "AI 分析失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <form className="surface rounded-lg p-5" onSubmit={onSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          {fields.map(([name, label, placeholder]) => (
            <label className="text-sm" key={name}>
              <span className="mb-2 block text-zinc-400">{label}</span>
              <input className="field" name={name} placeholder={placeholder} required={name === "targetModel" || name === "price"} />
            </label>
          ))}
        </div>
        <label className="mt-4 block text-sm">
          <span className="mb-2 block text-zinc-400">车况描述</span>
          <textarea
            className="field min-h-36 resize-y"
            name="conditionText"
            placeholder="粘贴卖家描述、检测摘要、事故记录、维保记录、改装情况等"
            required
          />
        </label>
        <button className="btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-60" disabled={loading}>
          {loading ? "分析中..." : "生成买车判断"}
        </button>
        {error ? <p className="mt-4 rounded-lg border border-danger/50 bg-danger/10 p-3 text-sm text-red-200">{error}</p> : null}
      </form>

      <section className="surface rounded-lg p-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-gold">AI Report</p>
            <h2 className="mt-2 text-xl font-semibold">买车顾问报告</h2>
          </div>
          {typeof report?.score === "number" ? (
            <div className="rounded-lg border border-gold/40 bg-gold/10 px-4 py-3 text-center">
              <p className="text-xs text-zinc-500">评分</p>
              <p className="text-2xl font-bold text-gold">{report.score}</p>
            </div>
          ) : null}
        </div>

        {report ? (
          <div className="space-y-4">
            {reportOrder.map(([key, label]) =>
              key in report ? (
                <ReportBlock key={key} label={label} value={report[key]} highlight={key === "decision"} />
              ) : null
            )}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-white/15 p-8 text-sm leading-6 text-zinc-500">
            输入目标车源信息后，这里会展示是否建议购买、合理价格、风险、砍价理由、必查项目和亏损预估。
          </div>
        )}
      </section>
    </div>
  );
}

function ReportBlock({ label, value, highlight = false }: { label: string; value: unknown; highlight?: boolean }) {
  return (
    <div className={highlight ? "rounded-lg border border-gold/45 bg-gold/10 p-4" : "border-b border-white/10 pb-4"}>
      <p className="mb-2 text-xs text-zinc-500">{label}</p>
      {Array.isArray(value) ? (
        <ul className="grid gap-2 text-sm text-zinc-200">
          {value.map((item) => (
            <li className="rounded-lg bg-white/5 px-3 py-2" key={String(item)}>
              {String(item)}
            </li>
          ))}
        </ul>
      ) : (
        <p className={`text-sm leading-6 ${highlight ? "font-semibold text-white" : "text-zinc-200"}`}>{String(value)}</p>
      )}
    </div>
  );
}

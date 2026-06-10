import { SectionHeading } from "@/components/section-heading";
import { formatDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function PoliciesPage() {
  const policies = await prisma.policy.findMany({
    orderBy: [{ city: "asc" }, { updatedAt: "desc" }]
  });

  return (
    <section className="container-shell py-12">
      <SectionHeading
        description="城市政策会影响迁入、排放、牌照和成交周期，尤其是老款国四、国五敞篷车。"
        eyebrow="Policy"
        title="城市政策"
      />
      <div className="grid gap-4 md:grid-cols-2">
        {policies.length ? (
          policies.map((policy) => (
            <article className="surface rounded-lg p-5" key={policy.id}>
              <div className="flex items-start justify-between gap-4">
                <span className="badge">{policy.city}</span>
                <span className="text-xs text-zinc-500">{formatDate(policy.updatedAt)}</span>
              </div>
              <h2 className="mt-4 text-xl font-semibold text-white">{policy.title}</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{policy.content}</p>
              <p className="mt-4 text-xs text-zinc-600">来源：{policy.source}</p>
            </article>
          ))
        ) : (
          <div className="surface rounded-lg p-8 text-sm text-zinc-500">暂无政策数据。</div>
        )}
      </div>
    </section>
  );
}

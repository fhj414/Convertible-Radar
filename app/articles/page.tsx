import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { formatDate, parseJsonList } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ArticlesPage() {
  const articles = await prisma.article.findMany({
    orderBy: { createdAt: "desc" }
  });

  return (
    <section className="container-shell py-12">
      <SectionHeading
        description="沉淀敞篷车选购、验车、整备和避坑知识。"
        eyebrow="Articles"
        title="避坑文章"
      />
      <div className="grid gap-4 md:grid-cols-2">
        {articles.length ? (
          articles.map((article) => (
            <Link className="surface rounded-lg p-5 transition hover:border-gold/50" href={`/articles/${article.slug}`} key={article.id}>
              <div className="flex items-start justify-between gap-4">
                <span className="badge">{article.category}</span>
                <span className="text-xs text-zinc-500">{formatDate(article.createdAt)}</span>
              </div>
              <h2 className="mt-4 text-xl font-semibold text-white">{article.title}</h2>
              <p className="mt-2 text-sm leading-7 text-zinc-400">{article.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {parseJsonList(article.tags).map((tag) => (
                  <span className="badge" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))
        ) : (
          <div className="surface rounded-lg p-8 text-sm text-zinc-500">暂无文章。</div>
        )}
      </div>
    </section>
  );
}

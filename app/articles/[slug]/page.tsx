import { notFound } from "next/navigation";
import { formatDate, parseJsonList } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ArticleDetailPage({ params }: { params: { slug: string } }) {
  const article = await prisma.article.findUnique({
    where: { slug: params.slug }
  });

  if (!article) {
    notFound();
  }

  return (
    <article className="container-shell py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="badge">{article.category}</span>
          <span className="text-sm text-zinc-500">{formatDate(article.createdAt)}</span>
        </div>
        <h1 className="text-4xl font-semibold leading-tight text-white">{article.title}</h1>
        <p className="mt-4 text-lg leading-8 text-zinc-400">{article.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {parseJsonList(article.tags).map((tag) => (
            <span className="badge" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className="surface mt-8 rounded-lg p-6">
          {article.content.split(/\n+/).map((paragraph) => (
            <p className="mb-5 text-base leading-8 text-zinc-300 last:mb-0" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}

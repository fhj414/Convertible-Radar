import Link from "next/link";
import type { Article, CarListing, CarModel, Policy } from "@prisma/client";
import { isAdminAuthenticated } from "@/lib/admin";
import { DEFAULT_CAR_IMAGE_URL } from "@/lib/car-images";
import { formatDate, formatKmWan, formatWan, parseJsonList } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type SearchParams = {
  tab?: string;
  error?: string;
};

const tabs = [
  ["cars", "车型"],
  ["listings", "车源"],
  ["policies", "政策"],
  ["articles", "文章"]
] as const;

export default async function AdminPage({ searchParams }: { searchParams: SearchParams }) {
  if (!isAdminAuthenticated()) {
    return <Login error={Boolean(searchParams.error)} />;
  }

  const activeTab = tabs.some(([value]) => value === searchParams.tab) ? searchParams.tab || "cars" : "cars";
  const [cars, listings, policies, articles] = await Promise.all([
    prisma.carModel.findMany({ orderBy: [{ recommendScore: "desc" }, { brand: "asc" }] }),
    prisma.carListing.findMany({ orderBy: { createdAt: "desc" }, take: 30 }),
    prisma.policy.findMany({ orderBy: [{ city: "asc" }, { updatedAt: "desc" }] }),
    prisma.article.findMany({ orderBy: { createdAt: "desc" } })
  ]);

  return (
    <section className="container-shell py-12">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Admin</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">后台管理</h1>
          <p className="mt-2 text-sm text-zinc-500">第一版使用环境变量 ADMIN_PASSWORD 简单保护。</p>
        </div>
        <form action="/api/admin/logout" method="post">
          <button className="btn-secondary">退出</button>
        </form>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto">
        {tabs.map(([value, label]) => (
          <Link
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              activeTab === value ? "bg-gold text-ink" : "border border-white/10 bg-white/5 text-zinc-300"
            }`}
            href={`/admin?tab=${value}`}
            key={value}
          >
            {label}
          </Link>
        ))}
      </div>

      {activeTab === "cars" ? <CarsAdmin cars={cars} /> : null}
      {activeTab === "listings" ? <ListingsAdmin listings={listings} /> : null}
      {activeTab === "policies" ? <PoliciesAdmin policies={policies} /> : null}
      {activeTab === "articles" ? <ArticlesAdmin articles={articles} /> : null}
    </section>
  );
}

function Login({ error }: { error: boolean }) {
  return (
    <section className="container-shell grid min-h-[70vh] place-items-center py-12">
      <form action="/api/admin/login" className="surface w-full max-w-md rounded-lg p-6" method="post">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">Admin</p>
        <h1 className="mt-3 text-2xl font-semibold text-white">输入后台密码</h1>
        <p className="mt-2 text-sm leading-6 text-zinc-500">密码来自 `.env` 中的 `ADMIN_PASSWORD`。</p>
        <label className="mt-5 block text-sm">
          <span className="mb-2 block text-zinc-400">密码</span>
          <input className="field" name="password" type="password" />
        </label>
        <button className="btn-primary mt-5 w-full">进入后台</button>
        {error ? <p className="mt-4 rounded-lg border border-danger/50 bg-danger/10 p-3 text-sm text-red-200">密码不正确。</p> : null}
      </form>
    </section>
  );
}

function CarsAdmin({ cars }: { cars: CarModel[] }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <form action="/api/admin/cars" className="surface rounded-lg p-5" method="post">
        <h2 className="text-xl font-semibold text-white">新增车型</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Input name="slug" label="Slug" placeholder="bmw-z4-2024" />
          <Input name="brand" label="品牌" placeholder="BMW" />
          <Input name="series" label="车系" placeholder="Z4" />
          <Input name="modelName" label="车型名称" placeholder="Z4 sDrive25i" />
          <Input name="bodyType" label="车身类型" placeholder="双门双座敞篷跑车" />
          <Input name="roofType" label="顶篷类型" placeholder="软顶" />
          <Input name="priceMin" label="新车最低价" placeholder="49.8" />
          <Input name="priceMax" label="新车最高价" placeholder="64.8" />
          <Input name="usedPriceMin" label="二手最低价" placeholder="22" />
          <Input name="usedPriceMax" label="二手最高价" placeholder="45" />
          <Input name="engine" label="发动机" placeholder="2.0T" />
          <Input name="seats" label="座位数" placeholder="2" />
          <Input name="power" label="动力" placeholder="197-258 PS" />
          <Input name="imageUrl" label="图片地址" placeholder={DEFAULT_CAR_IMAGE_URL} />
          <Input name="maintenanceCost" label="年成本" placeholder="2.0" />
          <Input name="recommendScore" label="推荐指数" placeholder="85" />
        </div>
        <TextArea name="intro" label="简介" />
        <TextArea name="pros" label="优点，逗号分隔" />
        <TextArea name="cons" label="缺点，逗号分隔" />
        <TextArea name="commonIssues" label="通病，逗号分隔" />
        <TextArea name="suitableFor" label="适合人群，逗号分隔" />
        <TextArea name="notSuitableFor" label="不适合人群，逗号分隔" />
        <button className="btn-primary mt-5 w-full">新增车型</button>
      </form>

      <div className="surface rounded-lg p-5">
        <h2 className="text-xl font-semibold text-white">车型列表</h2>
        <div className="mt-4 grid gap-3">
          {cars.map((car) => (
            <div className="rounded-lg border border-white/10 bg-white/5 p-4" key={car.id}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-white">
                    {car.brand} {car.modelName}
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">
                    {formatWan(car.usedPriceMin)} - {formatWan(car.usedPriceMax)} · 推荐 {car.recommendScore}
                  </p>
                  <p className="mt-2 text-xs text-zinc-600">{parseJsonList(car.pros).slice(0, 3).join(" / ")}</p>
                </div>
                <DeleteForm action="/api/admin/cars" id={car.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ListingsAdmin({ listings }: { listings: CarListing[] }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <form action="/api/admin/listings" className="surface rounded-lg p-5" method="post">
        <h2 className="text-xl font-semibold text-white">新增车源</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Input name="title" label="标题" placeholder="2020 BMW Z4 sDrive25i" />
          <Input name="brand" label="品牌" placeholder="BMW" />
          <Input name="series" label="车系" placeholder="Z4" />
          <Input name="year" label="年份" placeholder="2020" />
          <Input name="mileage" label="里程" placeholder="3.5" />
          <Input name="price" label="价格" placeholder="32.8" />
          <Input name="city" label="城市" placeholder="上海" />
          <Input name="emissionStandard" label="排放" placeholder="国六" />
          <Input name="ownerCount" label="车主数" placeholder="1" />
          <Input name="source" label="来源" placeholder="手动录入" />
          <Input name="sourceUrl" label="来源链接" placeholder="https://example.com" />
          <Input name="riskScore" label="风险分" placeholder="35" />
        </div>
        <TextArea name="accidentText" label="事故 / 补漆描述" />
        <TextArea name="description" label="车况描述" />
        <TextArea name="aiSummary" label="AI 摘要" />
        <button className="btn-primary mt-5 w-full">新增车源</button>
      </form>

      <div className="surface rounded-lg p-5">
        <h2 className="text-xl font-semibold text-white">车源列表</h2>
        <div className="mt-4 grid gap-3">
          {listings.map((listing) => (
            <div className="rounded-lg border border-white/10 bg-white/5 p-4" key={listing.id}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-white">{listing.title}</p>
                  <p className="mt-1 text-sm text-zinc-500">
                    {formatWan(listing.price)} · {listing.year} · {formatKmWan(listing.mileage)} · {listing.city}
                  </p>
                  <p className="mt-1 text-xs text-zinc-600">风险分 {listing.riskScore} · {formatDate(listing.createdAt)}</p>
                </div>
                <DeleteForm action="/api/admin/listings" id={listing.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PoliciesAdmin({ policies }: { policies: Policy[] }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <form action="/api/admin/policies" className="surface rounded-lg p-5" method="post">
        <h2 className="text-xl font-semibold text-white">新增政策</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Input name="city" label="城市" placeholder="上海" />
          <Input name="title" label="标题" placeholder="二手车迁入政策" />
          <Input name="source" label="来源" placeholder="政策公开资料整理" />
        </div>
        <TextArea name="content" label="政策内容" />
        <button className="btn-primary mt-5 w-full">新增政策</button>
      </form>

      <AdminList title="政策列表">
        {policies.map((policy) => (
          <div className="rounded-lg border border-white/10 bg-white/5 p-4" key={policy.id}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-white">
                  {policy.city} · {policy.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-zinc-500">{policy.content}</p>
              </div>
              <DeleteForm action="/api/admin/policies" id={policy.id} />
            </div>
          </div>
        ))}
      </AdminList>
    </div>
  );
}

function ArticlesAdmin({ articles }: { articles: Article[] }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <form action="/api/admin/articles" className="surface rounded-lg p-5" method="post">
        <h2 className="text-xl font-semibold text-white">新增文章</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Input name="title" label="标题" placeholder="买二手敞篷车如何看软顶" />
          <Input name="slug" label="Slug" placeholder="soft-top-check" />
          <Input name="category" label="分类" placeholder="避坑" />
          <Input name="tags" label="标签，逗号分隔" placeholder="软顶, 漏水, 验车" />
        </div>
        <TextArea name="summary" label="摘要" />
        <TextArea name="content" label="正文" />
        <button className="btn-primary mt-5 w-full">新增文章</button>
      </form>

      <AdminList title="文章列表">
        {articles.map((article) => (
          <div className="rounded-lg border border-white/10 bg-white/5 p-4" key={article.id}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-white">{article.title}</p>
                <p className="mt-1 text-sm text-zinc-500">
                  {article.category} · /articles/{article.slug}
                </p>
                <p className="mt-2 text-sm leading-6 text-zinc-500">{article.summary}</p>
              </div>
              <DeleteForm action="/api/admin/articles" id={article.id} />
            </div>
          </div>
        ))}
      </AdminList>
    </div>
  );
}

function AdminList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="surface rounded-lg p-5">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <div className="mt-4 grid gap-3">{children}</div>
    </div>
  );
}

function Input({ name, label, placeholder }: { name: string; label: string; placeholder: string }) {
  return (
    <label className="text-sm">
      <span className="mb-2 block text-zinc-400">{label}</span>
      <input className="field" name={name} placeholder={placeholder} />
    </label>
  );
}

function TextArea({ name, label }: { name: string; label: string }) {
  return (
    <label className="mt-4 block text-sm">
      <span className="mb-2 block text-zinc-400">{label}</span>
      <textarea className="field min-h-24 resize-y" name={name} />
    </label>
  );
}

function DeleteForm({ action, id }: { action: string; id: number }) {
  return (
    <form action={action} method="post">
      <input name="_action" type="hidden" value="delete" />
      <input name="id" type="hidden" value={id} />
      <button className="rounded-lg border border-danger/40 px-3 py-2 text-xs font-semibold text-red-200 hover:bg-danger/10">
        删除
      </button>
    </form>
  );
}

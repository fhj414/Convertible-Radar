import { existsSync } from "fs";
import { join } from "path";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const qrPath = existsSync(join(process.cwd(), "public", "wechat-qr.jpg"))
    ? "/wechat-qr.jpg"
    : "/wechat-qr-placeholder.svg";

  return (
    <section className="container-shell py-12">
      <SectionHeading
        description="想找具体车源、判断一台车能不能买，或者把真实车源接入后台，可以加微信沟通。"
        eyebrow="Contact"
        title="联系我"
      />
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="surface rounded-lg p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-gold">WeChat</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">付豪军</h1>
          <p className="mt-2 text-lg text-zinc-400">广东 · 广州</p>
          <p className="mt-5 text-sm leading-7 text-zinc-400">
            可以发车型、预算、城市和车源链接，我会按开篷雷达的框架帮你初筛：价格是否合理、敞篷机构是否高风险、
            排放迁入是否麻烦、看车时应该重点查什么。
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {["找车源", "看车前初筛", "避坑检测清单", "接入真实数据源"].map((item) => (
              <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-zinc-200" key={item}>
                {item}
              </div>
            ))}
          </div>
          <Link className="btn-secondary mt-6 inline-flex" href="/listings">
            先看二手行情
          </Link>
        </div>

        <div className="surface rounded-lg p-6">
          <div className="mx-auto max-w-md rounded-lg bg-white p-5">
            <Image
              alt="微信二维码"
              className="h-auto w-full rounded-lg"
              height={900}
              priority
              src={qrPath}
              unoptimized
              width={700}
            />
          </div>
          <p className="mt-4 text-center text-sm text-zinc-500">
            {qrPath.includes("placeholder") ? "把你的微信图片保存为 public/wechat-qr.jpg 后，这里会显示真实二维码。" : "扫码添加微信"}
          </p>
        </div>
      </div>
    </section>
  );
}

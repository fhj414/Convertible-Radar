import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Nav } from "@/components/nav";

export const metadata: Metadata = {
  title: "Convertible Radar / 开篷雷达",
  description: "敞篷车车型库、二手行情、城市政策和 AI 买车顾问。"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen font-sans antialiased">
        <Nav />
        <main>{children}</main>
        <footer className="border-t border-white/10 py-10">
          <div className="container-shell flex flex-col gap-3 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
            <p>Convertible Radar / 开篷雷达，本地数据情报演示项目。</p>
            <div className="flex gap-4">
              <Link className="hover:text-zinc-200" href="/market">
                行情趋势
              </Link>
              <Link className="hover:text-zinc-200" href="/ai-advisor">
                AI 买车顾问
              </Link>
              <Link className="hover:text-zinc-200" href="/contact">
                联系我
              </Link>
              <Link className="hover:text-zinc-200" href="/admin">
                后台
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

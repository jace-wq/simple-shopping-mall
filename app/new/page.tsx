import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { NewArrivalsCatalog } from "@/components/new-arrivals-catalog"
import { newArrivals } from "@/lib/products"

export const metadata = {
  title: "신상품 — MAISON ÉLLE",
  description: "2026 봄 컬렉션 신상품을 만나보세요.",
}

export default function NewArrivalsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
            <nav className="mb-6 text-xs tracking-wide text-muted-foreground">
              <Link href="/" className="hover:text-foreground">
                홈
              </Link>
              <span className="mx-2">/</span>
              <span className="text-foreground">신상품</span>
            </nav>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">
              New Arrivals
            </p>
            <h1 className="font-serif text-4xl md:text-5xl">신상품</h1>
            <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              2026 봄 컬렉션의 새로운 아이템을 소개합니다. 절제된 실루엣과
              섬세한 소재로 완성된 {newArrivals.length}가지 신상품을
              만나보세요.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <NewArrivalsCatalog />
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

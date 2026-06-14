import Link from "next/link"
import { ProductCard } from "@/components/product-card"
import { featuredNewArrivals } from "@/lib/products"

export function ProductGrid() {
  return (
    <section id="new" className="bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">
              New Arrivals
            </p>
            <h2 className="font-serif text-3xl md:text-4xl">신상품</h2>
          </div>
          <Link
            href="/new"
            className="hidden text-sm tracking-wide text-foreground/70 underline-offset-4 hover:underline sm:block"
          >
            전체 보기
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {featuredNewArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import { useState } from "react"
import { ProductCard } from "@/components/product-card"
import {
  categoryLabels,
  newArrivals,
  type ProductCategory,
} from "@/lib/products"

const filters: Array<{ label: string; value: ProductCategory | "all" }> = [
  { label: "전체", value: "all" },
  { label: "아우터", value: "outer" },
  { label: "상의", value: "top" },
  { label: "하의", value: "bottom" },
  { label: "액세서리", value: "accessory" },
]

export function NewArrivalsCatalog() {
  const [activeFilter, setActiveFilter] = useState<ProductCategory | "all">(
    "all",
  )

  const filteredProducts =
    activeFilter === "all"
      ? newArrivals
      : newArrivals.filter((product) => product.category === activeFilter)

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2 border-b border-border pb-6">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setActiveFilter(filter.value)}
            className={`px-4 py-2 text-sm tracking-wide transition-colors ${
              activeFilter === filter.value
                ? "bg-primary text-primary-foreground"
                : "text-foreground/70 hover:text-foreground"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <p className="mb-8 text-sm text-muted-foreground">
        {filteredProducts.length}개의 신상품
        {activeFilter !== "all" && ` · ${categoryLabels[activeFilter]}`}
      </p>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  )
}

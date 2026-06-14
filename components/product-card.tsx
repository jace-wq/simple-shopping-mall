import Image from "next/image"
import { formatPrice, type Product } from "@/lib/products"

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <a href="#" className="group block">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-card">
        {product.tag && (
          <span className="absolute left-3 top-3 z-10 bg-accent px-2 py-1 text-[10px] uppercase tracking-widest text-accent-foreground">
            {product.tag}
          </span>
        )}
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="mt-4">
        <h3 className="text-sm text-foreground/90">{product.name}</h3>
        <p className="mt-1 text-sm tracking-wide text-foreground">
          {formatPrice(product.price)}원
        </p>
        {product.description && (
          <p className="mt-1 hidden text-xs text-muted-foreground md:block">
            {product.description}
          </p>
        )}
      </div>
    </a>
  )
}

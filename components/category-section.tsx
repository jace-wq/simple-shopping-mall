import Image from "next/image"

const categories = [
  {
    name: "의류",
    en: "Clothing",
    href: "#clothing",
    image: "/images/category-clothing.png",
  },
  {
    name: "가방",
    en: "Bags",
    href: "#bags",
    image: "/images/category-bags.png",
  },
  {
    name: "주얼리",
    en: "Jewelry",
    href: "#jewelry",
    image: "/images/category-jewelry.png",
  },
]

export function CategorySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
      <div className="mb-10 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">
          Shop by Category
        </p>
        <h2 className="font-serif text-3xl md:text-4xl">카테고리</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {categories.map((category) => (
          <a
            key={category.name}
            href={category.href}
            className="group relative block overflow-hidden"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/10 transition-colors group-hover:bg-foreground/20" />
            </div>
            <div className="absolute bottom-0 left-0 p-6 text-background">
              <p className="text-xs uppercase tracking-[0.25em] opacity-90">
                {category.en}
              </p>
              <h3 className="mt-1 font-serif text-2xl">{category.name}</h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-12 md:px-6 md:py-20">
        {/* Copy */}
        <div className="order-2 md:order-1">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">
            2026 Spring Collection
          </p>
          <h1 className="font-serif text-4xl leading-tight text-balance md:text-6xl">
            절제된 우아함,
            <br />
            매일을 위한 무드
          </h1>
          <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
            바쁜 일상 속에서도 나다움을 잃지 않는 당신을 위해. 섬세한 소재와
            시대를 타지 않는 실루엣으로 완성한 셀렉트 컬렉션을 만나보세요.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" className="rounded-none px-8 tracking-wide">
              컬렉션 보기
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-none border-foreground/20 px-8 tracking-wide"
            >
              룩북 둘러보기
            </Button>
          </div>
        </div>

        {/* Image */}
        <div className="order-1 md:order-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/hero.png"
              alt="베이지 캐시미어 코트를 입은 우아한 여성"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

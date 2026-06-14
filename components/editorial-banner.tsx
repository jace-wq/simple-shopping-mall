import Image from "next/image"
import { Button } from "@/components/ui/button"

export function EditorialBanner() {
  return (
    <section id="editorial" className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
      <div className="relative overflow-hidden">
        <div className="relative aspect-[16/10] w-full md:aspect-[21/9]">
          <Image
            src="/images/hero.png"
            alt="에디토리얼 캠페인 이미지"
            fill
            sizes="(min-width: 768px) 90vw, 100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-foreground/30" />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-background">
          <p className="mb-3 text-xs uppercase tracking-[0.3em]">The Edit</p>
          <h2 className="max-w-xl font-serif text-3xl leading-tight text-balance md:text-5xl">
            나를 위한 작은 사치
          </h2>
          <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-background/85">
            계절이 바뀔 때마다 다시 꺼내 입고 싶은 옷. 오래 곁에 두고 싶은
            아이템을 큐레이션했습니다.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="mt-8 rounded-none px-8 tracking-wide"
          >
            스토리 읽기
          </Button>
        </div>
      </div>
    </section>
  )
}

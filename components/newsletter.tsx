import { Button } from "@/components/ui/button"

export function Newsletter() {
  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-2xl px-4 py-16 text-center md:py-20">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">
          Newsletter
        </p>
        <h2 className="font-serif text-3xl md:text-4xl">
          가장 먼저 소식을 받아보세요
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          신상품 입고, 단독 프로모션, 스타일링 가이드를 이메일로 전해드립니다.
          지금 구독하고 첫 구매 10% 할인 혜택을 받아보세요.
        </p>
        <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            placeholder="이메일 주소"
            aria-label="이메일 주소"
            className="h-11 flex-1 border border-input bg-background px-4 text-sm outline-none focus:border-accent"
          />
          <Button type="submit" className="h-11 rounded-none px-8 tracking-wide">
            구독하기
          </Button>
        </form>
      </div>
    </section>
  )
}

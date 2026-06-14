const footerColumns = [
  {
    title: "쇼핑",
    links: ["신상품", "베스트셀러", "의류", "가방", "주얼리"],
  },
  {
    title: "고객지원",
    links: ["배송 안내", "교환 및 반품", "사이즈 가이드", "자주 묻는 질문"],
  },
  {
    title: "회사 정보",
    links: ["브랜드 스토리", "매장 안내", "채용", "지속가능성"],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <p className="font-serif text-xl tracking-[0.25em]">MAISON ÉLLE</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              30대 여성을 위한 셀렉트 패션 부티크. 절제된 무드와 섬세한
              디테일을 담습니다.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm uppercase tracking-widest text-primary-foreground/90">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-primary-foreground/15 pt-8 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MAISON ÉLLE. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-foreground">
              이용약관
            </a>
            <a href="#" className="hover:text-primary-foreground">
              개인정보처리방침
            </a>
            <a href="#" className="hover:text-primary-foreground">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

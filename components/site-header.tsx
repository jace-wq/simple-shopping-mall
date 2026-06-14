"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, Search, ShoppingBag, User, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "신상품", href: "/new" },
  { label: "의류", href: "#clothing" },
  { label: "가방", href: "#bags" },
  { label: "주얼리", href: "#jewelry" },
  { label: "에디토리얼", href: "#editorial" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      {/* Announcement bar */}
      <div className="bg-primary text-primary-foreground">
        <p className="mx-auto max-w-7xl px-4 py-2 text-center text-xs tracking-[0.2em] uppercase">
          첫 구매 시 10% 할인 · 5만원 이상 무료배송
        </p>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex items-center justify-center md:hidden"
          aria-label="메뉴 열기"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        {/* Desktop nav */}
        <nav className="hidden flex-1 items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm tracking-wide text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-xl tracking-[0.25em] md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          MAISON ÉLLE
        </Link>

        {/* Actions */}
        <div className="flex flex-1 items-center justify-end gap-1">
          <Button variant="ghost" size="icon" aria-label="검색">
            <Search className="size-5" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="내 계정" className="hidden sm:inline-flex">
            <User className="size-5" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="장바구니" className="relative">
            <ShoppingBag className="size-5" />
            <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] text-accent-foreground">
              0
            </span>
          </Button>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav className="border-t border-border bg-background md:hidden">
          <ul className="flex flex-col px-4 py-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm tracking-wide text-foreground/80"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

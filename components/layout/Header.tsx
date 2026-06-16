"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/nav";
import { company } from "@/content/company";
import Container from "@/components/ui/Container";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* 로고 (이미지 교체 전까지 텍스트 placeholder) */}
          <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            {/* TODO: /public/logo-placeholder.svg 를 실제 로고로 교체 */}
            <span className="text-lg font-bold tracking-tight text-navy-800">
              {company.nameKo}
            </span>
          </Link>

          {/* 데스크톱 GNB */}
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-navy-700 ${
                  isActive(item.href) ? "text-navy-800" : "text-gray-600"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="rounded-md bg-navy-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              문의하기
            </Link>
          </nav>

          {/* 모바일 토글 */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-navy-800 md:hidden"
            aria-label="메뉴 열기/닫기"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {/* 모바일 메뉴 */}
      {open && (
        <nav className="border-t border-gray-100 bg-white md:hidden">
          <Container>
            <ul className="flex flex-col py-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block py-3 text-sm font-medium ${
                      isActive(item.href) ? "text-navy-800" : "text-gray-600"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}

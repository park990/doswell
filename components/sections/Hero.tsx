import Link from "next/link";
import Image from "next/image";
import { company } from "@/content/company";
import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      {/* 배경 이미지 placeholder (next/image) */}
      <Image
        src="/images/hero-placeholder.svg"
        alt=""
        fill
        priority
        className="object-cover opacity-20"
      />
      <Container className="relative">
        <div className="flex flex-col justify-center py-24 sm:py-32 lg:py-40">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-navy-100">
            {company.field}
          </p>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {company.tagline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            {company.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/business"
              className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-navy-800 transition-colors hover:bg-gray-100"
            >
              사업분야 보기
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              문의하기
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import { products } from "@/content/products";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ProductCard from "@/components/business/ProductCard";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "사업분야",
  description: "[사업분야 페이지 메타 설명을 입력하세요.]",
  path: "/business",
});

export default function BusinessPage() {
  return (
    <>
      {/* 페이지 헤더 */}
      <section className="border-b border-gray-100 bg-navy-50 py-16">
        <Container>
          <SectionTitle
            eyebrow="Business"
            title="사업분야"
            description="[사업분야 전체를 소개하는 문구를 입력하세요.]"
          />
        </Container>
      </section>

      {/* 카드 그리드 (요약) */}
      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="group rounded-lg border border-gray-200 p-6 transition-shadow hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">
                  {p.category}
                </p>
                <h3 className="mt-2 text-lg font-bold text-navy-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {p.summary}
                </p>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* 상세 설명 */}
      <section className="pb-20">
        <Container>
          <div className="space-y-20">
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} reversed={i % 2 === 1} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

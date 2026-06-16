import Link from "next/link";
import { products } from "@/content/products";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

export default function BusinessSummary() {
  return (
    <section className="py-20">
      <Container>
        <SectionTitle
          eyebrow="Business"
          title="사업분야"
          description="[사업분야 요약 설명을 입력하세요.]"
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.id}
              href={`/business#${p.id}`}
              className="group rounded-lg border border-gray-200 p-6 transition-shadow hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">
                {p.category}
              </p>
              <h3 className="mt-2 text-lg font-bold text-navy-900">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{p.summary}</p>
              <span className="mt-4 inline-block text-sm font-medium text-navy-700 group-hover:underline">
                자세히 보기 →
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

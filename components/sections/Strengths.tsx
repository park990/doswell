import { strengths } from "@/content/company";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Strengths() {
  return (
    <section className="bg-navy-50 py-20">
      <Container>
        <SectionTitle
          eyebrow="Why us"
          title="회사 강점"
          description="[회사의 핵심 강점을 요약하는 설명을 입력하세요.]"
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((s, i) => (
            <div key={s.id} className="rounded-lg bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-navy-100 text-sm font-bold text-navy-700">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

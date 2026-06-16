import type { Metadata } from "next";
import { company } from "@/content/company";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import HistoryTimeline from "@/components/about/HistoryTimeline";
import Certifications from "@/components/about/Certifications";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "회사소개",
  description: "[회사소개 페이지 메타 설명을 입력하세요.]",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* 페이지 헤더 */}
      <section className="border-b border-gray-100 bg-navy-50 py-16">
        <Container>
          <SectionTitle eyebrow="About" title="회사소개" />
        </Container>
      </section>

      {/* 회사 개요 */}
      <section className="py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-navy-900">
                {company.nameKo}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-700">
                {company.description}
              </p>
            </div>
            <dl className="space-y-3 rounded-lg border border-gray-200 p-6 text-sm">
              <div>
                <dt className="text-gray-500">대표자</dt>
                <dd className="font-medium text-navy-900">{company.ceo}</dd>
              </div>
              <div>
                <dt className="text-gray-500">사업분야</dt>
                <dd className="font-medium text-navy-900">{company.field}</dd>
              </div>
              <div>
                <dt className="text-gray-500">주소</dt>
                <dd className="font-medium text-navy-900">{company.address}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* 연혁 */}
      <section className="bg-navy-50 py-16">
        <Container>
          <SectionTitle eyebrow="History" title="연혁" />
          <div className="mt-10">
            <HistoryTimeline />
          </div>
        </Container>
      </section>

      {/* 인증·특허 */}
      <section className="py-16">
        <Container>
          <SectionTitle
            eyebrow="Certifications"
            title="인증 · 특허"
            description="[보유 인증 및 특허 안내 문구 (선택)]"
          />
          <div className="mt-10">
            <Certifications />
          </div>
        </Container>
      </section>
    </>
  );
}

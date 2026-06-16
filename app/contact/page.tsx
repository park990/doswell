import type { Metadata } from "next";
import { company } from "@/content/company";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import KakaoMap from "@/components/contact/KakaoMap";
import ContactForm from "@/components/contact/ContactForm";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "문의",
  description: "[문의 페이지 메타 설명을 입력하세요.]",
  path: "/contact",
});

export default function ContactPage() {
  const info: { label: string; value: string }[] = [
    { label: "주소", value: `${company.address} ${company.addressDetail}` },
    { label: "전화", value: company.tel },
    { label: "팩스", value: company.fax },
    { label: "이메일", value: company.email },
    { label: "운영시간", value: company.businessHours },
  ];

  return (
    <>
      {/* 페이지 헤더 */}
      <section className="border-b border-gray-100 bg-navy-50 py-16">
        <Container>
          <SectionTitle
            eyebrow="Contact"
            title="문의하기"
            description="[문의 안내 문구를 입력하세요.]"
          />
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            {/* 연락처 + 지도 */}
            <div>
              <h2 className="text-xl font-bold text-navy-900">오시는 길 · 연락처</h2>
              <dl className="mt-6 space-y-4">
                {info.map((row) => (
                  <div key={row.label} className="flex gap-4 text-sm">
                    <dt className="w-16 shrink-0 font-semibold text-navy-700">
                      {row.label}
                    </dt>
                    <dd className="text-gray-700">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8">
                <KakaoMap />
              </div>
            </div>

            {/* 문의 폼 */}
            <div>
              <h2 className="text-xl font-bold text-navy-900">문의 남기기</h2>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

import Link from "next/link";
import { company } from "@/content/company";
import { nav } from "@/content/nav";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-100 bg-navy-900 text-gray-300">
      <Container>
        <div className="grid gap-10 py-12 md:grid-cols-3">
          {/* 회사 정보 */}
          <div className="md:col-span-2">
            <p className="text-base font-bold text-white">{company.nameKo}</p>
            <dl className="mt-4 space-y-1 text-sm leading-relaxed text-gray-400">
              <div className="flex gap-2">
                <dt className="shrink-0">대표</dt>
                <dd>{company.ceo}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="shrink-0">사업자등록번호</dt>
                <dd>{company.bizRegNo}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="shrink-0">주소</dt>
                <dd>
                  {company.address} {company.addressDetail}
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="shrink-0">전화</dt>
                <dd>{company.tel}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="shrink-0">이메일</dt>
                <dd>{company.email}</dd>
              </div>
            </dl>
          </div>

          {/* 메뉴 */}
          <nav>
            <p className="text-sm font-semibold text-white">바로가기</p>
            <ul className="mt-4 space-y-2 text-sm text-gray-400">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t border-white/10 py-6 text-xs text-gray-500">
          © {company.nameKo}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

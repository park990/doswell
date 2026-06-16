import type { Metadata } from "next";
import { company } from "@/content/company";

/** 배포 도메인 (환경변수로 교체). OG/canonical 의 기준 URL. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

const defaultDescription =
  "[회사 소개 메타 설명] 반도체·광학·LCD 분야 전문 기업.";

/**
 * 페이지별 메타데이터 생성 헬퍼.
 * 각 페이지에서 buildMetadata({ title, description, path }) 형태로 사용.
 */
export function buildMetadata({
  title,
  description = defaultDescription,
  path = "/",
}: {
  title?: string;
  description?: string;
  path?: string;
}): Metadata {
  const fullTitle = title
    ? `${title} | ${company.nameKo}`
    : `${company.nameKo} | ${company.field}`;
  const url = `${siteUrl}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: company.nameKo,
      title: fullTitle,
      description,
      url,
      locale: "ko_KR",
      // TODO: 실제 배포 전 1200x630 PNG/JPG 로 교체 권장 (일부 SNS 크롤러는 SVG 미지원)
      images: [{ url: "/images/og-default.svg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/images/og-default.svg"],
    },
  };
}

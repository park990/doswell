/**
 * 사업분야 · 제품 데이터
 *
 * ⚠️ 모든 값은 placeholder 입니다. 실제 사업분야/제품 정보로 교체하세요.
 *    가짜 스펙·수치·고객사명을 임의로 생성하지 마세요.
 */

export interface Product {
  /** URL/식별용 slug (영문 소문자, 하이픈) */
  id: string;
  /** 사업분야 분류 (예: 반도체 / 광학 / LCD) */
  category: string;
  /** 제품 또는 분야명 */
  title: string;
  /** 카드용 짧은 요약 */
  summary: string;
  /** 상세 설명 */
  description: string;
  /** 대표 이미지 경로 (public 기준) */
  image: string;
  /** 주요 특징/항목 */
  features: string[];
}

// TODO: 실제 사업분야/제품으로 교체 (3~4개 권장)
export const products: Product[] = [
  {
    id: "semiconductor",
    category: "[반도체]",
    title: "[사업분야/제품명 1]",
    summary: "[카드에 노출될 짧은 요약 1]",
    description: "[상세 설명 1 — 적용 분야, 역할, 강점 등을 서술하세요.]",
    image: "/images/product-placeholder.svg",
    features: ["[특징 1]", "[특징 2]", "[특징 3]"],
  },
  {
    id: "optics",
    category: "[광학]",
    title: "[사업분야/제품명 2]",
    summary: "[카드에 노출될 짧은 요약 2]",
    description: "[상세 설명 2]",
    image: "/images/product-placeholder.svg",
    features: ["[특징 1]", "[특징 2]", "[특징 3]"],
  },
  {
    id: "lcd",
    category: "[LCD]",
    title: "[사업분야/제품명 3]",
    summary: "[카드에 노출될 짧은 요약 3]",
    description: "[상세 설명 3]",
    image: "/images/product-placeholder.svg",
    features: ["[특징 1]", "[특징 2]", "[특징 3]"],
  },
];

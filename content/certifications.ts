/**
 * 인증 · 특허 데이터
 *
 * ⚠️ 모든 값은 placeholder 입니다. 실제 인증/특허 정보로 교체하세요.
 *    보유하지 않은 인증/특허를 임의로 생성하지 마세요.
 */

export interface Certification {
  id: string;
  /** 분류 */
  type: "인증" | "특허" | "기타";
  /** 인증/특허명 */
  name: string;
  /** 발급기관 (선택) */
  issuer?: string;
  /** 취득일/등록일 (선택) */
  date?: string;
  /** 증서 이미지 경로 (선택, public 기준) */
  image?: string;
}

// TODO: 실제 인증/특허로 교체. 없으면 빈 배열로 두면 해당 섹션이 숨겨집니다.
export const certifications: Certification[] = [
  {
    id: "cert-1",
    type: "인증",
    name: "[인증명 1]",
    issuer: "[발급기관]",
    date: "[취득일]",
  },
  {
    id: "patent-1",
    type: "특허",
    name: "[특허명 1]",
    issuer: "[특허청 등]",
    date: "[등록일]",
  },
];

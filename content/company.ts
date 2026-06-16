/**
 * 회사 기본 정보 · 강점 · SEO 기본값
 *
 * ⚠️ 일부 값만 확정이고 나머지는 placeholder 입니다.
 *    대괄호 [ ] 로 표시된 문구를 실제 회사 정보로 교체하세요.
 */

export interface CompanyInfo {
  /** 회사명(국문) */
  nameKo: string;
  /** 회사명(영문) */
  nameEn: string;
  /** Hero 영역 한 줄 슬로건 */
  tagline: string;
  /** 사업 분야 한 줄 요약 */
  field: string;
  /** 회사 소개 본문 (about 페이지/홈에서 사용) */
  description: string;
  /** 사업자등록번호 */
  bizRegNo: string;
  /** 대표자명 */
  ceo: string;
  /** 주소 (확정값) */
  address: string;
  /** 상세 주소(층/호수 등) */
  addressDetail: string;
  /** 카카오맵 좌표 (확정값) */
  map: { lat: number; lng: number };
  /** 대표 전화 */
  tel: string;
  /** 팩스 */
  fax: string;
  /** 대표 이메일 */
  email: string;
  /** 영업/운영 시간 */
  businessHours: string;
}

export interface Strength {
  id: string;
  /** 간단한 키워드(아이콘 대체용 텍스트) */
  label: string;
  /** 강점 제목 */
  title: string;
  /** 강점 설명 */
  description: string;
}

export const company: CompanyInfo = {
  // --- 확정값 ---
  nameKo: "주식회사 도스웰",
  ceo: "조순주",
  field: "반도체·광학·LCD",
  address: "서울특별시 금천구 가산디지털2로 70 (대륭테크노타운 19차)",
  map: { lat: 37.474706676466, lng: 126.882341560662 },

  // --- 확인 필요 / placeholder ---
  nameEn: "Doswell Co., Ltd.", // TODO: 영문 공식표기 회사 확인 필요(추정값)
  tagline: "[회사 슬로건 한 줄]",
  description:
    "[회사 소개 본문을 입력하세요. 반도체·광학·LCD 분야의 사업 영역과 핵심 역량을 2~4문장으로 설명합니다.]",
  bizRegNo: "[000-00-00000]",
  addressDetail: "[0층 000호]",
  tel: "[02-0000-0000]",
  fax: "[02-0000-0000]",
  email: "[info@example.com]",
  businessHours: "[평일 09:00 – 18:00 / 주말·공휴일 휴무]",
};

// TODO: 실제 강점 3~4개로 교체
export const strengths: Strength[] = [
  {
    id: "strength-1",
    label: "[키워드]",
    title: "[강점 제목 1]",
    description: "[강점 설명 1]",
  },
  {
    id: "strength-2",
    label: "[키워드]",
    title: "[강점 제목 2]",
    description: "[강점 설명 2]",
  },
  {
    id: "strength-3",
    label: "[키워드]",
    title: "[강점 제목 3]",
    description: "[강점 설명 3]",
  },
];

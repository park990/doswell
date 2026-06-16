/**
 * 회사 연혁 데이터
 *
 * ⚠️ 모든 값은 placeholder 입니다. 실제 연혁으로 교체하세요.
 *    배열 순서대로 타임라인에 렌더링됩니다(최신 → 과거 권장).
 */

export interface HistoryItem {
  /** 연도 (예: "2024") */
  year: string;
  /** 월 (선택, 예: "03") */
  month?: string;
  /** 연혁 항목 제목 */
  title: string;
  /** 상세 설명 (선택) */
  description?: string;
}

// TODO: 실제 연혁으로 교체
export const history: HistoryItem[] = [
  {
    year: "[연도]",
    month: "[월]",
    title: "[연혁 항목 1]",
    description: "[상세 설명 (선택)]",
  },
  {
    year: "[연도]",
    title: "[연혁 항목 2]",
  },
  {
    year: "[연도]",
    title: "[연혁 항목 3]",
  },
];

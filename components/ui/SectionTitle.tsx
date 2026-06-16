import { ReactNode } from "react";

interface SectionTitleProps {
  /** 작은 영문/키워드 라벨 (선택) */
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** 가운데 정렬 여부 */
  center?: boolean;
}

/** 섹션 상단 공통 제목 블록 */
export default function SectionTitle({
  eyebrow,
  title,
  description,
  center = false,
}: SectionTitleProps) {
  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-navy-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className={`mt-3 text-base leading-relaxed text-gray-600 ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

import { history } from "@/content/history";

export default function HistoryTimeline() {
  if (history.length === 0) return null;

  return (
    <ol className="relative border-l border-gray-200">
      {history.map((item, i) => (
        <li key={i} className="mb-10 ml-6 last:mb-0">
          {/* 타임라인 점 */}
          <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full border-2 border-white bg-navy-600" />
          <div className="flex items-baseline gap-3">
            <span className="text-lg font-bold text-navy-700">{item.year}</span>
            {item.month && (
              <span className="text-sm text-gray-500">{item.month}</span>
            )}
          </div>
          <h3 className="mt-1 text-base font-semibold text-navy-900">
            {item.title}
          </h3>
          {item.description && (
            <p className="mt-1 text-sm leading-relaxed text-gray-600">
              {item.description}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}

import { certifications } from "@/content/certifications";

export default function Certifications() {
  if (certifications.length === 0) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {certifications.map((c) => (
        <div
          key={c.id}
          className="flex flex-col rounded-lg border border-gray-200 p-5"
        >
          <span className="self-start rounded bg-navy-50 px-2 py-0.5 text-xs font-semibold text-navy-700">
            {c.type}
          </span>
          <h3 className="mt-3 text-base font-semibold text-navy-900">{c.name}</h3>
          {(c.issuer || c.date) && (
            <p className="mt-1 text-sm text-gray-500">
              {[c.issuer, c.date].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

import Image from "next/image";
import type { Product } from "@/content/products";

interface ProductCardProps {
  product: Product;
  /** 좌우 교차 레이아웃 여부 (상세 섹션용) */
  reversed?: boolean;
}

export default function ProductCard({ product, reversed = false }: ProductCardProps) {
  return (
    <article
      id={product.id}
      className="scroll-mt-24 grid items-center gap-8 lg:grid-cols-2"
    >
      {/* 이미지 placeholder */}
      <div
        className={`relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-100 ${
          reversed ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      {/* 텍스트 */}
      <div className={reversed ? "lg:order-1" : ""}>
        <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">
          {product.category}
        </p>
        <h3 className="mt-2 text-2xl font-bold text-navy-900">{product.title}</h3>
        <p className="mt-4 text-base leading-relaxed text-gray-700">
          {product.description}
        </p>
        {product.features.length > 0 && (
          <ul className="mt-6 space-y-2">
            {product.features.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-600" />
                {f}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

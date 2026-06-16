import Link from "next/link";
import Container from "@/components/ui/Container";

export default function CTA() {
  return (
    <section className="py-20">
      <Container>
        <div className="rounded-2xl bg-navy-800 px-8 py-14 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            [문의 유도 헤드라인을 입력하세요]
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
            [제품/협업 문의 안내 문구를 입력하세요.]
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-md bg-white px-6 py-3 text-sm font-semibold text-navy-800 transition-colors hover:bg-gray-100"
          >
            문의하기
          </Link>
        </div>
      </Container>
    </section>
  );
}

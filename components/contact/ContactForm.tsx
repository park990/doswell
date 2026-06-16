"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    // TODO: 실제 전송 로직 구현 (예: API Route, 이메일 서비스, 외부 폼 서비스 등)
    // 현재는 UI only. 아래는 자리 표시용이며 실제로 전송하지 않습니다.
    const formData = new FormData(e.currentTarget);
    console.log("문의 폼 데이터(미전송):", Object.fromEntries(formData));
    alert("문의 폼은 아직 전송 기능이 연결되지 않았습니다. (TODO)");

    setSubmitting(false);
  }

  const inputClass =
    "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-navy-600 focus:outline-none focus:ring-1 focus:ring-navy-600";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-navy-900">
            이름 <span className="text-red-500">*</span>
          </label>
          <input id="name" name="name" type="text" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="company" className="mb-1 block text-sm font-medium text-navy-900">
            회사명
          </label>
          <input id="company" name="company" type="text" className={inputClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-navy-900">
            이메일 <span className="text-red-500">*</span>
          </label>
          <input id="email" name="email" type="email" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-navy-900">
            연락처
          </label>
          <input id="phone" name="phone" type="tel" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-navy-900">
          문의 내용 <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-md bg-navy-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
      >
        {submitting ? "전송 중..." : "문의 보내기"}
      </button>
      <p className="text-xs text-gray-400">
        {/* TODO: 전송 로직 연결 필요 */}
        ※ 현재 문의 폼은 UI만 구현되어 있으며 실제 전송 기능은 연결되지 않았습니다.
      </p>
    </form>
  );
}

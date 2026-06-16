# 도스웰 홈페이지

주식회사 도스웰(반도체·광학·LCD) 회사 소개 정적 브로슈어 사이트.

- **스택**: Next.js 14 (App Router) · TypeScript · Tailwind CSS
- **배포**: Vercel 전제
- 백엔드 없음. 모든 콘텐츠는 `content/` 의 데이터 파일에서 관리합니다.

---

## 빠른 시작

```bash
npm install
npm run dev        # http://localhost:3000
```

빌드 / 프로덕션 실행:

```bash
npm run build
npm run start
```

---

## ⚠️ 콘텐츠는 전부 placeholder 입니다

회사 확정 정보(회사명·대표·주소·지도 좌표)를 제외한 모든 텍스트는
대괄호 `[ ]` placeholder 또는 `TODO` 주석으로 비워져 있습니다.
**실제 정보로 교체하기 전까지 가짜 인증/거래처/수치를 넣지 마세요.**

### 콘텐츠 교체 위치 (`content/`)

| 파일 | 내용 |
|------|------|
| `content/company.ts` | 회사 기본정보, 연락처, 회사 강점, 슬로건/소개 문구 |
| `content/products.ts` | 사업분야 / 제품 카드 및 상세 |
| `content/history.ts` | 연혁 타임라인 |
| `content/certifications.ts` | 인증 · 특허 (없으면 빈 배열 → 섹션 자동 숨김) |
| `content/nav.ts` | 상단 내비게이션 메뉴 |

> 페이지 컴포넌트에는 콘텐츠를 하드코딩하지 않습니다. 항상 `content/` 파일을 수정하세요.

### 확정된 값
- 회사명: 주식회사 도스웰
- 대표: 조순주
- 주소: 서울특별시 금천구 가산디지털2로 70 (대륭테크노타운 19차)
- 지도 좌표: lat 37.474706676466 / lng 126.882341560662

### 확인 필요
- 영문 회사명 `nameEn` ("Doswell Co., Ltd.")은 **추정값**입니다 — 공식 표기 확인 후 교체.

---

## 이미지 교체 (`public/`)

| 파일 | 용도 |
|------|------|
| `public/images/hero-placeholder.svg` | 홈 Hero 배경 |
| `public/images/product-placeholder.svg` | 사업분야/제품 이미지 |
| `public/logo-placeholder.svg` | 헤더 로고 (현재 헤더는 텍스트 로고 사용 — `components/layout/Header.tsx` 참고) |
| `public/images/og-default.svg` | Open Graph 공유 이미지 |

> OG 이미지는 SNS 호환을 위해 배포 전 **1200×630 PNG/JPG**로 교체를 권장합니다.
> 교체 시 `lib/metadata.ts` 의 이미지 경로도 함께 수정하세요.

모든 이미지는 `next/image` 로 렌더링됩니다.

---

## 환경변수 (`.env`)

`.env.example` 을 복사해 `.env.local` 을 만드세요.

```bash
cp .env.example .env.local
```

| 변수 | 설명 |
|------|------|
| `NEXT_PUBLIC_KAKAO_MAP_KEY` | 카카오맵 JavaScript 앱키. **미설정 시** `/contact` 의 지도는 주소 텍스트 placeholder로 폴백됩니다. |
| `NEXT_PUBLIC_SITE_URL` | 배포 도메인 (Open Graph / canonical 기준 URL). |

카카오맵 키 발급: <https://developers.kakao.com> → 앱 생성 → JavaScript 키.
또한 카카오 콘솔의 **플랫폼 > Web > 사이트 도메인**에 배포 도메인을 등록해야 지도가 표시됩니다.

---

## 문의 폼

`components/contact/ContactForm.tsx` 는 **UI만 구현**되어 있습니다.
실제 전송 로직은 `handleSubmit` 내 `TODO` 위치에 연결하세요
(예: Next.js Route Handler, 이메일 서비스, 외부 폼 서비스 등).

---

## 배포 (Vercel)

1. 이 저장소를 GitHub(`park990/doswell`)에 푸시.
2. [Vercel](https://vercel.com) 에서 저장소 Import (프레임워크 자동 감지 = Next.js).
3. **Environment Variables** 에 `NEXT_PUBLIC_KAKAO_MAP_KEY`, `NEXT_PUBLIC_SITE_URL` 등록.
4. Deploy.

---

## 디렉토리 구조

```
app/                 # 라우트 (/, /about, /business, /contact) + layout, globals.css
components/
  layout/            # Header, Footer
  sections/          # 홈 섹션 (Hero, BusinessSummary, Strengths, CTA)
  about/             # HistoryTimeline, Certifications
  business/          # ProductCard
  contact/           # KakaoMap, ContactForm
  ui/                # Container, SectionTitle
content/             # ★ 모든 콘텐츠 데이터
lib/                 # metadata 헬퍼 (SEO/OG)
public/              # 이미지 placeholder
```

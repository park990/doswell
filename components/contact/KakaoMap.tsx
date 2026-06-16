"use client";

import { useEffect, useRef, useState } from "react";
import { company } from "@/content/company";

// 카카오맵 SDK 전역 타입(최소 선언)
declare global {
  interface Window {
    kakao?: any;
  }
}

const KAKAO_KEY = process.env.NEXT_PUBLIC_KAKAO_MAP_KEY;

export default function KakaoMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!KAKAO_KEY) return; // 키 없으면 폴백 렌더

    const render = () => {
      if (!window.kakao || !mapRef.current) return;
      window.kakao.maps.load(() => {
        const center = new window.kakao.maps.LatLng(
          company.map.lat,
          company.map.lng
        );
        const map = new window.kakao.maps.Map(mapRef.current, {
          center,
          level: 3,
        });
        new window.kakao.maps.Marker({ position: center, map });
      });
    };

    // 이미 로드된 경우
    if (window.kakao && window.kakao.maps) {
      render();
      return;
    }

    const script = document.createElement("script");
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_KEY}&autoload=false`;
    script.async = true;
    script.onload = render;
    script.onerror = () => setFailed(true);
    document.head.appendChild(script);
  }, []);

  // 키 미설정 또는 로드 실패 시 폴백 (주소 텍스트)
  if (!KAKAO_KEY || failed) {
    return (
      <div className="flex aspect-[16/9] w-full flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 p-6 text-center">
        <p className="text-sm font-medium text-gray-700">지도 영역 (placeholder)</p>
        <p className="mt-2 text-sm text-gray-500">{company.address}</p>
        <p className="mt-3 text-xs text-gray-400">
          {/* TODO: .env 에 NEXT_PUBLIC_KAKAO_MAP_KEY 설정 시 실제 지도가 표시됩니다 */}
          NEXT_PUBLIC_KAKAO_MAP_KEY 설정 후 지도가 활성화됩니다.
        </p>
      </div>
    );
  }

  return <div ref={mapRef} className="aspect-[16/9] w-full rounded-lg" />;
}

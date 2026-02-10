import { Hero } from "@/components/main/Hero";

/**
 * 2026-02-09: 메인 랜딩 페이지에 Hero 컴포넌트 적용
 * 기본 스타일을 제거하고 새로운 Hero 섹션을 배치함
 */
export default function Home() {
  return (
    <main className="min-h-screen bg-black antialiased">
      <Hero />
    </main>
  );
}
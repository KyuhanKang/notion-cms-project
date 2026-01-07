export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-4">
          Claude Next.js Starter Kit
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          모던 웹 애플리케이션을 위한 최적화된 스타터킷
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <div className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-2">⚡ 빠른 개발</h2>
            <p className="text-sm text-muted-foreground">
              Next.js 15 + TypeScript + Tailwind CSS로 빠르게 시작하세요
            </p>
          </div>

          <div className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-2">🎨 UI 컴포넌트</h2>
            <p className="text-sm text-muted-foreground">
              shadcn/ui 기반의 아름다운 컴포넌트 라이브러리
            </p>
          </div>

          <div className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-2">📝 폼 관리</h2>
            <p className="text-sm text-muted-foreground">
              React Hook Form + Zod로 타입 안전한 폼 처리
            </p>
          </div>

          <div className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-2">🔄 상태 관리</h2>
            <p className="text-sm text-muted-foreground">
              Zustand로 간단하고 효율적인 상태 관리
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

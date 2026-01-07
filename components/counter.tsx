"use client";

import { useStore } from "@/store/useStore";

/**
 * Zustand 사용 예시 컴포넌트
 */
export function Counter() {
  const { count, increment, decrement, reset } = useStore();

  return (
    <div className="p-6 border rounded-lg space-y-4">
      <h2 className="text-2xl font-bold">카운터 예시</h2>
      <p className="text-4xl font-mono text-center">{count}</p>
      <div className="flex gap-2 justify-center">
        <button
          onClick={decrement}
          className="px-4 py-2 bg-secondary rounded-md hover:opacity-90"
        >
          -1
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-muted rounded-md hover:opacity-90"
        >
          리셋
        </button>
        <button
          onClick={increment}
          className="px-4 py-2 bg-secondary rounded-md hover:opacity-90"
        >
          +1
        </button>
      </div>
      <p className="text-sm text-muted-foreground text-center">
        Zustand 상태 관리 예시
      </p>
    </div>
  );
}

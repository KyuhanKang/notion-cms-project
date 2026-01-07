# 스타터킷 사용 가이드

## 🚀 빠른 시작

### 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 📚 주요 기능 사용법

### 1. shadcn/ui 컴포넌트 추가

```bash
# Button 컴포넌트 추가 (이미 설치됨)
npx shadcn@latest add button

# Input 컴포넌트 추가 (이미 설치됨)
npx shadcn@latest add input

# Card 컴포넌트 추가 (이미 설치됨)
npx shadcn@latest add card

# 다른 컴포넌트들
npx shadcn@latest add form
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
```

사용 예시:
```tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function MyPage() {
  return (
    <Card>
      <Input placeholder="입력하세요" />
      <Button>클릭</Button>
    </Card>
  );
}
```

### 2. Zustand 상태 관리

`store/useStore.ts` 파일에서 상태를 정의합니다:

```typescript
import { create } from "zustand";

interface UserStore {
  user: User | null;
  setUser: (user: User) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
}));
```

컴포넌트에서 사용:
```tsx
"use client";

import { useUserStore } from "@/store/useStore";

export function UserProfile() {
  const { user, logout } = useUserStore();

  return (
    <div>
      <p>{user?.name}</p>
      <button onClick={logout}>로그아웃</button>
    </div>
  );
}
```

### 3. React Hook Form + Zod

`components/example-form.tsx`에 완전한 예시가 있습니다.

기본 사용법:
```tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const schema = z.object({
  email: z.string().email("올바른 이메일을 입력하세요"),
  password: z.string().min(8, "최소 8자 이상"),
});

type FormData = z.infer<typeof schema>;

export function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email")} />
      {errors.email && <p>{errors.email.message}</p>}

      <input type="password" {...register("password")} />
      {errors.password && <p>{errors.password.message}</p>}

      <button type="submit">로그인</button>
    </form>
  );
}
```

### 4. API Routes 생성

`app/api` 폴더에 API 라우트를 생성합니다:

```typescript
// app/api/users/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const users = [
    { id: 1, name: "홍길동" },
    { id: 2, name: "김철수" },
  ];

  return NextResponse.json(users);
}

export async function POST(request: Request) {
  const body = await request.json();
  // 데이터 처리 로직
  return NextResponse.json({ success: true, data: body });
}
```

클라이언트에서 호출:
```tsx
const response = await fetch("/api/users");
const users = await response.json();
```

### 5. 환경 변수 사용

`.env.local` 파일 생성:
```
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_API_URL="https://api.example.com"
```

서버 컴포넌트에서:
```tsx
const dbUrl = process.env.DATABASE_URL;
```

클라이언트 컴포넌트에서 (NEXT_PUBLIC_ 접두사 필요):
```tsx
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```

## 🎨 Tailwind CSS 유틸리티

`lib/utils.ts`의 `cn()` 함수를 사용하여 조건부 클래스를 쉽게 적용:

```tsx
import { cn } from "@/lib/utils";

<div className={cn(
  "base-class",
  isActive && "active-class",
  isDisabled && "disabled-class"
)} />
```

## 📁 권장 폴더 구조

```
app/
├── (auth)/              # 인증 관련 라우트 그룹
│   ├── login/
│   └── signup/
├── (dashboard)/         # 대시보드 라우트 그룹
│   ├── layout.tsx
│   └── page.tsx
├── api/                 # API 라우트
│   └── users/
│       └── route.ts
├── layout.tsx
└── page.tsx

components/
├── ui/                  # shadcn/ui 컴포넌트
├── forms/               # 폼 컴포넌트
├── layouts/             # 레이아웃 컴포넌트
└── features/            # 기능별 컴포넌트

lib/
├── utils.ts             # 유틸리티 함수
├── api.ts               # API 클라이언트
└── validations/         # Zod 스키마

store/
├── useAuthStore.ts
└── useCartStore.ts

types/
└── index.ts             # 타입 정의
```

## 🔧 추가 설정

### Prisma 설정 (데이터베이스)

```bash
npm install prisma @prisma/client
npx prisma init
```

### NextAuth.js 설정 (인증)

```bash
npm install next-auth
```

### TanStack Query 설정 (데이터 페칭)

```bash
npm install @tanstack/react-query
```

## 📝 유용한 팁

1. **타입 자동 생성**: TypeScript를 최대한 활용하세요
2. **컴포넌트 분리**: 재사용 가능한 작은 컴포넌트로 분리
3. **Server vs Client**: 기본적으로 Server Components 사용, 상호작용이 필요할 때만 "use client"
4. **성능 최적화**: 이미지는 `next/image` 사용, 폰트는 `next/font` 사용
5. **에러 처리**: `app/error.tsx`와 `app/not-found.tsx` 활용

## 🚀 배포

### Vercel (권장)
```bash
npm install -g vercel
vercel
```

### 다른 플랫폼
```bash
npm run build
npm start
```

## 📚 참고 자료

- [Next.js 문서](https://nextjs.org/docs)
- [shadcn/ui 문서](https://ui.shadcn.com)
- [React Hook Form 문서](https://react-hook-form.com)
- [Zod 문서](https://zod.dev)
- [Zustand 문서](https://zustand-demo.pmnd.rs)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)

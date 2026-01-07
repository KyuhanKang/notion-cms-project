# Claude Next.js Starter Kit

모던 웹 애플리케이션을 위한 최적화된 Next.js 스타터킷입니다.

## 🚀 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Form Handling**: React Hook Form + Zod
- **Icons**: Lucide React
- **Date Utils**: date-fns
- **Package Manager**: pnpm

## 📦 시작하기

### 1. 패키지 설치

```bash
pnpm install
```

### 2. 환경 변수 설정

`.env.example` 파일을 복사하여 `.env.local` 파일을 생성하고 필요한 값을 설정하세요.

```bash
cp .env.example .env.local
```

### 3. 개발 서버 실행

```bash
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 📁 프로젝트 구조

```
├── app/                # Next.js App Router
│   ├── layout.tsx     # 루트 레이아웃
│   ├── page.tsx       # 홈 페이지
│   └── globals.css    # 전역 스타일
├── components/        # 재사용 가능한 컴포넌트
│   └── ui/           # shadcn/ui 컴포넌트
├── lib/              # 유틸리티 함수
│   └── utils.ts      # 공통 유틸리티
├── store/            # Zustand 상태 관리
├── types/            # TypeScript 타입 정의
└── public/           # 정적 파일
```

## 🛠 주요 명령어

```bash
# 개발 서버 실행
pnpm dev

# 프로덕션 빌드
pnpm build

# 프로덕션 서버 실행
pnpm start

# 린트 검사
pnpm lint

# 코드 포맷팅
pnpm format
```

## 📚 다음 단계

### shadcn/ui 컴포넌트 설치

```bash
npx shadcn@latest init
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add form
```

### Zustand Store 예시

`store/useStore.ts` 파일을 생성하여 상태 관리를 시작하세요.

### React Hook Form 사용 예시

Zod와 함께 타입 안전한 폼을 만들 수 있습니다.

## 📄 라이선스

MIT

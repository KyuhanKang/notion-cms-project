# 내안의 레시피 🍳

Notion을 CMS로 활용한 요리 레시피 블로그입니다.

Notion에서 레시피를 작성하면 자동으로 블로그에 반영되는 편리한 요리 블로그 플랫폼입니다.

## ✨ 주요 기능

- 📝 **Notion CMS 연동**: Notion에서 레시피 작성 및 관리
- 🎲 **랜덤 레시피 추천**: 매번 새로운 레시피 발견
- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 지원
- 🏷️ **카테고리 및 태그**: 체계적인 레시피 분류
- ⚡ **빠른 성능**: ISR(Incremental Static Regeneration) 적용

## 🚀 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **CMS**: Notion API (@notionhq/client)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📦 시작하기

### 1. 저장소 클론

```bash
git clone https://github.com/YOUR_USERNAME/notion-cms-project.git
cd notion-cms-project
```

### 2. 패키지 설치

```bash
npm install
# 또는
pnpm install
```

### 3. Notion 설정

1. **Notion Integration 생성**
   - [Notion Developers](https://www.notion.so/my-integrations)에서 새 Integration 생성
   - "Internal Integration" 선택
   - API 키 복사

2. **Notion 데이터베이스 생성**
   - Notion에서 새 페이지 생성
   - 데이터베이스(Table) 추가
   - 다음 속성 추가:
     - `Title` (제목, title)
     - `Category` (카테고리, select)
     - `Tags` (태그, multi_select)
     - `Published` (발행일, date)
     - `Status` (상태, select: 초안/발행됨)

3. **데이터베이스에 Integration 연결**
   - 데이터베이스 페이지 우측 상단 `...` 클릭
   - `Add connections` → 생성한 Integration 선택
   - 데이터베이스 ID 복사 (URL에서 확인 가능)

### 4. 환경 변수 설정

`.env.local` 파일을 생성하고 다음 값을 설정하세요.

```bash
NOTION_API_KEY=your_notion_api_key
NOTION_DATABASE_ID=your_database_id
```

### 5. 개발 서버 실행

```bash
npm run dev
# 또는
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 📁 프로젝트 구조

```
├── app/                      # Next.js App Router
│   ├── layout.tsx           # 루트 레이아웃
│   ├── page.tsx             # 홈 페이지
│   ├── recipe/              # 레시피 페이지
│   │   └── [id]/           # 레시피 상세 페이지
│   ├── category/            # 카테고리 페이지
│   │   └── [category]/     # 카테고리별 레시피 목록
│   └── globals.css          # 전역 스타일
├── components/              # 재사용 가능한 컴포넌트
│   ├── ui/                 # shadcn/ui 컴포넌트
│   ├── RecipeCard.tsx      # 레시피 카드
│   └── RecipeList.tsx      # 레시피 목록
├── lib/                     # 유틸리티 함수
│   ├── notion.ts           # Notion API 클라이언트
│   └── utils.ts            # 공통 유틸리티
├── types/                   # TypeScript 타입 정의
│   └── recipe.ts           # 레시피 타입
├── docs/                    # 문서
│   └── PRD.md              # 제품 요구사항 정의서
└── public/                  # 정적 파일
```

## 🛠 주요 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린트 검사
npm run lint
```

## 🎯 구현 로드맵

- [x] 프로젝트 초기 설정
- [x] PRD 문서 작성
- [ ] Notion API 연동
- [ ] 레시피 목록 페이지
- [ ] 레시피 상세 페이지
- [ ] 랜덤 레시피 추천 기능
- [ ] 카테고리별 필터링
- [ ] 스타일링 및 반응형 디자인
- [ ] Vercel 배포

## 📚 참고 문서

- [PRD (제품 요구사항 정의서)](./docs/PRD.md)
- [Notion API 문서](https://developers.notion.com/)
- [Next.js 문서](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com/)

## 🤝 기여하기

이 프로젝트는 개인 학습 프로젝트입니다.
이슈 및 개선 제안은 언제든 환영합니다!

## 📄 라이선스

MIT

# PRD: 내안의 레시피

## 1. 프로젝트 개요

### 1.1 프로젝트명
**내안의 레시피** (My Recipe Book)

### 1.2 프로젝트 목적
Notion을 CMS(Content Management System)로 활용하여 요리 레시피를 관리하고 공유하는 블로그 웹사이트를 구축합니다.

### 1.3 CMS로 Notion을 선택한 이유
- **편리한 콘텐츠 작성**: Notion의 직관적인 에디터로 레시피 작성 가능
- **자동 동기화**: Notion에서 글을 작성하거나 수정하면 자동으로 블로그에 반영
- **구조화된 데이터**: 데이터베이스 기능으로 레시피 정보를 체계적으로 관리
- **비용 효율적**: 별도의 CMS 구축 없이 무료로 사용 가능

---

## 2. 주요 기능

### 2.1 핵심 기능
1. **레시피 목록 조회**
   - Notion 데이터베이스에서 전체 레시피 목록 가져오기
   - 최근 발행된 레시피 우선 표시
   - 카테고리 및 태그별 필터링

2. **랜덤 레시피 추천**
   - 랜덤 선택 로직으로 "오늘의 추천 레시피" 기능
   - 새로고침 시 다른 레시피 표시

3. **레시피 상세 정보 표시**
   - 재료 목록
   - 조리 방법
   - 카테고리 및 태그
   - 발행일

### 2.2 부가 기능
- 반응형 디자인 (모바일, 태블릿, 데스크톱)
- SEO 최적화
- 이미지 최적화

---

## 3. 기술 스택

### 3.1 Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

### 3.2 CMS
- **Platform**: Notion
- **API Client**: @notionhq/client

### 3.3 Deployment
- **Platform**: Vercel
- **CI/CD**: Vercel 자동 배포

---

## 4. Notion 데이터베이스 구조

### 4.1 데이터베이스 속성

| 속성명 | 타입 | 설명 | 필수 |
|--------|------|------|------|
| Title | Title | 레시피 제목 | ✅ |
| Category | Select | 카테고리 (예: 한식, 양식, 중식, 일식, 디저트) | ✅ |
| Tags | Multi-select | 태그 (예: 간편식, 다이어트, 비건, 30분요리) | ❌ |
| Published | Date | 발행일 | ✅ |
| Status | Select | 상태 (초안, 발행됨) | ✅ |
| Content | Page Content | 본문 (재료, 조리법 등) | ✅ |

### 4.2 데이터베이스 예시

**레시피 제목**: 간단한 김치볶음밥
- **Category**: 한식
- **Tags**: 간편식, 30분요리
- **Published**: 2026-01-08
- **Status**: 발행됨
- **Content**:
  - 재료: 김치, 밥, 계란, 참기름, 김가루
  - 조리법: 1. 김치를 잘게 썬다. 2. 팬에 기름을 두르고...

---

## 5. 화면 구성

### 5.1 홈 페이지 (/)
- **헤더**: 로고, 네비게이션 메뉴
- **히어로 섹션**: 프로젝트 소개, "오늘의 추천 레시피"
- **최근 레시피 목록**: 카드 형식으로 최신 레시피 8개 표시
- **푸터**: 저작권 정보

### 5.2 레시피 상세 페이지 (/recipe/[id])
- **헤더**: 레시피 제목, 카테고리, 태그
- **본문**: Notion 페이지 콘텐츠 렌더링
- **메타 정보**: 발행일
- **관련 레시피**: 같은 카테고리의 다른 레시피 추천

### 5.3 카테고리 페이지 (/category/[category])
- **카테고리 제목**
- **해당 카테고리의 레시피 목록**: 그리드 레이아웃

---

## 6. MVP 범위

### 6.1 포함 기능
✅ Notion API 연동 및 데이터 조회
✅ 레시피 목록 페이지 (홈)
✅ 레시피 상세 페이지
✅ 랜덤 레시피 추천 기능
✅ 카테고리별 필터링
✅ 기본 스타일링 (Tailwind CSS + shadcn/ui)
✅ 반응형 디자인
✅ ISR (Incremental Static Regeneration) 적용

### 6.2 제외 기능 (향후 추가 가능)
❌ 검색 기능
❌ 댓글 시스템
❌ 좋아요/북마크 기능
❌ 사용자 인증
❌ 다국어 지원

---

## 7. 구현 단계

### Phase 1: 환경 설정 (1일차)
1. ✅ Next.js 프로젝트 초기화 (완료)
2. Notion API 패키지 설치
   ```bash
   npm install @notionhq/client
   ```
3. 환경 변수 설정 (.env.local)
   ```
   NOTION_API_KEY=
   NOTION_DATABASE_ID=
   ```
4. Tailwind CSS 및 shadcn/ui 설정

### Phase 2: Notion 데이터베이스 설정 (1일차)
1. Notion 워크스페이스에 데이터베이스 생성
2. 데이터베이스 속성 설정
3. 샘플 레시피 3~5개 작성
4. Notion API 키 발급 및 데이터베이스 연동

### Phase 3: API 및 데이터 레이어 구현 (2일차)
1. Notion API 클라이언트 설정
2. 레시피 목록 조회 함수 작성
3. 레시피 상세 조회 함수 작성
4. 랜덤 레시피 선택 로직 구현
5. 타입 정의 (TypeScript interfaces)

### Phase 4: 페이지 구현 (3~4일차)
1. 홈 페이지 레이아웃 구현
2. 레시피 카드 컴포넌트 작성
3. 레시피 목록 표시 (ISR 적용)
4. 레시피 상세 페이지 구현
5. Notion 블록 렌더링 (react-notion-x 또는 자체 구현)
6. 카테고리 페이지 구현

### Phase 5: 스타일링 및 최적화 (5일차)
1. shadcn/ui 컴포넌트 적용
2. 반응형 디자인 구현
3. 이미지 최적화 (Next.js Image)
4. SEO 메타 태그 추가
5. 성능 최적화 (코드 스플리팅, 레이지 로딩)

### Phase 6: 배포 및 테스트 (6일차)
1. Vercel 배포 설정
2. 환경 변수 설정 (Production)
3. 기능 테스트
4. 크로스 브라우저 테스트
5. 모바일 테스트

---

## 8. 성공 지표

### 8.1 기술적 지표
- ✅ Notion API 정상 연동
- ✅ 페이지 로딩 속도 < 3초
- ✅ Lighthouse 성능 점수 > 90
- ✅ 모바일 반응형 100% 지원

### 8.2 비즈니스 지표
- 콘텐츠 추가 시간 < 5분 (Notion에서 작성)
- 블로그 반영 시간 < 1분 (ISR revalidate)

---

## 9. 리스크 및 대응 방안

### 9.1 Notion API 제약
- **리스크**: API Rate Limit 제한
- **대응**: ISR을 활용한 캐싱, revalidate 시간 조정

### 9.2 Notion 블록 렌더링
- **리스크**: 복잡한 Notion 블록 렌더링 어려움
- **대응**: react-notion-x 라이브러리 활용 또는 기본 블록만 지원

### 9.3 이미지 처리
- **리스크**: Notion 이미지 URL 만료
- **대응**: 이미지 다운로드 후 재호스팅 또는 Notion signed URL 활용

---

## 10. 향후 확장 계획

1. **검색 기능**: Algolia 또는 Next.js API Route로 전체 검색 구현
2. **재료 기반 검색**: 냉장고에 있는 재료로 레시피 필터링
3. **좋아요/북마크**: 사용자 선호도 저장 (LocalStorage 또는 DB)
4. **댓글 시스템**: Disqus 또는 자체 댓글 기능
5. **RSS 피드**: 블로그 구독 기능
6. **다크 모드**: 테마 전환 기능
7. **조리 타이머**: 레시피별 타이머 기능

---

## 부록

### A. 참고 자료
- [Notion API 공식 문서](https://developers.notion.com/)
- [Next.js 공식 문서](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com/)

### B. 관련 링크
- GitHub Repository: TBD
- Production URL: TBD
- Notion Database: TBD

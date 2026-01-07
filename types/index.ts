/**
 * 공통 타입 정의
 */

// API 응답 타입 예시
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

// 페이지네이션 타입 예시
export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

// 사용자 타입 예시 (필요시 수정)
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

# API Catalog: User Authentication System

> **Purpose**: JWT 기반 사용자 인증 및 권한 관리 시스템
> **Tech Stack**: TypeScript, Node.js, PostgreSQL, JWT
> **Created**: 2025-01-18

## Overview

사용자 등록, 로그인, 토큰 기반 인증, 권한 검증을 제공하는 인증 시스템입니다.
JWT를 사용한 stateless 인증과 PostgreSQL 기반 사용자 관리를 지원합니다.

---

## Type Definitions

```typescript
type UserRole = 'admin' | 'moderator' | 'user' | 'guest'

interface User {
  id: string
  email: string
  name: string
  role: UserRole
  createdAt: Date
}

interface AuthToken {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

type AuthResult = { success: true; user: User; token: AuthToken } | { success: false; error: string }
```

---

## [Path]: `src/auth/register.ts`

> **Description**: 사용자 등록 및 계정 생성 로직

### Functions

- `register(email: string, password: string, name: string) -> Promise<User>`
  - 새로운 사용자 계정 생성 및 비밀번호 해싱
  - Throws: `EmailAlreadyExistsError`, `WeakPasswordError`

- `validateEmail(email: string) -> boolean`
  - 이메일 형식 유효성 검증 (RFC 5322 준수)

- `validatePassword(password: string) -> { valid: boolean; errors: string[] }`
  - 비밀번호 강도 검증 (최소 8자, 대소문자, 숫자, 특수문자)

- `hashPassword(password: string) -> Promise<string>`
  - bcrypt를 사용한 비밀번호 해싱 (salt rounds: 10)

---

## [Path]: `src/auth/login.ts`

> **Description**: 사용자 인증 및 토큰 발급

### Functions

- `login(email: string, password: string) -> Promise<AuthResult>`
  - 이메일/비밀번호 인증 및 JWT 토큰 발급
  - Requires: `validatePassword`, `generateTokens`
  - Throws: `InvalidCredentialsError`, `AccountLockedError`

- `logout(userId: string, token: string) -> Promise<boolean>`
  - 사용자 세션 종료 및 토큰 블랙리스트 등록

- `refreshAccessToken(refreshToken: string) -> Promise<string | null>`
  - Refresh 토큰을 사용하여 새로운 Access 토큰 발급
  - Throws: `InvalidTokenError`, `ExpiredTokenError`

---

## [Path]: `src/auth/token.ts`

> **Description**: JWT 토큰 생성 및 검증

### Functions

- `generateTokens(userId: string, role: UserRole) -> AuthToken`
  - Access 토큰 (15분) 및 Refresh 토큰 (7일) 생성

- `verifyToken(token: string) -> Promise<{ userId: string; role: UserRole } | null>`
  - JWT 토큰 서명 검증 및 페이로드 추출

- `decodeToken(token: string) -> object | null`
  - 토큰 검증 없이 페이로드만 디코드 (디버깅용)

- `isTokenBlacklisted(token: string) -> Promise<boolean>`
  - 토큰이 블랙리스트에 있는지 확인

- `blacklistToken(token: string, expiresAt: Date) -> Promise<void>`
  - 토큰을 블랙리스트에 추가 (로그아웃 시)

---

## [Path]: `src/auth/permissions.ts`

> **Description**: 역할 기반 권한 관리 (RBAC)

### Classes

- `class PermissionChecker`
  - `constructor(user: User) -> PermissionChecker`
    - 사용자 권한 체커 인스턴스 생성

  - `hasRole(role: UserRole) -> boolean`
    - 사용자가 특정 역할을 가지고 있는지 확인

  - `hasPermission(permission: string) -> boolean`
    - 사용자가 특정 권한을 가지고 있는지 확인 (예: 'user:delete')

  - `canAccess(resource: string, action: string) -> boolean`
    - 리소스에 대한 액세스 권한 확인 (예: canAccess('users', 'delete'))

### Functions

- `getRolePermissions(role: UserRole) -> string[]`
  - 역할에 할당된 모든 권한 목록 반환

---

## [Path]: `src/auth/middleware.ts`

> **Description**: Express 미들웨어 함수들

### Functions

- `authenticate(req: Request, res: Response, next: NextFunction) -> Promise<void>`
  - JWT 토큰 검증 미들웨어 (req.user에 사용자 정보 주입)
  - Requires: `verifyToken`

- `requireRole(role: UserRole) -> Middleware`
  - 특정 역할 요구 미들웨어 팩토리
  - Requires: `authenticate`

- `requirePermission(permission: string) -> Middleware`
  - 특정 권한 요구 미들웨어 팩토리
  - Requires: `authenticate`, `PermissionChecker`

---

## [Path]: `src/auth/user.ts`

> **Description**: 사용자 데이터 모델 및 CRUD 작업

### Classes

- `class UserRepository`
  - `findById(id: string) -> Promise<User | null>`
    - ID로 사용자 조회

  - `findByEmail(email: string) -> Promise<User | null>`
    - 이메일로 사용자 조회

  - `create(data: { email: string; passwordHash: string; name: string }) -> Promise<User>`
    - 새 사용자 생성

  - `update(id: string, data: Partial<User>) -> Promise<User>`
    - 사용자 정보 업데이트

  - `delete(id: string) -> Promise<boolean>`
    - 사용자 삭제 (soft delete)

  - `list(filters: { role?: UserRole; limit?: number; offset?: number }) -> Promise<User[]>`
    - 사용자 목록 조회 (페이징 지원)

### Functions

- `sanitizeUser(user: User) -> Omit<User, 'passwordHash'>`
  - 민감한 정보 제거 (API 응답용)

---

## [Path]: `src/auth/errors.ts`

> **Description**: 인증 관련 커스텀 에러 클래스

### Classes

- `class AuthError extends Error`
  - 모든 인증 에러의 기본 클래스

- `class InvalidCredentialsError extends AuthError`
  - 잘못된 로그인 정보

- `class EmailAlreadyExistsError extends AuthError`
  - 이미 존재하는 이메일

- `class WeakPasswordError extends AuthError`
  - 약한 비밀번호

- `class InvalidTokenError extends AuthError`
  - 유효하지 않은 토큰

- `class ExpiredTokenError extends AuthError`
  - 만료된 토큰

- `class PermissionDeniedError extends AuthError`
  - 권한 부족

---

## Integration Example

전체 인증 플로우:

```typescript
import { register, login, verifyToken, PermissionChecker } from './auth'

// 1. 사용자 등록
const newUser = await register('user@example.com', 'SecurePass123!', 'John Doe')
// → User { id: 'uuid', email: 'user@example.com', name: 'John Doe', role: 'user' }

// 2. 로그인
const authResult = await login('user@example.com', 'SecurePass123!')
if (authResult.success) {
  const { user, token } = authResult
  console.log('Access Token:', token.accessToken)
  // → { accessToken: 'eyJhbGc...', refreshToken: 'eyJhbGc...', expiresIn: 900 }
}

// 3. 토큰 검증
const payload = await verifyToken(authResult.token.accessToken)
// → { userId: 'uuid', role: 'user' }

// 4. 권한 확인
const checker = new PermissionChecker(newUser)
const canDelete = checker.canAccess('users', 'delete')
// → false (일반 사용자는 삭제 권한 없음)
```

미들웨어 사용 예시:

```typescript
import express from 'express'
import { authenticate, requireRole, requirePermission } from './auth/middleware'

const app = express()

// 모든 인증된 사용자만 접근 가능
app.get('/profile', authenticate, (req, res) => {
  res.json(req.user)
})

// Admin만 접근 가능
app.delete('/users/:id', authenticate, requireRole('admin'), (req, res) => {
  // 사용자 삭제 로직
})

// 특정 권한이 있는 사용자만 접근
app.post('/posts', authenticate, requirePermission('post:create'), (req, res) => {
  // 포스트 생성 로직
})
```

---

## Notes

### 보안 고려사항
- 비밀번호는 절대 평문으로 저장하지 않음 (bcrypt 해싱)
- JWT secret은 환경 변수로 관리 (`process.env.JWT_SECRET`)
- Refresh 토큰은 HttpOnly 쿠키로 전송 권장
- Rate limiting 구현 권장 (로그인 시도 제한)

### 성능 고려사항
- 토큰 블랙리스트는 Redis 사용 권장 (메모리 DB)
- 사용자 조회는 이메일 컬럼에 인덱스 필요
- JWT 검증은 캐싱으로 최적화 가능

### 확장성
- OAuth 2.0 제공자 추가 가능 (Google, GitHub 등)
- 2FA (Two-Factor Authentication) 추가 가능
- Session 기반 인증으로 전환 가능 (동일한 인터페이스 유지)

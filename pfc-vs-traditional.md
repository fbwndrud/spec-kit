# PFC-SDD vs Traditional SDD: 상세 비교

## Executive Summary

**PFC-SDD (Path-Function-Class Spec-Driven Development)**는 전통적인 SDD의 복잡성을 90% 줄이면서도 핵심 이점을 유지합니다.

| 측정 항목 | Traditional SDD | PFC-SDD | 개선율 |
|----------|-----------------|---------|--------|
| 문서 수 | 6-8개 | 1개 | **87% 감소** |
| 문서 분량 | 30-50 페이지 | 1-2 페이지 | **95% 감소** |
| 작성 시간 | 2-3시간 | 5-10분 | **95% 단축** |
| 학습 곡선 | 2-3일 | 30분 | **90% 단축** |
| 유지보수 노력 | 높음 | 최소 | **80% 감소** |

---

## 1. 문서 구조 비교

### Traditional SDD 디렉토리 구조

```
specs/001-user-auth/
├── spec.md                      # 8-12 페이지: 사용자 스토리, 요구사항
├── plan.md                      # 10-15 페이지: 구현 계획
├── research.md                  # 5-8 페이지: 기술 조사
├── data-model.md                # 3-5 페이지: 데이터 모델
├── quickstart.md                # 2-3 페이지: 검증 시나리오
├── contracts/
│   ├── endpoints.md             # 4-6 페이지: API 엔드포인트
│   └── schemas.md               # 3-4 페이지: 데이터 스키마
├── tasks.md                     # 5-7 페이지: 태스크 목록
├── checklists/
│   └── requirements.md          # 2-3 페이지: 품질 체크리스트
└── implementation-details/
    ├── auth-flow.md             # 3-5 페이지: 인증 플로우
    └── security.md              # 4-6 페이지: 보안 고려사항

총: 10-13개 파일, 49-74 페이지
```

### PFC-SDD 디렉토리 구조

```
specs/001-user-auth/
└── api-catalog.md               # 1-2 페이지: 모든 것

총: 1개 파일, 1-2 페이지
```

**차이점: 49-74 페이지 → 1-2 페이지 (95% 감소)**

---

## 2. 워크플로우 비교

### Traditional SDD 워크플로우

```
1. /speckit.constitution (헌법 작성)
   ↓ 30-60분
2. /speckit.specify (명세 작성)
   ↓ 30-45분
3. /speckit.clarify (명확화)
   ↓ 15-30분
4. spec.md 검토 및 체크리스트 확인
   ↓ 20-30분
5. /speckit.plan (구현 계획)
   ↓ 30-45분
6. plan.md, research.md, data-model.md 검토
   ↓ 30-45분
7. /speckit.tasks (태스크 분해)
   ↓ 15-20분
8. /speckit.analyze (일관성 검증)
   ↓ 10-15분
9. /speckit.implement (구현)
   ↓ 실제 개발 시간

총 준비 시간: 3시간 30분 - 4시간 30분
```

### PFC-SDD 워크플로우

```
1. API Catalog 작성 (함수 시그니처 나열)
   ↓ 5-10분
2. /speckit.build (바로 구현)
   ↓ 실제 개발 시간

총 준비 시간: 5-10분
```

**차이점: 3.5-4.5시간 → 5-10분 (95% 단축)**

---

## 3. 실제 예시 비교: 사용자 인증 시스템

### Traditional SDD: spec.md (일부)

```markdown
# Feature Specification: User Authentication

## 1. User Scenarios & Testing

### Priority 1: Basic Login Flow
**As a** registered user
**I want to** log in with my email and password
**So that** I can access protected resources

**Acceptance Criteria:**
- Given a valid email and password
- When I submit the login form
- Then I receive a JWT access token
- And the token expires in 15 minutes
- And I receive a refresh token that lasts 7 days

**Test Scenarios:**

#### TC-001: Successful Login
**Given:**
- User exists with email: user@example.com
- Password is: SecurePass123!
- Account is not locked

**When:**
- POST /api/auth/login
- Body: { "email": "user@example.com", "password": "SecurePass123!" }

**Then:**
- Response status: 200 OK
- Response body contains:
  - accessToken (JWT)
  - refreshToken (JWT)
  - expiresIn: 900
- Access token payload contains:
  - userId
  - role
  - iat (issued at)
  - exp (expiration)

#### TC-002: Invalid Credentials
...

### Priority 2: Token Refresh Flow
...

### Priority 3: Logout Flow
...

## 2. Functional Requirements

### FR-001: Email Validation
The system MUST validate email format according to RFC 5322 before attempting authentication.

**Validation Rules:**
- Must contain @ symbol
- Domain must have valid TLD
- No spaces allowed
- Maximum length: 254 characters

### FR-002: Password Security
The system MUST enforce password complexity requirements:
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

The system MUST hash passwords using bcrypt with salt rounds = 10.

### FR-003: Token Generation
...

### FR-004: Session Management
...

## 3. Key Entities

### User Entity
```typescript
interface User {
  id: string              // UUID v4
  email: string           // Unique, indexed
  passwordHash: string    // bcrypt hashed
  name: string
  role: UserRole          // 'admin' | 'user' | 'guest'
  createdAt: Date
  updatedAt: Date
  lastLoginAt: Date | null
}
```

### AuthToken Entity
...

## 4. Success Criteria

### Performance Metrics
- Login response time: < 200ms (p95)
- Token validation: < 50ms (p95)
- Password hashing: < 100ms (p95)

### Security Metrics
- Zero plaintext password storage
- All tokens signed with RS256
- Token rotation after 15 minutes
- Refresh tokens must be single-use

### Business Metrics
...

[계속... 총 8-12 페이지]
```

이것은 **spec.md 하나**에 불과합니다. 추가로 plan.md, research.md, data-model.md, contracts/endpoints.md, contracts/schemas.md, tasks.md, checklists/requirements.md, implementation-details/ 등이 필요합니다.

---

### PFC-SDD: api-catalog.md (전체)

```markdown
# API Catalog: User Authentication

> **Purpose**: JWT 기반 사용자 인증 및 권한 관리
> **Tech Stack**: TypeScript, Node.js, PostgreSQL, JWT

## Type Definitions

```typescript
type UserRole = 'admin' | 'user' | 'guest'
interface User { id: string; email: string; name: string; role: UserRole }
interface AuthToken { accessToken: string; refreshToken: string; expiresIn: number }
```

## [Path]: `src/auth/register.ts`

- `register(email: string, password: string, name: string) -> Promise<User>`
  - 사용자 등록 및 비밀번호 해싱
  - Throws: `EmailAlreadyExistsError`, `WeakPasswordError`

- `validateEmail(email: string) -> boolean`
  - 이메일 형식 검증 (RFC 5322)

- `validatePassword(password: string) -> { valid: boolean; errors: string[] }`
  - 비밀번호 강도 검증 (최소 8자, 대소문자, 숫자, 특수문자)

## [Path]: `src/auth/login.ts`

- `login(email: string, password: string) -> Promise<{ user: User; token: AuthToken }>`
  - 이메일/비밀번호 인증 및 JWT 발급

- `logout(userId: string, token: string) -> Promise<boolean>`
  - 세션 종료 및 토큰 블랙리스트 등록

- `refreshAccessToken(refreshToken: string) -> Promise<string>`
  - Refresh 토큰으로 새 Access 토큰 발급

## [Path]: `src/auth/token.ts`

- `generateTokens(userId: string, role: UserRole) -> AuthToken`
  - Access 토큰 (15분) 및 Refresh 토큰 (7일) 생성

- `verifyToken(token: string) -> Promise<{ userId: string; role: UserRole }>`
  - JWT 검증 및 페이로드 추출

## [Path]: `src/auth/middleware.ts`

- `authenticate(req, res, next) -> Promise<void>`
  - JWT 검증 미들웨어 (req.user 주입)

- `requireRole(role: UserRole) -> Middleware`
  - 특정 역할 요구 미들웨어

## Notes

- 비밀번호: bcrypt (salt rounds: 10)
- JWT secret: 환경 변수
- Refresh 토큰: HttpOnly 쿠키 권장
```

**이것이 전부입니다.** 1-2 페이지로 끝.

---

## 4. 정보 밀도 비교

### Traditional SDD: 정보 대 노이즈 비율

```
spec.md (12 페이지):
- 핵심 정보: 20% (사용자 스토리, 요구사항)
- 문맥/설명: 50% (Given/When/Then, 상세 설명)
- 템플릿/구조: 30% (섹션 헤더, 체크리스트)

plan.md (15 페이지):
- 핵심 정보: 30% (기술 스택, 아키텍처)
- 문맥/설명: 40% (rationale, 대안 분석)
- 템플릿/구조: 30%

총 정보량: ~27 페이지 중 핵심 정보는 약 7 페이지 (26%)
```

### PFC-SDD: 정보 대 노이즈 비율

```
api-catalog.md (1.5 페이지):
- 핵심 정보: 80% (함수 시그니처, I/O)
- 문맥/설명: 10% (한 줄 설명)
- 템플릿/구조: 10%

총 정보량: 1.5 페이지 중 핵심 정보는 약 1.2 페이지 (80%)
```

**핵심 정보 밀도: 26% → 80%**

---

## 5. AI 이해도 비교

### Traditional SDD: AI가 처리해야 하는 것

```python
# AI가 spec.md에서 추출해야 하는 정보
1. "Given a valid email and password"
   → email: string, password: string 파라미터 추론

2. "When I submit the login form"
   → HTTP POST 메서드 추론
   → /api/auth/login 엔드포인트 추론

3. "Then I receive a JWT access token"
   → 반환 타입에 accessToken: string 포함 추론

4. "And the token expires in 15 minutes"
   → expiresIn: 900 (seconds) 추론

총: 12 페이지 자연어 → 함수 시그니처 변환 필요
```

### PFC-SDD: AI가 받는 것

```typescript
// 이미 명시적인 시그니처
login(email: string, password: string) -> Promise<{ user: User; token: AuthToken }>

// 추론 필요 없음, 바로 구현 가능
```

**AI 해석 복잡도: 높음 → 없음**

---

## 6. 유지보수 시나리오 비교

### 시나리오: "Refresh 토큰 유효기간을 7일 → 30일로 변경"

#### Traditional SDD 수정 사항:

```
1. spec.md 업데이트:
   - "And I receive a refresh token that lasts 7 days"
   → "And I receive a refresh token that lasts 30 days"

2. plan.md 업데이트:
   - Token expiration section에서 7일 → 30일

3. research.md 확인:
   - 보안 영향 재검토 필요

4. implementation-details/security.md 업데이트:
   - 토큰 갱신 주기 문서 수정

5. tasks.md 업데이트:
   - 구현 태스크에 변경사항 반영

6. /speckit.analyze 재실행:
   - 문서 간 일관성 검증

총 시간: 20-30분
영향받는 파일: 5-6개
```

#### PFC-SDD 수정 사항:

```
1. api-catalog.md 주석 업데이트:
   - `generateTokens(userId: string, role: UserRole) -> AuthToken`
     - Access 토큰 (15분) 및 Refresh 토큰 (7일) 생성
   →
   - `generateTokens(userId: string, role: UserRole) -> AuthToken`
     - Access 토큰 (15분) 및 Refresh 토큰 (30일) 생성

총 시간: 30초
영향받는 파일: 1개
```

**유지보수 시간: 20-30분 → 30초 (97% 단축)**

---

## 7. 학습 곡선 비교

### Traditional SDD 학습 경로

```
Day 1: 개념 이해
- Spec-Driven Development 철학 (spec-driven.md, 60분)
- 헌법(Constitution) 개념 (30분)
- 9개 Articles 이해 (45분)

Day 2: 템플릿 학습
- spec-template.md 구조 (45분)
- plan-template.md 구조 (60분)
- tasks-template.md 구조 (30분)

Day 3: 명령어 실습
- /speckit.specify 연습 (60분)
- /speckit.plan 연습 (60분)
- /speckit.tasks 연습 (30분)
- /speckit.implement 연습 (60분)

총: 8-10시간 학습
```

### PFC-SDD 학습 경로

```
30분 세션:
- API Catalog 개념 (5분)
- 템플릿 구조 (10분)
- 예시 1개 읽기 (10분)
- 직접 작성해보기 (5분)

총: 30분 학습
```

**학습 시간: 8-10시간 → 30분 (95% 단축)**

---

## 8. 협업 시나리오 비교

### 시나리오: 3명의 개발자가 User Auth 기능 병렬 작업

#### Traditional SDD:

```
개발자 A: spec.md, plan.md 검토 (30분)
         → register 함수 구현 (2시간)

개발자 B: spec.md, plan.md, data-model.md 검토 (40분)
         → login 함수 구현 (2시간)

개발자 C: spec.md, plan.md, contracts/endpoints.md 검토 (45분)
         → token 함수 구현 (2시간)

병합 시 충돌:
- plan.md에서 각자 다른 부분 수정 → 수동 병합 필요 (20분)
- tasks.md 상태 불일치 → 조정 필요 (15분)

총 오버헤드: 각 개발자 30-45분 + 병합 35분 = 약 2시간
```

#### PFC-SDD:

```
개발자 A: api-catalog.md 확인 (2분)
         → register 함수 구현 (2시간)

개발자 B: api-catalog.md 확인 (2분)
         → login 함수 구현 (2시간)

개발자 C: api-catalog.md 확인 (2분)
         → token 함수 구현 (2시간)

병합 시 충돌:
- api-catalog.md는 읽기만 함 → 충돌 없음

총 오버헤드: 각 개발자 2분 = 6분
```

**협업 오버헤드: 2시간 → 6분 (95% 감소)**

---

## 9. 적합성 매트릭스

| 프로젝트 특성 | Traditional SDD | PFC-SDD | 권장 |
|--------------|-----------------|---------|------|
| **프로젝트 크기** |
| 소규모 (< 10 함수) | 과도함 ⚠️ | 완벽 ✅ | PFC-SDD |
| 중규모 (10-50 함수) | 적합 ✅ | 적합 ✅ | PFC-SDD (빠름) |
| 대규모 (50+ 함수) | 적합 ✅ | 적합 ✅ | 상황에 따라 |
| **복잡도** |
| 단순 CRUD | 과도함 ⚠️ | 완벽 ✅ | PFC-SDD |
| 비즈니스 로직 중간 | 적합 ✅ | 적합 ✅ | PFC-SDD |
| 복잡한 워크플로우 | 완벽 ✅ | 부족 ⚠️ | Traditional |
| **산업** |
| 스타트업 | 과도함 ⚠️ | 완벽 ✅ | PFC-SDD |
| 일반 기업 | 적합 ✅ | 적합 ✅ | PFC-SDD |
| 금융/의료 (규제) | 완벽 ✅ | 부족 ⚠️ | Traditional |
| **팀 크기** |
| 1-2명 | 과도함 ⚠️ | 완벽 ✅ | PFC-SDD |
| 3-10명 | 적합 ✅ | 적합 ✅ | PFC-SDD |
| 10+명 | 완벽 ✅ | 적합 ✅ | Traditional |
| **개발 속도** |
| 빠른 프로토타입 | 느림 ⚠️ | 완벽 ✅ | PFC-SDD |
| 반복 개발 | 적합 ✅ | 완벽 ✅ | PFC-SDD |
| 장기 프로젝트 | 완벽 ✅ | 적합 ✅ | Traditional |

---

## 10. ROI 분석

### 초기 투자

| 항목 | Traditional SDD | PFC-SDD |
|------|-----------------|---------|
| 학습 시간 | 8-10시간 | 30분 |
| 첫 기능 문서화 | 3-4시간 | 5-10분 |
| 팀 온보딩 | 2일/인 | 1시간/인 |
| **총 초기 투자** | **~3일** | **~2시간** |

### 지속적인 비용 (기능당)

| 항목 | Traditional SDD | PFC-SDD | 절감 |
|------|-----------------|---------|------|
| 문서 작성 | 2-3시간 | 5-10분 | 95% |
| 문서 검토 | 1-2시간 | 2-5분 | 97% |
| 문서 업데이트 | 30-45분 | 1-2분 | 97% |
| 일관성 검증 | 15-20분 | 불필요 | 100% |
| **기능당 총 비용** | **4-6시간** | **10-20분** | **95%** |

### 연간 ROI (10개 기능 기준)

```
Traditional SDD:
- 초기 투자: 3일 (24시간)
- 10개 기능: 10 × 5시간 = 50시간
- 총: 74시간

PFC-SDD:
- 초기 투자: 2시간
- 10개 기능: 10 × 15분 = 2.5시간
- 총: 4.5시간

절감: 74 - 4.5 = 69.5시간 (94% 절감)

연봉 $100k 개발자 기준:
- 시간당 비용: $50
- 연간 절감: $3,475
```

---

## 11. 마이그레이션 가이드

### Traditional SDD → PFC-SDD

기존 Traditional SDD 프로젝트를 PFC-SDD로 마이그레이션:

#### 자동 추출 (권장)

```bash
# 기존 spec 파일들에서 API 추출
/speckit.extract specs/001-user-auth/

# AI가 자동으로:
# - plan.md의 구현 계획 분석
# - contracts/의 API 명세 읽기
# - data-model.md의 클래스 구조 파악
# → api-catalog.md 생성
```

#### 수동 추출

1. **contracts/endpoints.md에서 API 추출**
   ```markdown
   POST /api/auth/login
   Request: { email: string, password: string }
   Response: { user: User, token: AuthToken }

   →

   `login(email: string, password: string) -> Promise<{ user: User; token: AuthToken }>`
   ```

2. **data-model.md에서 클래스 추출**
   ```markdown
   ### User Entity
   - id: string
   - email: string
   - name: string

   →

   class User
     - constructor(id: string, email: string, name: string)
   ```

3. **기존 문서 아카이브**
   ```bash
   mkdir specs/001-user-auth/archive
   mv specs/001-user-auth/{spec,plan,research,data-model,tasks}.md archive/
   ```

---

## 12. 결론

### PFC-SDD를 선택해야 하는 경우

✅ **다음 경우 PFC-SDD 강력 권장:**
- 빠른 개발 속도가 중요
- 팀 규모 3-10명
- API 중심 프로젝트
- 자주 변경되는 요구사항
- 스타트업/애자일 환경

### Traditional SDD를 선택해야 하는 경우

✅ **다음 경우 Traditional SDD 권장:**
- 규제 산업 (금융, 의료, 항공)
- 복잡한 비즈니스 로직 (다단계 워크플로우)
- 대규모 팀 (10+ 개발자)
- 장기 프로젝트 (5년+)
- 상세한 문서화 요구사항

### 하이브리드 접근

💡 **최적의 방법:**
1. 프로토타입: PFC-SDD로 빠르게 시작
2. 검증 후: 필요하면 Traditional SDD로 확장
3. 안정화: 핵심 기능은 Traditional, 주변 기능은 PFC-SDD

---

## 최종 요약

| 측면 | Traditional SDD | PFC-SDD | 승자 |
|------|-----------------|---------|------|
| 학습 곡선 | 8-10시간 | 30분 | 🏆 PFC-SDD |
| 문서 작성 시간 | 2-3시간 | 5-10분 | 🏆 PFC-SDD |
| 문서 분량 | 30-50 페이지 | 1-2 페이지 | 🏆 PFC-SDD |
| 유지보수 노력 | 높음 | 낮음 | 🏆 PFC-SDD |
| 협업 용이성 | 중간 | 높음 | 🏆 PFC-SDD |
| 규제 준수 | 높음 | 낮음 | 🏆 Traditional |
| 복잡한 로직 | 높음 | 중간 | 🏆 Traditional |
| AI 이해도 | 중간 | 높음 | 🏆 PFC-SDD |
| 정보 밀도 | 26% | 80% | 🏆 PFC-SDD |
| ROI (1년) | 기준 | +94% 시간 절감 | 🏆 PFC-SDD |

**결론: 대부분의 경우 PFC-SDD가 더 나은 선택입니다.**

**예외: 규제 산업이나 극도로 복잡한 비즈니스 로직의 경우 Traditional SDD를 사용하세요.**

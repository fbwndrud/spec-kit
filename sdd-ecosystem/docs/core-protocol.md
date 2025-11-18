# Pillar A: S-SDD Core Protocol

**표준 규약 - The Law**

> 팀 전체가 따를 '법전'이다. IDE 차이와 공통 모듈의 모호함을 제거한다.

## 1. 디렉토리 구조 표준

### 1.1 Top-Level Structure

```
project-root/
├── app/                    # 🎯 Orchestrators (라우팅, 페이지, 조립)
│   ├── routes/
│   ├── pages/
│   └── layouts/
├── domains/                # 💼 Business Logic (도메인별 격리)
│   ├── user/
│   ├── order/
│   └── payment/
└── shared/                 # 🔧 Cross-Cutting Concerns
    ├── ui/                 # 순수 디자인 컴포넌트 (Atomic)
    ├── lib/                # 순수 유틸리티 (Date, Math)
    └── api/                # API 클라이언트 설정
```

### 1.2 Layer Responsibilities

#### `app/` - Application Layer (Logic 금지)

**역할**: 라우팅, 페이지 조립, 레이아웃 관리

**허용**:
- 라우팅 정의
- 페이지 컴포넌트 조립
- 레이아웃 구성
- 도메인 로직 호출 (orchestration)

**금지**:
- 비즈니스 로직 작성
- 직접적인 데이터 변환
- 복잡한 상태 관리

**예시**:
```typescript
// ✅ Good: app/pages/user-profile.page.tsx
import { UserProfile } from '@/domains/user/profile.ui';
import { getUserProfile } from '@/domains/user/profile.logic';

export function UserProfilePage() {
  const user = getUserProfile();
  return <UserProfile user={user} />;
}

// ❌ Bad: Business logic in app layer
export function UserProfilePage() {
  const user = api.getUser();
  const formattedName = user.firstName + ' ' + user.lastName; // ❌ Logic!
  return <div>{formattedName}</div>;
}
```

#### `domains/` - Domain Layer (비즈니스 핵심)

**역할**: 비즈니스 로직, 도메인 모델, 비즈니스 규칙

**허용**:
- 순수 함수로 작성된 비즈니스 로직
- 도메인 타입 및 인터페이스 정의
- 도메인별 UI 컴포넌트
- 도메인 특화 유틸리티

**금지**:
- 다른 도메인 직접 import (shared를 통한 간접 참조만 허용)
- 전역 상태 직접 접근
- 라우팅 로직

**구조**:
```
domains/user/
├── profile/
│   ├── profile.spec.ts      # 타입 정의
│   ├── profile.logic.ts     # 비즈니스 로직
│   ├── profile.ui.tsx       # UI 컴포넌트
│   └── profile.test.ts      # 테스트
├── authentication/
│   ├── authentication.spec.ts
│   ├── authentication.logic.ts
│   └── authentication.ui.tsx
└── index.ts                 # Public API
```

**예시**:
```typescript
// ✅ Good: domains/user/profile.logic.ts
import type { User, UserProfile } from './profile.spec';

export function formatUserName(user: User): string {
  return `${user.firstName} ${user.lastName}`;
}

export function calculateUserAge(birthDate: Date): number {
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  return age;
}
```

#### `shared/` - Shared Layer (공통 모듈)

**역할**: 도메인에 독립적인 공통 기능

**하위 구조**:

##### `shared/ui/` - UI Components

순수 디자인 컴포넌트 (비즈니스 로직 없음)

```typescript
// ✅ Good: shared/ui/button/button.ui.tsx
export function Button({ children, onClick, variant }) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>
      {children}
    </button>
  );
}

// ❌ Bad: Business logic in shared UI
export function SaveButton({ userData }) {
  const handleSave = () => {
    validateUser(userData); // ❌ Business logic!
    saveToDatabase(userData);
  };
  return <button onClick={handleSave}>Save</button>;
}
```

##### `shared/lib/` - Utilities

순수 유틸리티 함수 (도메인 독립적)

```typescript
// ✅ Good: shared/lib/date/format-date.ts
export function formatDate(date: Date, format: string): string {
  // 순수한 날짜 포맷팅 로직
}

// ✅ Good: shared/lib/math/calculate.ts
export function calculatePercentage(value: number, total: number): number {
  return (value / total) * 100;
}
```

##### `shared/api/` - API Client

API 클라이언트 설정 및 기본 요청 함수

```typescript
// ✅ Good: shared/api/client.ts
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: process.env.API_BASE_URL,
  timeout: 10000,
});
```

## 2. 파일 네이밍 규칙

### 2.1 Naming Convention

**형식**: `feature-name.{role}.{ext}`

**Role 타입**:
- `.spec.ts` - 타입 정의 (Type/Interface)
- `.logic.ts` - 비즈니스 로직 (순수 함수)
- `.ui.tsx` - UI 컴포넌트 (React/Vue)
- `.page.tsx` - 페이지 컴포넌트 (조립)
- `.flow.ts` - 복잡한 플로우 (상태 머신, 워크플로우)
- `.test.ts` - 테스트 파일

### 2.2 Examples

```
domains/order/
├── order-creation.spec.ts        # 주문 생성 타입
├── order-creation.logic.ts       # 주문 생성 로직
├── order-creation.ui.tsx         # 주문 생성 UI
├── order-validation.spec.ts      # 주문 검증 타입
├── order-validation.logic.ts     # 주문 검증 로직
└── order-payment.flow.ts         # 결제 플로우
```

### 2.3 File Nesting (IDE 설정과 연동)

파일들은 IDE에서 자동으로 그룹화됩니다:

```
order-creation.spec.ts
├── order-creation.logic.ts
├── order-creation.ui.tsx
└── order-creation.test.ts
```

## 3. IDE 중립 전략

### 3.1 VS Code (Primary)

**설정 파일**: `.vscode/settings.json`

```json
{
  "explorer.fileNesting.enabled": true,
  "explorer.fileNesting.expand": false,
  "explorer.fileNesting.patterns": {
    "*.spec.ts": "$(capture).logic.ts, $(capture).ui.tsx, $(capture).page.tsx, $(capture).flow.ts, $(capture).test.ts",
    "*.spec.tsx": "$(capture).logic.ts, $(capture).ui.tsx, $(capture).page.tsx, $(capture).flow.ts, $(capture).test.tsx"
  }
}
```

### 3.2 JetBrains (IntelliJ/WebStorm)

**설정 파일**: `.idea/fileNesting.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project version="4">
  <component name="ProjectViewFileNestingService">
    <option name="rules">
      <list>
        <option value=".spec.ts:.logic.ts; .ui.tsx; .page.tsx; .flow.ts; .test.ts" />
        <option value=".spec.tsx:.logic.ts; .ui.tsx; .page.tsx; .flow.ts; .test.tsx" />
      </list>
    </option>
  </component>
</project>
```

### 3.3 Culture Rule

**권장**: VS Code 사용으로 100% 효율

**지원**: JetBrains 제품군도 공식 지원 (설정 파일 제공)

## 4. 계층 간 의존성 규칙

### 4.1 Dependency Flow

```
app/
  ↓
domains/
  ↓
shared/
```

**규칙**:
1. `app/` → `domains/`, `shared/` 의존 가능
2. `domains/` → `shared/` 의존 가능
3. `domains/` → `domains/` 의존 **금지** (순환 참조 방지)
4. `shared/` → 어디에도 의존하지 않음 (순수 유틸리티)

### 4.2 Import 예시

```typescript
// ✅ Good: app에서 domains 사용
// app/pages/user-dashboard.page.tsx
import { UserProfile } from '@/domains/user/profile.ui';
import { getUserStats } from '@/domains/user/stats.logic';

// ✅ Good: domains에서 shared 사용
// domains/user/profile.logic.ts
import { formatDate } from '@/shared/lib/date/format-date';

// ❌ Bad: domains 간 직접 참조
// domains/order/order-creation.logic.ts
import { getUserProfile } from '@/domains/user/profile.logic'; // ❌ 금지!

// ✅ Good: shared를 통한 간접 참조
// domains/order/order-creation.logic.ts
import { fetchUserProfile } from '@/shared/api/user-api';
```

## 5. 타입 우선 개발 (Type-First)

### 5.1 Workflow

1. **먼저 `.spec.ts` 작성** (인터페이스 정의)
2. **그 다음 `.logic.ts` 작성** (비즈니스 로직)
3. **마지막으로 `.ui.tsx` 작성** (UI 구현)

### 5.2 Example

```typescript
// Step 1: user-profile.spec.ts (Contract)
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: Date;
}

export interface UserProfileViewModel {
  fullName: string;
  age: number;
  email: string;
}

// Step 2: user-profile.logic.ts (Implementation)
import type { User, UserProfileViewModel } from './user-profile.spec';

export function transformToViewModel(user: User): UserProfileViewModel {
  return {
    fullName: `${user.firstName} ${user.lastName}`,
    age: calculateAge(user.birthDate),
    email: user.email,
  };
}

// Step 3: user-profile.ui.tsx (Presentation)
import type { UserProfileViewModel } from './user-profile.spec';

export function UserProfileCard({ profile }: { profile: UserProfileViewModel }) {
  return (
    <div>
      <h2>{profile.fullName}</h2>
      <p>Age: {profile.age}</p>
      <p>Email: {profile.email}</p>
    </div>
  );
}
```

## 6. 모범 사례 (Best Practices)

### 6.1 순수 함수 원칙

```typescript
// ✅ Good: Pure function
export function calculateDiscount(price: number, discountRate: number): number {
  return price * (1 - discountRate);
}

// ❌ Bad: Side effects
let totalDiscount = 0;
export function calculateDiscount(price: number, discountRate: number): number {
  totalDiscount += price * discountRate; // ❌ Side effect!
  return price * (1 - discountRate);
}
```

### 6.2 단일 책임 원칙

```typescript
// ✅ Good: Single responsibility
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function sendEmail(to: string, subject: string, body: string): Promise<void> {
  // 이메일 전송 로직
}

// ❌ Bad: Multiple responsibilities
export function validateAndSendEmail(email: string, subject: string, body: string) {
  if (!validateEmail(email)) throw new Error('Invalid email');
  sendEmail(email, subject, body); // ❌ 검증과 전송을 하나의 함수에서!
}
```

### 6.3 명확한 입출력

```typescript
// ✅ Good: Clear input/output
export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency,
  }).format(amount);
}

// ❌ Bad: Unclear output
export function formatCurrency(amount: number) {
  return amount.toFixed(2); // ❌ 통화 기호 없음, 로케일 없음
}
```

## 7. 검증 및 강제 (Validation & Enforcement)

### 7.1 ESLint Rules

```javascript
// .eslintrc.js
module.exports = {
  rules: {
    // domains/ 내에서 다른 domains/ import 금지
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: ['@/domains/*'],
            message: 'Domains should not import from other domains. Use shared/ instead.',
          },
        ],
      },
    ],
  },
};
```

### 7.2 sdd check (CLI)

```bash
# 아키텍처 위반 검사
sdd check

# Output:
# ❌ domains/order/order.logic.ts
#    → Imports from domains/user (violation: cross-domain import)
#
# ❌ app/pages/dashboard.page.tsx
#    → Contains business logic (violation: logic in app layer)
```

## 8. 마이그레이션 가이드

### 8.1 기존 프로젝트 적용

1. **Phase 1**: 새로운 기능부터 S-SDD 구조 적용
2. **Phase 2**: 기존 코드 점진적 리팩토링
3. **Phase 3**: 전체 프로젝트 S-SDD 전환

### 8.2 점진적 도입

```bash
# Step 1: 프로젝트 구조 생성
sdd init --migrate

# Step 2: 기존 코드 분석
sdd analyze --report migration-plan.md

# Step 3: 인터랙티브 마이그레이션
sdd sync --interactive
```

## Summary

S-SDD Core Protocol은:

1. **명확한 계층 구조** (`app/`, `domains/`, `shared/`)
2. **일관된 네이밍** (`feature.{role}.ext`)
3. **IDE 중립** (VS Code + JetBrains)
4. **타입 우선** (Spec → Logic → UI)
5. **도구 강제** (sdd check, ESLint)

이를 통해 **"코드가 있는 위치가 곧 명세"**라는 비전을 실현합니다.

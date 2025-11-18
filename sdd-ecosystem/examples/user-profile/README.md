# User Profile Example

S-SDD 프로젝트의 실제 예제입니다.

## Structure

```
user-profile/
├── domains/user/profile/
│   ├── profile.spec.ts      # Type definitions
│   ├── profile.logic.ts     # Business logic
│   ├── profile.ui.tsx       # UI components
│   ├── profile.test.ts      # Tests
│   └── index.ts             # Public API
└── app/pages/
    └── user-profile.page.tsx  # Page orchestration
```

## Key Concepts Demonstrated

1. **Type-First Development**: `profile.spec.ts` 먼저 정의
2. **Pure Functions**: `profile.logic.ts`의 모든 함수는 순수 함수
3. **Layer Separation**: app/는 조립만, 로직은 domains/에
4. **Clear Dependencies**: 명확한 import 구조

## Running the Example

```bash
cd examples/user-profile
npm install
npm run dev
```

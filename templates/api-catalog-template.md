# API Catalog: [Feature Name]

> **Purpose**: [한 문장으로 이 기능이 무엇을 하는지 설명]
> **Tech Stack**: [언어/프레임워크, 예: TypeScript, Python, Go]
> **Created**: [날짜]

## Overview

[2-3 문장으로 전체 기능 개요 설명]

---

## Type Definitions (Optional)

복잡한 타입이나 공통 인터페이스를 정의합니다.

```typescript
// 예시
type UserRole = 'admin' | 'user' | 'guest'
type Result<T> = { success: true; data: T } | { success: false; error: string }
```

---

## [Path]: `src/module/file.ext`

> **Description**: [이 파일의 역할을 한 문장으로]

### Functions

- `functionName(param1: Type1, param2: Type2) -> ReturnType`
  - [함수가 무엇을 하는지 한 줄로 설명]
  - [Optional] Requires: `otherFunction` [의존하는 다른 함수]
  - [Optional] Throws: `ErrorType` [발생 가능한 에러]

- `anotherFunction(param: Type) -> Promise<ReturnType>`
  - [비동기 함수 설명]

### Classes

- `class ClassName`
  - `constructor(param1: Type1, param2: Type2) -> ClassName`
    - [생성자 설명]
  - `methodName(param: Type) -> ReturnType`
    - [메서드 설명]
  - `static staticMethod(param: Type) -> ReturnType`
    - [정적 메서드 설명]

### Constants/Exports

- `export const CONSTANT_NAME: Type = value`
  - [상수 설명]

---

## [Path]: `src/another-module/file.ext`

[위와 동일한 형식으로 반복]

---

## Integration Example

[Optional] 주요 함수들을 조합한 실제 사용 예시:

```typescript
// 예시: 사용자 생성 및 인증 플로우
const user = await createUser(email, password)
const token = await login(email, password)
const isValid = await validateToken(token)
```

---

## Notes

- [구현 시 주의사항이나 특별한 요구사항]
- [성능 고려사항]
- [보안 고려사항]

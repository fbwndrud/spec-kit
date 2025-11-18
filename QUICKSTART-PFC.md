# PFC-SDD 빠른 시작 가이드 (5분)

**Path-Function-Class Spec-Driven Development**를 5분 안에 시작하세요!

---

## 1단계: 개념 이해 (1분)

**핵심 아이디어:**
```
폴더 경로 + 함수/클래스 이름 + Input → Output = 실행 가능한 명세
```

**필요한 것:**
- 📁 파일 경로
- 🔧 함수/클래스 이름
- ⚡ Input 파라미터 (타입 포함)
- ⚡ Output 리턴 타입
- 📝 한 줄 설명

**이것만으로 AI가 전체 코드를 생성할 수 있습니다!**

---

## 2단계: 템플릿 복사 (30초)

```bash
# 템플릿 복사
cp templates/api-catalog-template.md my-feature/api-catalog.md
```

또는 빈 파일에 이 구조를 복사:

```markdown
# API Catalog: [Feature Name]

## [Path]: `src/module/file.ext`

### Functions

- `functionName(param: Type) -> ReturnType`
  - 한 줄 설명

### Classes

- `class ClassName`
  - `method(param: Type) -> ReturnType`
    - 메서드 설명
```

---

## 3단계: 함수/클래스 나열 (3분)

### 예시: TODO 앱

```markdown
# API Catalog: TODO Application

> **Purpose**: 간단한 할일 관리 앱
> **Tech Stack**: TypeScript, React, localStorage

## [Path]: `src/todo/storage.ts`

- `saveTodos(todos: Todo[]) -> void`
  - localStorage에 할일 목록 저장

- `loadTodos() -> Todo[]`
  - localStorage에서 할일 목록 불러오기

- `clearTodos() -> void`
  - 모든 할일 삭제

## [Path]: `src/todo/manager.ts`

- `class TodoManager`
  - `addTodo(text: string) -> Todo`
    - 새 할일 추가
  - `toggleTodo(id: string) -> void`
    - 할일 완료/미완료 토글
  - `deleteTodo(id: string) -> void`
    - 할일 삭제
  - `getTodos() -> Todo[]`
    - 모든 할일 조회

## Type Definitions

```typescript
interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: Date
}
```
```

**완성! 이제 구현할 준비가 되었습니다.**

---

## 4단계: AI로 구현 (즉시)

```bash
# AI에게 전달
/speckit.build api-catalog.md

# 또는 수동으로:
# "api-catalog.md의 모든 함수와 클래스를 구현해줘"
```

AI가:
1. 모든 함수 구현 ✅
2. 테스트 생성 ✅
3. 통합 코드 생성 ✅

---

## 실전 예시

### 사용자 인증 (2분 작성)

```markdown
# API Catalog: User Auth

## [Path]: `src/auth.ts`

- `login(email: string, password: string) -> Promise<User | null>`
  - 로그인

- `logout(userId: string) -> Promise<void>`
  - 로그아웃

- `isAuthenticated(token: string) -> Promise<boolean>`
  - 토큰 검증
```

### E-commerce 장바구니 (3분 작성)

```markdown
# API Catalog: Shopping Cart

## [Path]: `src/cart.ts`

- `class Cart`
  - `addItem(productId: string, quantity: number) -> void`
    - 상품 추가
  - `removeItem(productId: string) -> void`
    - 상품 제거
  - `getTotal() -> number`
    - 총액 계산
  - `checkout() -> Promise<Order>`
    - 주문 생성
```

---

## 체크리스트

구현 전 확인:

- [ ] 모든 함수가 명확한 Input → Output을 가지고 있나요?
- [ ] 타입이 명시되어 있나요?
- [ ] 한 줄 설명이 이해하기 쉬운가요?
- [ ] 파일 경로가 논리적인가요?

---

## 다음 단계

### 더 많은 예시 보기

- [User Authentication (TypeScript)](./examples/simple-auth/api-catalog.md)
- [E-commerce API (Python)](./examples/ecommerce-api/api-catalog.md)

### 고급 기능

1. **에러 명시**
   ```markdown
   - `login(email, password) -> Promise<User>`
     - Throws: `InvalidCredentialsError`, `UserNotFoundError`
   ```

2. **의존성 명시**
   ```markdown
   - `createOrder(userId, items) -> Promise<Order>`
     - Requires: `validateUser`, `checkInventory`
   ```

3. **복잡한 타입**
   ```markdown
   ## Type Definitions
   ```typescript
   type Result<T> = { success: true; data: T } | { success: false; error: string }
   ```
   ```

### 전체 방법론 이해

- [Simplified SDD 문서](./simplified-sdd.md)
- [Traditional vs PFC-SDD 비교](./pfc-vs-traditional.md)

---

## 자주 묻는 질문

**Q: 함수 구현 로직도 써야 하나요?**
A: 아니요! 함수 시그니처만 쓰면 AI가 구현합니다.

**Q: 테스트는 어떻게 하나요?**
A: AI가 함수 시그니처를 보고 자동으로 테스트를 생성합니다.

**Q: 복잡한 비즈니스 로직은요?**
A: 주석이나 "Notes" 섹션에 추가 설명을 넣으세요.

**Q: 기존 코드베이스에도 사용할 수 있나요?**
A: 네! 기존 코드에서 함수 시그니처를 추출하면 됩니다.

---

## 요약

1. ✅ **개념 이해**: Path + Function + I/O = Spec
2. ✅ **템플릿 복사**: api-catalog-template.md
3. ✅ **함수 나열**: 3-5분만 투자
4. ✅ **AI 구현**: /speckit.build

**총 시간: 5-10분으로 전체 기능 명세 완성!**

**지금 바로 시작하세요! 🚀**

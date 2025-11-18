# Simplified Spec-Driven Development (PFC-SDD)

## 철학: Path + Function/Class = All You Need

기존 SDD는 강력하지만 복잡합니다. 6-8개의 문서, 1,400줄 이상의 템플릿, 다단계 검증 프로세스가 필요합니다.

**PFC-SDD는 이 모든 것을 단순화합니다.**

핵심 아이디어: **폴더 경로, 함수/클래스 이름, Input/Output만 문서화하면, AI가 이를 조합하여 빠르게 개발할 수 있습니다.**

## 왜 단순화가 필요한가?

### 기존 SDD의 복잡성

```
specs/001-feature/
├── spec.md                    # 요구사항 (5-10 페이지)
├── plan.md                    # 구현 계획 (10-15 페이지)
├── research.md                # 기술 조사 (5-8 페이지)
├── data-model.md              # 데이터 모델 (3-5 페이지)
├── contracts/
│   ├── endpoints.md           # API 명세
│   └── schemas.md             # 스키마
├── tasks.md                   # 태스크 목록
├── checklists/
│   └── requirements.md        # 체크리스트
└── implementation-details/    # 구현 세부사항
```

**총 문서 분량: 30-50 페이지**

### PFC-SDD의 단순성

```
specs/001-feature/
└── api-catalog.md             # 함수/클래스 카탈로그 (1-2 페이지)
```

**총 문서 분량: 1-2 페이지**

## 핵심 개념: API Catalog

모든 기능은 결국 **함수 호출의 조합**입니다. 따라서:

1. **각 파일의 경로**를 명시
2. **함수/클래스 이름**과 **Input → Output**만 정의
3. **한 줄 설명**으로 의도 전달

AI는 이 정보만으로:
- 함수 구현 생성
- 테스트 작성
- 통합 코드 생성
- 의존성 파악

## 템플릿 구조

### 기본 형식

```markdown
# API Catalog: [Feature Name]

## [Path]: `src/module/file.ts`

### Functions

- `functionName(param1: Type1, param2: Type2) -> ReturnType`
  - 한 줄 설명

### Classes

- `class ClassName`
  - `constructor(param1: Type1) -> ClassName`
    - 생성자 설명
  - `methodName(param1: Type1) -> ReturnType`
    - 메서드 설명
```

### 실제 예시

```markdown
# API Catalog: User Authentication

## [Path]: `src/auth/login.ts`

### Functions

- `login(email: string, password: string) -> Promise<User | null>`
  - 이메일과 비밀번호로 사용자 인증

- `logout(userId: string) -> Promise<boolean>`
  - 사용자 세션 종료

- `refreshToken(token: string) -> Promise<string | null>`
  - JWT 토큰 갱신

## [Path]: `src/auth/validate.ts`

### Functions

- `validateToken(token: string) -> Promise<boolean>`
  - JWT 토큰 유효성 검증

- `validateEmail(email: string) -> boolean`
  - 이메일 형식 검증

## [Path]: `src/auth/user.ts`

### Classes

- `class User`
  - `constructor(id: string, email: string, name: string) -> User`
    - 사용자 객체 생성
  - `hasPermission(permission: string) -> boolean`
    - 권한 확인
  - `toJSON() -> object`
    - JSON 직렬화
```

## 워크플로우

### 1단계: API Catalog 작성 (5분)

```bash
# 기능 설명만 제공
/speckit.simple "사용자 인증 시스템: 로그인, 로그아웃, 토큰 검증"
```

AI가 자동 생성:
- `specs/001-user-auth/api-catalog.md`
- 필요한 함수/클래스 시그니처 정의

### 2단계: 기술 스택 지정 (2분)

```bash
# 기술 스택만 명시
/speckit.tech "TypeScript, Node.js, JWT, PostgreSQL"
```

AI가 `api-catalog.md`의 타입을 기술 스택에 맞게 조정

### 3단계: 구현 (즉시)

```bash
# API Catalog 기반 구현
/speckit.build
```

AI가:
1. `api-catalog.md`의 함수 시그니처 읽기
2. 각 함수 구현
3. 테스트 생성 (함수 시그니처 기반)
4. 통합

## 핵심 장점

### ⚡ 속도

- **기존**: 2-3시간 문서 작성
- **PFC-SDD**: 5-10분 API Catalog 작성

### 🎯 명확성

함수 시그니처는 **명확한 계약(contract)**입니다:
- Input이 무엇인지 정확히 알 수 있음
- Output이 무엇인지 정확히 알 수 있음
- 추측이 필요 없음

### 🔧 유지보수성

코드가 변경되면:
1. 함수 시그니처만 업데이트
2. AI가 자동으로 의존성 파악
3. 영향받는 코드 재생성

### 🧩 조합 가능성

AI는 필요한 함수들을 조합:
```
getUserById() + updateUser() = 사용자 정보 수정 기능
login() + validateToken() = 인증 미들웨어
```

## 기존 SDD와의 비교

| 측면 | 기존 SDD | PFC-SDD |
|------|----------|---------|
| **복잡도** | ⚠️ 높음 (6-8개 문서) | ✅ 낮음 (1개 문서) |
| **작성 시간** | ⚠️ 2-3시간 | ✅ 5-10분 |
| **학습 곡선** | ⚠️ 가파름 | ✅ 완만함 |
| **유지보수** | ⚠️ 복잡 (여러 문서 동기화) | ✅ 간단 (함수 시그니처만) |
| **명확성** | ⚠️ 산재된 정보 | ✅ 한눈에 파악 |
| **AI 친화성** | ⚠️ 해석 필요 | ✅ 즉시 이해 |

## 언제 PFC-SDD를 사용하나?

### ✅ 적합한 경우

- **빠른 프로토타이핑**: 아이디어를 빠르게 검증
- **명확한 API**: REST API, 라이브러리, SDK
- **팀 협업**: 간단한 계약으로 병렬 작업
- **레거시 문서화**: 기존 코드의 API 추출

### ⚠️ 부적합한 경우

- **복잡한 비즈니스 로직**: 함수 시그니처만으로 의도 전달 어려움
- **규제 산업**: 상세한 문서화 필요 (금융, 의료)
- **다단계 워크플로우**: 복잡한 상태 관리

이런 경우 **기존 SDD 사용** 권장

## 마이그레이션 가이드

### 기존 SDD → PFC-SDD

```bash
# 1. 기존 spec 파일들에서 API 추출
/speckit.extract specs/001-feature/

# AI가 자동으로:
# - plan.md의 구현 계획 분석
# - contracts/의 API 명세 읽기
# - data-model.md의 클래스 구조 파악
# → api-catalog.md 생성

# 2. 생성된 catalog 검토 및 수정

# 3. 기존 문서 아카이브
mv specs/001-feature/plan.md specs/001-feature/archive/
mv specs/001-feature/research.md specs/001-feature/archive/
```

## 고급 기능

### Type Aliases

복잡한 타입 재사용:

```markdown
## Type Definitions

```typescript
type UserRole = 'admin' | 'user' | 'guest'
type AuthResult = { user: User; token: string } | null
```

## [Path]: `src/auth/login.ts`

- `login(email: string, password: string) -> Promise<AuthResult>`
  - 사용자 인증 및 토큰 발급
```

### Dependencies

함수 간 의존성 명시:

```markdown
- `createOrder(userId: string, items: Item[]) -> Promise<Order>`
  - 주문 생성 (requires: `validateUser`, `checkInventory`)
```

### Error Handling

예상되는 에러 명시:

```markdown
- `login(email: string, password: string) -> Promise<User>`
  - 사용자 인증
  - Throws: `InvalidCredentialsError`, `UserNotFoundError`
```

## 도구 지원

### VS Code Extension (계획)

- API Catalog 자동 생성
- 코드 → Catalog 동기화
- Catalog → 코드 생성

### CLI Commands

```bash
# Catalog에서 함수 구현 생성
speckit simple-build api-catalog.md

# 코드에서 Catalog 추출
speckit simple-extract src/

# Catalog 검증
speckit simple-validate api-catalog.md
```

## 실제 사례

### 사례 1: E-commerce API

**기존 방식:**
- 8개 문서 (spec, plan, data-model, contracts, research, tasks, checklists, implementation-details)
- 작성 시간: 3시간
- 총 분량: 45 페이지

**PFC-SDD:**
- 1개 문서 (api-catalog.md)
- 작성 시간: 10분
- 총 분량: 2 페이지

```markdown
# API Catalog: E-commerce

## [Path]: `src/products/product.ts`
- `getProduct(id: string) -> Promise<Product | null>`
- `listProducts(filters: ProductFilter) -> Promise<Product[]>`
- `createProduct(data: ProductInput) -> Promise<Product>`

## [Path]: `src/orders/order.ts`
- `createOrder(userId: string, items: OrderItem[]) -> Promise<Order>`
- `getOrderStatus(orderId: string) -> Promise<OrderStatus>`
```

AI가 이 2페이지에서:
- 데이터베이스 스키마 자동 추론
- REST API 엔드포인트 생성
- 테스트 작성
- 전체 구현 완료

### 사례 2: 실시간 채팅

**기존 방식:**
- WebSocket 이벤트 명세 (contracts/)
- 데이터 모델 (data-model.md)
- 상태 관리 계획 (plan.md)
- 총 20 페이지

**PFC-SDD:**

```markdown
# API Catalog: Real-time Chat

## [Path]: `src/chat/socket.ts`
- `connect(userId: string) -> Promise<Connection>`
- `sendMessage(roomId: string, message: string) -> Promise<void>`
- `onMessage(callback: (msg: Message) => void) -> Unsubscribe`

## [Path]: `src/chat/room.ts`
- `createRoom(name: string, members: string[]) -> Promise<Room>`
- `getRoomMessages(roomId: string) -> Promise<Message[]>`
```

**1 페이지**로 전체 시스템 정의

## 결론

**PFC-SDD는 "충분한 최소주의(Enough Minimalism)"를 추구합니다.**

함수 시그니처 (Path + Function + I/O)만으로:
- ✅ AI가 구현 가능
- ✅ 팀원이 이해 가능
- ✅ 유지보수 가능
- ✅ 테스트 가능

**기존 SDD의 모든 장점을 유지하면서, 복잡성은 90% 감소시켰습니다.**

---

## 다음 단계

1. **템플릿 사용**: `templates/api-catalog-template.md`
2. **예시 확인**: `examples/simple-auth/api-catalog.md`
3. **명령어 사용**: `/speckit.simple [기능 설명]`

**간단함이 힘입니다. 복잡성은 적입니다.**

# API Catalog: E-commerce Product & Order System

> **Purpose**: 제품 관리 및 주문 처리 API
> **Tech Stack**: Python, FastAPI, PostgreSQL, Redis
> **Created**: 2025-01-18

## Overview

상품 조회, 장바구니 관리, 주문 생성 및 결제 처리를 담당하는 E-commerce 백엔드 API입니다.

---

## Type Definitions

```python
from typing import Literal, TypedDict
from decimal import Decimal
from datetime import datetime

ProductStatus = Literal['active', 'out_of_stock', 'discontinued']
OrderStatus = Literal['pending', 'paid', 'shipped', 'delivered', 'cancelled']
PaymentMethod = Literal['credit_card', 'paypal', 'bank_transfer']

class Product(TypedDict):
    id: str
    name: str
    description: str
    price: Decimal
    stock: int
    status: ProductStatus
    category: str
    created_at: datetime

class OrderItem(TypedDict):
    product_id: str
    quantity: int
    price: Decimal

class Order(TypedDict):
    id: str
    user_id: str
    items: list[OrderItem]
    total: Decimal
    status: OrderStatus
    created_at: datetime
```

---

## [Path]: `src/products/repository.py`

> **Description**: 제품 데이터 접근 계층

### Classes

- `class ProductRepository`
  - `__init__(db_connection: Connection) -> ProductRepository`
    - 데이터베이스 연결로 저장소 초기화

  - `get_by_id(product_id: str) -> Product | None`
    - ID로 제품 조회

  - `list_products(category: str | None, limit: int, offset: int) -> list[Product]`
    - 제품 목록 조회 (카테고리 필터링 및 페이징)

  - `search(query: str, limit: int) -> list[Product]`
    - 제품명/설명으로 전문 검색

  - `create(data: dict) -> Product`
    - 새 제품 생성

  - `update(product_id: str, data: dict) -> Product`
    - 제품 정보 업데이트

  - `update_stock(product_id: str, quantity: int) -> bool`
    - 재고 수량 변경 (원자적 연산)

---

## [Path]: `src/products/service.py`

> **Description**: 제품 비즈니스 로직

### Functions

- `get_product_details(product_id: str) -> Product | None`
  - 제품 상세 정보 조회 (캐싱 포함)
  - Requires: `ProductRepository.get_by_id`

- `check_availability(product_id: str, quantity: int) -> bool`
  - 제품 재고 확인
  - Requires: `ProductRepository.get_by_id`

- `calculate_discount(product: Product, user_id: str) -> Decimal`
  - 사용자별 할인가 계산 (VIP, 프로모션 등)

- `get_related_products(product_id: str, limit: int) -> list[Product]`
  - 연관 제품 추천 (같은 카테고리, 자주 함께 구매)

---

## [Path]: `src/cart/service.py`

> **Description**: 장바구니 관리

### Classes

- `class CartService`
  - `__init__(redis_client: Redis) -> CartService`
    - Redis 기반 장바구니 서비스 초기화

  - `add_item(user_id: str, product_id: str, quantity: int) -> dict`
    - 장바구니에 상품 추가
    - Requires: `check_availability`

  - `remove_item(user_id: str, product_id: str) -> bool`
    - 장바구니에서 상품 제거

  - `update_quantity(user_id: str, product_id: str, quantity: int) -> dict`
    - 장바구니 상품 수량 변경

  - `get_cart(user_id: str) -> dict`
    - 사용자 장바구니 조회 (제품 정보 포함)

  - `calculate_total(user_id: str) -> Decimal`
    - 장바구니 총액 계산 (할인 포함)

  - `clear_cart(user_id: str) -> bool`
    - 장바구니 비우기

---

## [Path]: `src/orders/service.py`

> **Description**: 주문 생성 및 관리

### Functions

- `create_order(user_id: str, items: list[OrderItem], payment_method: PaymentMethod) -> Order`
  - 주문 생성 (재고 확인 + 차감)
  - Requires: `check_availability`, `ProductRepository.update_stock`
  - Throws: `OutOfStockError`, `InvalidOrderError`

- `get_order(order_id: str) -> Order | None`
  - 주문 상세 조회

- `list_user_orders(user_id: str, status: OrderStatus | None, limit: int) -> list[Order]`
  - 사용자 주문 내역 조회

- `cancel_order(order_id: str, reason: str) -> bool`
  - 주문 취소 (재고 복구)
  - Requires: `ProductRepository.update_stock`

- `update_order_status(order_id: str, status: OrderStatus) -> Order`
  - 주문 상태 변경 (결제 완료, 배송 시작 등)

---

## [Path]: `src/payment/processor.py`

> **Description**: 결제 처리

### Classes

- `class PaymentProcessor`
  - `process_payment(order_id: str, amount: Decimal, method: PaymentMethod, details: dict) -> dict`
    - 결제 처리 (외부 결제 게이트웨이 연동)
    - Returns: `{ 'transaction_id': str, 'status': str, 'paid_at': datetime }`
    - Throws: `PaymentFailedError`, `InsufficientFundsError`

  - `verify_payment(transaction_id: str) -> bool`
    - 결제 검증 (콜백 처리)

  - `refund_payment(transaction_id: str, amount: Decimal) -> dict`
    - 환불 처리
    - Throws: `RefundFailedError`

---

## [Path]: `src/inventory/manager.py`

> **Description**: 재고 관리

### Classes

- `class InventoryManager`
  - `reserve_stock(product_id: str, quantity: int, order_id: str) -> bool`
    - 재고 예약 (주문 생성 시, 5분 TTL)
    - Atomic operation with Redis lock

  - `release_reservation(order_id: str) -> bool`
    - 재고 예약 해제 (주문 취소 시)

  - `commit_reservation(order_id: str) -> bool`
    - 재고 예약 확정 (결제 완료 시)

  - `get_stock_level(product_id: str) -> int`
    - 실시간 재고 수량 조회

  - `set_low_stock_alert(product_id: str, threshold: int) -> bool`
    - 재고 부족 알림 설정

---

## [Path]: `src/api/routes.py`

> **Description**: FastAPI 엔드포인트 정의

### Functions

- `GET /products -> list[Product]`
  - 제품 목록 조회
  - Query params: `category`, `limit`, `offset`

- `GET /products/{id} -> Product`
  - 제품 상세 조회

- `POST /cart/items -> dict`
  - 장바구니에 상품 추가
  - Body: `{ product_id: str, quantity: int }`

- `GET /cart -> dict`
  - 장바구니 조회

- `POST /orders -> Order`
  - 주문 생성
  - Body: `{ items: list[OrderItem], payment_method: PaymentMethod }`
  - Requires: `authenticate` middleware

- `GET /orders/{id} -> Order`
  - 주문 조회
  - Requires: `authenticate` middleware

- `POST /orders/{id}/cancel -> dict`
  - 주문 취소
  - Requires: `authenticate` middleware

---

## Integration Example

전체 구매 플로우:

```python
from src.products.service import get_product_details, check_availability
from src.cart.service import CartService
from src.orders.service import create_order
from src.payment.processor import PaymentProcessor
from src.inventory.manager import InventoryManager

# 1. 제품 조회
product = get_product_details('prod_123')
# → Product(id='prod_123', name='Laptop', price=Decimal('1299.99'), ...)

# 2. 재고 확인
available = check_availability('prod_123', quantity=1)
# → True

# 3. 장바구니 추가
cart = CartService(redis_client)
cart.add_item(user_id='user_456', product_id='prod_123', quantity=1)
# → { 'items': [...], 'total': Decimal('1299.99') }

# 4. 주문 생성 (재고 예약)
inventory = InventoryManager()
items = [{'product_id': 'prod_123', 'quantity': 1, 'price': Decimal('1299.99')}]
order = create_order(user_id='user_456', items=items, payment_method='credit_card')
# → Order(id='order_789', status='pending', total=Decimal('1299.99'))

# 5. 결제 처리
processor = PaymentProcessor()
payment = processor.process_payment(
    order_id='order_789',
    amount=Decimal('1299.99'),
    method='credit_card',
    details={'card_number': '****', 'cvv': '***'}
)
# → { 'transaction_id': 'txn_abc', 'status': 'success', 'paid_at': datetime(...) }

# 6. 재고 확정
inventory.commit_reservation('order_789')
# → True

# 7. 주문 상태 업데이트
from src.orders.service import update_order_status
update_order_status('order_789', 'paid')
# → Order(id='order_789', status='paid', ...)
```

FastAPI 엔드포인트 사용:

```bash
# 제품 목록
GET /products?category=electronics&limit=10

# 장바구니에 추가
POST /cart/items
{
  "product_id": "prod_123",
  "quantity": 1
}

# 주문 생성
POST /orders
{
  "items": [
    { "product_id": "prod_123", "quantity": 1, "price": "1299.99" }
  ],
  "payment_method": "credit_card"
}
```

---

## Notes

### 동시성 처리
- 재고 업데이트는 Redis distributed lock 사용
- 주문 생성은 트랜잭션으로 처리 (재고 차감 + 주문 생성 원자적 실행)
- 장바구니는 Redis에 TTL 24시간으로 저장

### 에러 처리
- `OutOfStockError`: 재고 부족 시
- `PaymentFailedError`: 결제 실패 시
- `InvalidOrderError`: 유효하지 않은 주문 데이터

### 캐싱 전략
- 제품 정보: Redis 캐싱 (TTL 5분)
- 장바구니: Redis (TTL 24시간)
- 재고 수량: Redis atomic operations

### 확장성
- 제품 검색: Elasticsearch 추가 가능
- 이미지 저장: S3/CDN 통합 가능
- 결제 게이트웨이: Stripe, PayPal 등 추가 가능

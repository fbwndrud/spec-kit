# Pillar D: AI Integration Guide

**"AI-Native Kit" - AI 협업 환경**

> AI를 S-SDD의 능숙한 조수로 만든다.

## Overview

S-SDD는 AI 기반 개발을 위해 설계되었습니다. 명확한 구조와 계약(Spec)을 통해 AI가 더 정확한 코드를 생성할 수 있습니다.

**지원 AI 도구**:
- 🤖 Claude Code
- 🤖 GitHub Copilot
- 🤖 Cursor
- 🤖 Gemini Code Assist
- 🤖 Amazon Q Developer

---

## Setup

### 1. Install `.cursorrules`

프로젝트 루트에 `.cursorrules` 파일이 자동으로 설치됩니다:

```bash
sdd init my-project
cd my-project
# .cursorrules가 자동 생성됨
```

### 2. Claude Code Configuration

**파일**: `.claude/commands/sdd-gen.md`

```markdown
# SDD Generate Command

Generate S-SDD compliant feature files.

## Usage

/sdd-gen domains/user/authentication

## Steps

1. Analyze feature path and determine layer
2. Create .spec.ts file first (contract)
3. Create .logic.ts file (pure functions)
4. Create .ui.tsx file (presentation)
5. Create index.ts (public API)
6. Validate against S-SDD rules
```

### 3. GitHub Copilot Configuration

**파일**: `.github/copilot-instructions.md`

```markdown
# GitHub Copilot Instructions for S-SDD

When generating code:

1. Always create .spec.ts first
2. Use pure functions in .logic.ts
3. Never import across domains
4. Follow naming convention: {feature}.{role}.{ext}

See .cursorrules for detailed guidelines.
```

---

## AI Prompt Templates

### 1. Generate New Feature

```
Create a user authentication feature following S-SDD:

1. Generate domains/user/authentication.spec.ts with:
   - AuthCredentials interface (email, password)
   - AuthResult interface (success, token, error)
   - LoginInput and RegisterInput types

2. Generate domains/user/authentication.logic.ts with:
   - validateCredentials(input: AuthCredentials): ValidationResult
   - hashPassword(password: string): string
   - generateToken(userId: string): string
   - All functions must be pure (no side effects)

3. Generate domains/user/authentication.ui.tsx with:
   - LoginForm component
   - RegisterForm component
   - Uses types from authentication.spec.ts

Follow S-SDD naming and structure conventions.
```

### 2. Refactor Existing Code

```
Refactor this code to follow S-SDD structure:

[Paste your code]

Requirements:
1. Extract types to .spec.ts
2. Move logic to .logic.ts (pure functions only)
3. Keep UI in .ui.tsx
4. Ensure no cross-domain imports
5. Follow naming convention

Show the before/after structure.
```

### 3. Add Business Logic

```
Add validation logic for order creation in S-SDD:

Feature: domains/order/order-creation

Create pure functions in order-creation.logic.ts:
1. validateOrderItems(items: OrderItem[]): ValidationResult
2. calculateOrderTotal(items: OrderItem[], tax: number): number
3. validateDeliveryAddress(address: Address): ValidationResult

All functions should:
- Be pure (no side effects)
- Have explicit types from order-creation.spec.ts
- Include JSDoc comments
- Be testable in isolation
```

### 4. Generate Tests

```
Generate tests for domains/user/profile.logic.ts following S-SDD:

Create domains/user/profile.test.ts with:
1. Test transformToViewModel function
2. Test formatFullName function
3. Test calculateAge function
4. Test validateProfileUpdate function

Use Jest, include edge cases, and test all pure functions.
```

---

## AI-Assisted Workflows

### Workflow 1: Type-First Development

```
Step 1: AI generates .spec.ts
> "Create type definitions for user profile feature"

Step 2: AI generates .logic.ts from spec
> "Implement business logic based on profile.spec.ts"

Step 3: AI generates .ui.tsx from spec
> "Create UI components using profile.spec.ts types"

Step 4: AI generates tests
> "Generate tests for all logic functions"
```

### Workflow 2: Spec-to-Implementation

```
Given this specification:

"""
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  birthDate: Date;
}

export interface UserProfileViewModel {
  fullName: string;
  age: number;
  email: string;
}
"""

Generate:
1. Transformation logic (spec → viewmodel)
2. Validation logic
3. UI components
4. Tests

Follow S-SDD conventions strictly.
```

### Workflow 3: Cross-Layer Orchestration

```
Create a complete user profile feature across all layers:

1. app/pages/user-profile.page.tsx
   - Orchestrate components (no logic)
   - Use domains/user/profile components

2. domains/user/profile/
   - profile.spec.ts (types)
   - profile.logic.ts (transformations, validation)
   - profile.ui.tsx (ProfileCard, ProfileForm)

3. Integrate with shared/api/user-api.ts
   - Use for API calls (not direct domain imports)

Show complete file structure and imports.
```

---

## Context Injection

### For Claude Code

```markdown
# Claude Code Context (.claude/context.md)

## S-SDD Project Structure

This project follows Structural Spec-Driven Development (S-SDD).

### Key Principles
1. **Type First**: Always create .spec.ts before implementation
2. **Pure Functions**: All .logic.ts files contain only pure functions
3. **Layer Isolation**: No cross-domain imports
4. **Naming Convention**: {feature}.{role}.{ext}

### Current Focus
Working on: domains/user/authentication
Layer: domains (business logic)
Constraints:
- Use shared/api for external calls
- Use shared/lib for utilities
- Never import from other domains

### Recent Context
- Created authentication.spec.ts with AuthCredentials, AuthResult
- Next: Implement authentication.logic.ts with validation
```

### For GitHub Copilot

```typescript
// Add inline comments for Copilot context

// S-SDD: This is a .spec.ts file - only types and interfaces
export interface User {
  id: string;
  email: string;
  // ... more fields
}

// S-SDD: This is a .logic.ts file - only pure functions
export function validateEmail(email: string): boolean {
  // Pure function - no side effects
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
```

---

## AI Code Review Prompts

### 1. S-SDD Compliance Check

```
Review this code for S-SDD compliance:

[Paste code]

Check for:
1. ✅ Correct file naming ({feature}.{role}.{ext})
2. ✅ Correct layer placement (app/domains/shared)
3. ✅ No cross-domain imports
4. ✅ Pure functions in .logic.ts
5. ✅ Types defined in .spec.ts
6. ✅ No business logic in app/ layer

Report violations and suggest fixes.
```

### 2. Architecture Review

```
Review the architecture of this feature:

domains/order/
├── order-creation.spec.ts
├── order-creation.logic.ts
├── order-creation.ui.tsx
└── order-validation.logic.ts

Code:
[Paste code files]

Check:
1. Layer responsibilities
2. Dependency direction
3. Function purity
4. Naming conventions
5. Missing tests

Provide improvement suggestions.
```

### 3. Refactoring Suggestions

```
Analyze this code and suggest S-SDD refactoring:

[Paste code]

Identify:
1. Logic that should be extracted to .logic.ts
2. Types that should be in .spec.ts
3. Cross-domain imports to refactor
4. Side effects to isolate
5. Violations of single responsibility

Provide step-by-step refactoring plan.
```

---

## AI-Generated Examples

### Example 1: Complete Feature Generation

**Prompt:**
```
Generate a complete "order checkout" feature in S-SDD:

Requirements:
- Calculate order total with tax
- Validate payment information
- Apply discount codes
- Generate order summary

Follow S-SDD strictly. Generate all necessary files.
```

**AI Output:**

```typescript
// domains/order/checkout.spec.ts
export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface DiscountCode {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
}

export interface PaymentInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  holderName: string;
}

export interface CheckoutResult {
  success: boolean;
  orderId?: string;
  total: number;
  error?: string;
}

// domains/order/checkout.logic.ts
import type { OrderItem, DiscountCode, PaymentInfo, CheckoutResult } from './checkout.spec';

export function calculateSubtotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function applyDiscount(subtotal: number, discount: DiscountCode): number {
  if (discount.type === 'percentage') {
    return subtotal * (1 - discount.value / 100);
  }
  return subtotal - discount.value;
}

export function calculateTax(amount: number, taxRate: number): number {
  return amount * taxRate;
}

export function calculateTotal(
  items: OrderItem[],
  discount: DiscountCode | null,
  taxRate: number
): number {
  const subtotal = calculateSubtotal(items);
  const afterDiscount = discount ? applyDiscount(subtotal, discount) : subtotal;
  const tax = calculateTax(afterDiscount, taxRate);
  return afterDiscount + tax;
}

export function validatePaymentInfo(payment: PaymentInfo): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  // Card number validation (simple check)
  if (!/^\d{16}$/.test(payment.cardNumber.replace(/\s/g, ''))) {
    errors.push('Invalid card number');
  }

  // Expiry validation
  if (!/^\d{2}\/\d{2}$/.test(payment.expiryDate)) {
    errors.push('Invalid expiry date format (MM/YY)');
  }

  // CVV validation
  if (!/^\d{3,4}$/.test(payment.cvv)) {
    errors.push('Invalid CVV');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

// domains/order/checkout.ui.tsx
import type { OrderItem, DiscountCode, PaymentInfo } from './checkout.spec';
import { calculateTotal } from './checkout.logic';

interface CheckoutFormProps {
  items: OrderItem[];
  taxRate: number;
  onSubmit: (payment: PaymentInfo, discount?: DiscountCode) => void;
}

export function CheckoutForm({ items, taxRate, onSubmit }: CheckoutFormProps) {
  const [discount, setDiscount] = useState<DiscountCode | null>(null);
  const [payment, setPayment] = useState<PaymentInfo>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    holderName: '',
  });

  const total = calculateTotal(items, discount, taxRate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(payment, discount ?? undefined);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Order summary */}
      <OrderSummary items={items} total={total} />

      {/* Payment form */}
      <PaymentInfoInput value={payment} onChange=Set(payment) />

      {/* Discount code */}
      <DiscountCodeInput onApply={setDiscount} />

      <button type="submit">Complete Order</button>
    </form>
  );
}
```

---

## Best Practices

### 1. Provide Context

❌ **Bad:**
```
Create a user profile
```

✅ **Good:**
```
Create a user profile feature in domains/user/profile following S-SDD:

1. Generate profile.spec.ts with User and UserProfileViewModel interfaces
2. Generate profile.logic.ts with pure transformation functions
3. Generate profile.ui.tsx with ProfileCard component
4. Ensure all imports follow dependency rules (no cross-domain imports)
```

### 2. Specify Constraints

❌ **Bad:**
```
Add validation
```

✅ **Good:**
```
Add email validation to domains/user/authentication.logic.ts

Requirements:
- Pure function: validateEmail(email: string): boolean
- Use regex pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
- Add JSDoc comment explaining validation rules
- No external dependencies
```

### 3. Request S-SDD Compliance

❌ **Bad:**
```
Fix this code
```

✅ **Good:**
```
Refactor this code to S-SDD compliance:

[Code]

1. Extract types to .spec.ts
2. Move logic to .logic.ts (ensure purity)
3. Update imports to follow dependency rules
4. Fix naming to {feature}.{role}.{ext} format
```

---

## AI Training Data

### Example Conversations

#### Conversation 1: Feature Generation

**User:**
```
Generate an order payment feature in S-SDD
```

**AI (Following .cursorrules):**
```
I'll create the order payment feature following S-SDD structure:

1. First, I'll create the type definitions in payment.spec.ts
2. Then implement pure business logic in payment.logic.ts
3. Finally create the UI components in payment.ui.tsx

Let's start:

[Generates code following S-SDD rules]
```

#### Conversation 2: Architecture Review

**User:**
```
Review this for S-SDD compliance:

// app/pages/dashboard.page.tsx
export function Dashboard() {
  const users = api.getUsers();
  const formatted = users.map(u => u.firstName + ' ' + u.lastName);
  return <div>{formatted.map(name => <p>{name}</p>)}</div>;
}
```

**AI (Following .cursorrules):**
```
❌ S-SDD Violation Detected:

1. Business logic in app layer (line 3)
   - String formatting should be in domains/user/user.logic.ts

2. Missing type definitions
   - User type should be in domains/user/user.spec.ts

Suggested refactoring:

// domains/user/user.spec.ts
export interface User {
  firstName: string;
  lastName: string;
}

// domains/user/user.logic.ts
export function formatUserName(user: User): string {
  return `${user.firstName} ${user.lastName}`;
}

// app/pages/dashboard.page.tsx
import type { User } from '@/domains/user/user.spec';
import { formatUserName } from '@/domains/user/user.logic';

export function Dashboard() {
  const users: User[] = getUsersData();
  return (
    <div>
      {users.map(user => (
        <p key={user.id}>{formatUserName(user)}</p>
      ))}
    </div>
  );
}
```

---

## Troubleshooting

### AI Not Following S-SDD Rules

**Solution 1: Reinforce Context**
```
Reminder: This is an S-SDD project. Follow these rules strictly:
1. Types in .spec.ts
2. Pure functions in .logic.ts
3. No cross-domain imports
4. Naming: {feature}.{role}.{ext}

[Your request]
```

**Solution 2: Show Example**
```
Generate order validation like this example:

// Good Example:
// order-validation.spec.ts
export interface Order { ... }

// order-validation.logic.ts
export function validateOrder(order: Order): ValidationResult {
  // Pure function
}

Now generate similar validation for payment.
```

### AI Generates Cross-Domain Imports

**Solution:**
```
❌ Don't do this:
import { getUserData } from '@/domains/user/user.logic';

✅ Instead, use shared/api:
import { fetchUserData } from '@/shared/api/user-api';

Regenerate the code following this pattern.
```

---

## Next Steps

- 📖 [Core Protocol](./core-protocol.md) - Understand S-SDD structure
- 🛠️ [CLI Reference](./cli-reference.md) - Use `sdd` commands
- 📊 [Spec Viewer](./spec-viewer-guide.md) - Visualize your architecture

---

**Pro Tip:** The more you reinforce S-SDD rules in your prompts, the better AI becomes at generating compliant code!

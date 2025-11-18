# SDD (Spec-Driven Development) for Spec-Kit

## Overview

**Spec-Driven Development (SDD)** is a strict architectural pattern that enforces separation of concerns through a **4-file structure per feature**. Unlike traditional Spec-Driven Development (which focuses on specifications before implementation), this SDD pattern focuses on **architectural separation** to create maintainable, testable, and scalable codebases.

## Why SDD?

Traditional development often mixes concerns:
- ❌ Business logic scattered in UI components
- ❌ UI code embedded in business logic
- ❌ Difficult to test in isolation
- ❌ Hard to maintain as codebase grows

SDD solves this by enforcing strict boundaries:
- ✅ **Clear separation** of interfaces, logic, UI, and orchestration
- ✅ **Testable** - Each layer can be tested independently
- ✅ **Maintainable** - Changes isolated to specific files
- ✅ **Scalable** - Consistent pattern across all features

## The 4-File Architecture

Every feature in an SDD project consists of **exactly 4 files**:

### 1. `.spec.ts` - Specification (Interfaces Only)

**Purpose:** Define the contract between layers

**Rules:**
- ✅ TypeScript interfaces and types ONLY
- ❌ NO implementations
- ❌ NO functions (except type guards)
- ❌ NO imports from other feature files

**Example:**
```typescript
// user-login.spec.ts

/**
 * Input required for user login
 */
export interface UserLoginInput {
  email: string;
  password: string;
}

/**
 * Successful login output
 */
export interface UserLoginOutput {
  user: {
    id: string;
    email: string;
    name: string;
  };
  token: string;
}

/**
 * Login error types
 */
export type UserLoginError =
  | { type: 'validation'; message: string; field?: string }
  | { type: 'invalid-credentials'; message: string }
  | { type: 'network'; message: string };

/**
 * Login result (success or error)
 */
export type UserLoginResult =
  | { success: true; data: UserLoginOutput }
  | { success: false; error: UserLoginError };
```

### 2. `.logic.ts` - Business Logic (Pure Functions)

**Purpose:** Implement business rules and data processing

**Rules:**
- ✅ Pure functions (no side effects unless documented)
- ✅ Import types from `.spec.ts` ONLY
- ❌ NO UI imports (React, JSX, styled-components, etc.)
- ❌ NO DOM manipulation
- ❌ NO direct API calls (use dependency injection)

**Example:**
```typescript
// user-login.logic.ts

import type { UserLoginInput, UserLoginResult } from './user-login.spec';

/**
 * User login business logic
 *
 * Validates input and processes login
 * This function is pure and testable in isolation
 */
export async function userLoginLogic(
  input: UserLoginInput,
  apiClient: { login: (email: string, password: string) => Promise<any> }
): Promise<UserLoginResult> {
  // Step 1: Validate input
  if (!input.email || !input.email.includes('@')) {
    return {
      success: false,
      error: {
        type: 'validation',
        message: 'Invalid email format',
        field: 'email'
      }
    };
  }

  if (!input.password || input.password.length < 6) {
    return {
      success: false,
      error: {
        type: 'validation',
        message: 'Password must be at least 6 characters',
        field: 'password'
      }
    };
  }

  // Step 2: Business logic (via injected dependency)
  try {
    const response = await apiClient.login(input.email, input.password);

    return {
      success: true,
      data: {
        user: response.user,
        token: response.token
      }
    };
  } catch (err) {
    return {
      success: false,
      error: {
        type: 'invalid-credentials',
        message: 'Email or password is incorrect'
      }
    };
  }
}
```

### 3. `.ui.tsx` - UI Component (Presentation Only)

**Purpose:** Render UI and collect user input

**Rules:**
- ✅ React components ONLY
- ✅ Import types from `.spec.ts`
- ✅ Emit events via callbacks
- ❌ NO business logic
- ❌ NO data processing
- ❌ NO imports from `.logic.ts`

**Example:**
```tsx
// user-login.ui.tsx

import { useState } from 'react';
import type { UserLoginInput } from './user-login.spec';

interface UserLoginUIProps {
  onLogin: (input: UserLoginInput) => void;
  onCancel?: () => void;
  isLoading?: boolean;
  error?: string | null;
}

/**
 * User login UI component
 *
 * Purely presentational - no business logic
 */
export function UserLoginUI(props: UserLoginUIProps) {
  const { onLogin, onCancel, isLoading = false, error = null } = props;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Gather input and delegate to parent
    onLogin({ email, password });
  };

  return (
    <div className="user-login-container">
      <h2>Login</h2>

      {error && (
        <div className="error-banner" role="alert">
          ❌ {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
          {onCancel && (
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
```

### 4. `.page.tsx` - Orchestration Layer

**Purpose:** Connect UI to business logic and manage state

**Rules:**
- ✅ Import logic from `.logic.ts`
- ✅ Import UI from `.ui.tsx`
- ✅ Manage component state
- ✅ Handle async operations
- ✅ Coordinate side effects (API calls, navigation, etc.)
- ❌ NO inline business logic (delegate to `.logic.ts`)
- ❌ NO complex JSX (delegate to `.ui.tsx`)

**Example:**
```tsx
// user-login.page.tsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userLoginLogic } from './user-login.logic';
import { UserLoginUI } from './user-login.ui';
import { apiClient } from '@/services/api';
import type { UserLoginInput } from './user-login.spec';

/**
 * User login page
 *
 * Orchestrates UI and business logic
 * This is the ONLY place where they interact
 */
export function UserLoginPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Handle login action from UI
   */
  const handleLogin = async (input: UserLoginInput) => {
    setIsLoading(true);
    setError(null);

    try {
      // Call business logic
      const result = await userLoginLogic(input, apiClient);

      if (result.success) {
        // Handle success
        localStorage.setItem('token', result.data.token);
        navigate('/dashboard');
      } else {
        // Handle business logic errors
        setError(result.error.message);
      }
    } catch (err) {
      // Handle unexpected errors
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle cancel action
   */
  const handleCancel = () => {
    navigate('/');
  };

  return (
    <UserLoginUI
      onLogin={handleLogin}
      onCancel={handleCancel}
      isLoading={isLoading}
      error={error}
    />
  );
}
```

## File Organization

Organize features in a domain-driven structure:

```
src/
  domain/
    user-login/
      user-login.spec.ts
      user-login.logic.ts
      user-login.ui.tsx
      user-login.page.tsx
    user-registration/
      user-registration.spec.ts
      user-registration.logic.ts
      user-registration.ui.tsx
      user-registration.page.tsx
    product-list/
      product-list.spec.ts
      product-list.logic.ts
      product-list.ui.tsx
      product-list.page.tsx
```

## Getting Started with SDD

### 1. Initialize SDD Project (Interactive)

Use the interactive command to answer questions and generate your project structure:

```bash
/sdd.init-interactive
```

Claude will ask:
1. What service are you building?
2. What are the core features?
3. What actions will users perform?
4. What technology stack?

Then generate all files automatically.

### 2. Initialize from Requirements Document

If you already have a requirements document:

```bash
/sdd.init-from-doc requirements.md
```

Claude will:
1. Read and analyze the document
2. Extract features automatically
3. Generate 4-file structure for each feature
4. Create traceability mapping

### 3. Add New Features

To add a new feature to an existing SDD project:

```bash
/sdd.generate user-profile
```

Claude will:
1. Ask about the feature details
2. Generate all 4 files
3. Update `sdd-map.json`
4. Maintain consistency with existing features

### 4. Analyze for Compliance

Check if your code follows SDD rules:

```bash
/sdd.analyze
```

Claude will:
1. Scan all features
2. Detect violations (UI in logic, logic in UI, etc.)
3. Generate detailed report
4. Offer auto-fix for some issues

## SDD Rules

### The Golden Rules

1. **NEVER** mix UI and logic
2. **NEVER** put business logic in components
3. **ALWAYS** separate concerns strictly
4. **ALWAYS** test logic in isolation
5. **ALWAYS** keep UI presentational

### Import Rules

**Allowed:**
- `.page.tsx` → `.logic.ts` ✅
- `.page.tsx` → `.ui.tsx` ✅
- `.page.tsx` → `.spec.ts` ✅
- `.logic.ts` → `.spec.ts` ✅
- `.ui.tsx` → `.spec.ts` ✅

**Forbidden:**
- `.logic.ts` → `.ui.tsx` ❌
- `.logic.ts` → `.page.tsx` ❌
- `.ui.tsx` → `.logic.ts` ❌
- `.ui.tsx` → `.page.tsx` ❌
- `.spec.ts` → anything ❌

### Naming Rules

- **File names:** `kebab-case` (e.g., `user-login.spec.ts`)
- **Components:** `PascalCase` (e.g., `UserLoginUI`)
- **Functions:** `camelCase` (e.g., `userLoginLogic`)
- **Types/Interfaces:** `PascalCase` (e.g., `UserLoginInput`)

## Testing with SDD

SDD makes testing straightforward:

### Unit Tests (Logic Layer)

```typescript
// user-login.logic.test.ts

import { userLoginLogic } from './user-login.logic';

describe('userLoginLogic', () => {
  it('validates email format', async () => {
    const mockApi = { login: jest.fn() };

    const result = await userLoginLogic(
      { email: 'invalid', password: 'password123' },
      mockApi
    );

    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('validation');
  });

  it('returns success on valid login', async () => {
    const mockApi = {
      login: jest.fn().mockResolvedValue({
        user: { id: '1', email: 'test@example.com', name: 'Test' },
        token: 'abc123'
      })
    };

    const result = await userLoginLogic(
      { email: 'test@example.com', password: 'password123' },
      mockApi
    );

    expect(result.success).toBe(true);
    expect(result.data?.token).toBe('abc123');
  });
});
```

### Component Tests (UI Layer)

```typescript
// user-login.ui.test.tsx

import { render, screen, fireEvent } from '@testing-library/react';
import { UserLoginUI } from './user-login.ui';

describe('UserLoginUI', () => {
  it('calls onLogin with form data', () => {
    const handleLogin = jest.fn();

    render(<UserLoginUI onLogin={handleLogin} />);

    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'test@example.com' }
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' }
    });
    fireEvent.click(screen.getByText('Login'));

    expect(handleLogin).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123'
    });
  });

  it('displays error message', () => {
    render(<UserLoginUI onLogin={jest.fn()} error="Invalid credentials" />);

    expect(screen.getByText(/Invalid credentials/i)).toBeInTheDocument();
  });
});
```

### Integration Tests (Page Layer)

```typescript
// user-login.page.test.tsx

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { UserLoginPage } from './user-login.page';

jest.mock('@/services/api', () => ({
  apiClient: {
    login: jest.fn()
  }
}));

describe('UserLoginPage', () => {
  it('handles successful login', async () => {
    const { apiClient } = require('@/services/api');
    apiClient.login.mockResolvedValue({
      user: { id: '1', email: 'test@example.com', name: 'Test' },
      token: 'abc123'
    });

    render(<UserLoginPage />);

    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'test@example.com' }
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' }
    });
    fireEvent.click(screen.getByText('Login'));

    await waitFor(() => {
      expect(localStorage.getItem('token')).toBe('abc123');
    });
  });
});
```

## Benefits of SDD

### 1. Testability
- Logic layer: Pure functions, easy to unit test
- UI layer: Presentational components, easy to test with React Testing Library
- Page layer: Integration tests with mocked dependencies

### 2. Maintainability
- Changes isolated to specific layers
- Clear boundaries prevent ripple effects
- Easy to locate code (logic vs UI vs orchestration)

### 3. Scalability
- Consistent pattern across all features
- New developers understand structure quickly
- Features can be developed in parallel

### 4. Reusability
- Logic functions can be reused across different UIs
- UI components can be used in different pages
- Specs define clear contracts for composition

### 5. Type Safety
- TypeScript interfaces in `.spec.ts` provide compile-time safety
- Changes to interfaces caught at build time
- IntelliSense support across all layers

## Common Violations and Fixes

### ❌ Violation: Business Logic in UI Component

```tsx
// user-login.ui.tsx (BAD)
export function UserLoginUI(props) {
  const handleSubmit = (email, password) => {
    // ❌ Validation logic in UI
    if (!email.includes('@')) {
      alert('Invalid email');
      return;
    }
    props.onLogin(email, password);
  };
  // ...
}
```

**✅ Fix:** Move validation to logic layer

```typescript
// user-login.logic.ts (GOOD)
export async function userLoginLogic(input: UserLoginInput): Promise<UserLoginResult> {
  if (!input.email.includes('@')) {
    return {
      success: false,
      error: { type: 'validation', message: 'Invalid email', field: 'email' }
    };
  }
  // ...
}
```

### ❌ Violation: UI Imports in Logic

```typescript
// user-login.logic.ts (BAD)
import React from 'react'; // ❌ React in logic file

export function userLoginLogic(input) {
  // ...
}
```

**✅ Fix:** Remove all UI imports from logic

```typescript
// user-login.logic.ts (GOOD)
import type { UserLoginInput, UserLoginResult } from './user-login.spec';

export async function userLoginLogic(input: UserLoginInput): Promise<UserLoginResult> {
  // Pure logic only
}
```

### ❌ Violation: API Calls in UI Component

```tsx
// user-login.ui.tsx (BAD)
export function UserLoginUI() {
  const handleLogin = async () => {
    // ❌ API call in UI
    const response = await fetch('/api/login', { ... });
    // ...
  };
  // ...
}
```

**✅ Fix:** Move API calls to page layer, delegate logic to logic layer

```tsx
// user-login.page.tsx (GOOD)
export function UserLoginPage() {
  const handleLogin = async (input: UserLoginInput) => {
    const result = await userLoginLogic(input, apiClient);
    // Handle result
  };

  return <UserLoginUI onLogin={handleLogin} />;
}
```

## SDD vs Traditional Architecture

| Aspect | Traditional | SDD |
|--------|-------------|-----|
| **Structure** | Variable, inconsistent | Strict 4-file pattern |
| **Separation** | Often mixed concerns | Enforced boundaries |
| **Testing** | Complex mocking needed | Easy isolated testing |
| **Learning Curve** | Varies by project | Consistent, predictable |
| **Scalability** | Degrades over time | Maintains structure |
| **Type Safety** | Optional | Built-in via `.spec.ts` |

## When to Use SDD

**✅ Great for:**
- Medium to large applications
- Team projects (consistency matters)
- Projects requiring high testability
- Long-term maintainability concerns
- TypeScript/React codebases

**⚠️ Consider alternatives for:**
- Very small projects (< 5 features)
- Prototypes/MVPs (may be over-engineered)
- Non-TypeScript projects (loses type safety benefits)

## Resources

- **Commands:**
  - `/sdd.init-interactive` - Start a new SDD project
  - `/sdd.init-from-doc` - Initialize from requirements
  - `/sdd.generate` - Add new features
  - `/sdd.analyze` - Check compliance

- **Files Generated:**
  - `sdd-map.json` - Project structure map
  - `.cursorrules` - SDD guidelines for AI assistants
  - `sdd-traceability.md` - Requirements mapping (if from doc)

## Contributing

Found a violation pattern we didn't cover? Want to improve the SDD commands?

Open an issue or pull request at: https://github.com/github/spec-kit

## License

SDD commands are part of Spec-Kit and follow the same MIT license.

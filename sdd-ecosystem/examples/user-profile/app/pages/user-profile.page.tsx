/**
 * User Profile Page - Application Layer
 *
 * This is the ORCHESTRATION layer.
 * ❌ NO BUSINESS LOGIC HERE!
 * ✅ Only component assembly and data flow coordination
 *
 * @module app/pages/user-profile
 */

import { useState } from 'react';
import type { User, UpdateProfileInput } from '@/domains/user/profile';
import {
  transformToViewModel,
  validateProfileUpdate,
  UserProfileCard,
  UserProfileForm,
} from '@/domains/user/profile';

/**
 * User Profile Page
 *
 * Orchestrates:
 * 1. Fetching user data
 * 2. Transforming to view model
 * 3. Managing edit mode state
 * 4. Coordinating update flow
 *
 * Notice: No business logic here!
 * - Transformation: delegated to profile.logic.ts
 * - Validation: delegated to profile.logic.ts
 * - UI: delegated to profile.ui.tsx
 */
export function UserProfilePage() {
  // In real app, this would come from API/context/store
  const [user, setUser] = useState<User>({
    id: '123',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    birthDate: new Date('1990-01-15'),
    avatarUrl: 'https://via.placeholder.com/150',
    createdAt: new Date('2020-03-15'),
  });

  const [isEditing, setIsEditing] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Transform domain model to view model
  // ✅ Delegation: We call the logic function, we don't implement it
  const profileViewModel = transformToViewModel(user);

  /**
   * Handle profile update
   *
   * Notice: We orchestrate the flow, but don't implement validation
   * Validation logic is in profile.logic.ts
   */
  const handleUpdateProfile = (input: UpdateProfileInput) => {
    // ✅ Delegate validation to domain logic
    const validation = validateProfileUpdate(input);

    if (!validation.isValid) {
      setValidationErrors(validation.errors);
      return;
    }

    // Clear errors
    setValidationErrors([]);

    // Update user (in real app, call API)
    setUser((prev) => ({
      ...prev,
      ...input,
    }));

    // Exit edit mode
    setIsEditing(false);
  };

  return (
    <div className="user-profile-page">
      <header className="page-header">
        <h1>User Profile</h1>
      </header>

      <main className="page-content">
        {isEditing ? (
          // Edit mode: Show form
          <UserProfileForm
            initialValues={{
              firstName: user.firstName,
              lastName: user.lastName,
              email: user.email,
              avatarUrl: user.avatarUrl,
            }}
            onSubmit={handleUpdateProfile}
            onCancel={() => {
              setIsEditing(false);
              setValidationErrors([]);
            }}
            validationErrors={validationErrors}
          />
        ) : (
          // View mode: Show card
          <UserProfileCard
            profile={profileViewModel}
            onEdit={() => setIsEditing(true)}
          />
        )}
      </main>
    </div>
  );
}

/**
 * Key Learnings from this file:
 *
 * 1. ✅ ORCHESTRATION ONLY
 *    - We coordinate flow between components
 *    - We manage local UI state (isEditing)
 *    - We delegate to domain logic
 *
 * 2. ❌ NO BUSINESS LOGIC
 *    - No string formatting (use formatFullName from logic)
 *    - No age calculation (use calculateAge from logic)
 *    - No validation rules (use validateProfileUpdate from logic)
 *
 * 3. ✅ CLEAR DEPENDENCIES
 *    - Import from @/domains/user/profile (not direct file imports)
 *    - Use types from .spec.ts
 *    - Use functions from .logic.ts
 *    - Use components from .ui.tsx
 *
 * 4. ✅ SINGLE RESPONSIBILITY
 *    - This file: Page assembly and flow coordination
 *    - profile.logic.ts: Business rules
 *    - profile.ui.tsx: Presentation
 *
 * This is S-SDD in action! 🎯
 */

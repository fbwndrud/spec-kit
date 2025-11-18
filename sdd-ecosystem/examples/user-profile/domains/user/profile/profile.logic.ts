/**
 * User Profile Domain - Business Logic
 *
 * All functions in this file are PURE (no side effects)
 *
 * @module domains/user/profile
 */

import type {
  User,
  UserProfileViewModel,
  UpdateProfileInput,
  ProfileValidationResult,
} from './profile.spec';

/**
 * Transform User entity to ViewModel for presentation
 *
 * This is the core transformation that separates domain model from presentation
 *
 * @example
 * const user = { firstName: 'John', lastName: 'Doe', ... };
 * const viewModel = transformToViewModel(user);
 * // viewModel.fullName === 'John Doe'
 */
export function transformToViewModel(user: User): UserProfileViewModel {
  return {
    fullName: formatFullName(user),
    age: calculateAge(user.birthDate),
    email: user.email,
    avatarUrl: user.avatarUrl,
    memberSince: formatMemberSince(user.createdAt),
  };
}

/**
 * Format user's full name
 *
 * Pure function - no side effects
 *
 * @example
 * formatFullName({ firstName: 'Jane', lastName: 'Smith' })
 * // Returns: 'Jane Smith'
 */
export function formatFullName(user: Pick<User, 'firstName' | 'lastName'>): string {
  return `${user.firstName} ${user.lastName}`;
}

/**
 * Calculate user's age from birth date
 *
 * Handles leap years and month/day differences correctly
 *
 * @example
 * const birthDate = new Date('1990-01-15');
 * const age = calculateAge(birthDate);
 * // Returns: current age (e.g., 34 in 2024)
 */
export function calculateAge(birthDate: Date): number {
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  // Adjust if birthday hasn't occurred this year yet
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age;
}

/**
 * Format member since date
 *
 * @example
 * const date = new Date('2020-03-15');
 * formatMemberSince(date);
 * // Returns: 'March 2020'
 */
export function formatMemberSince(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
  };

  return date.toLocaleDateString('en-US', options);
}

/**
 * Validate profile update input
 *
 * Business rules:
 * 1. Email must be valid format
 * 2. First/last name must be at least 2 characters
 * 3. Avatar URL must be valid URL (if provided)
 *
 * @example
 * const result = validateProfileUpdate({
 *   email: 'invalid-email',
 *   firstName: 'A',
 * });
 * // result.isValid === false
 * // result.errors === ['Invalid email format', 'First name must be at least 2 characters']
 */
export function validateProfileUpdate(input: UpdateProfileInput): ProfileValidationResult {
  const errors: string[] = [];

  // Email validation
  if (input.email !== undefined && !isValidEmail(input.email)) {
    errors.push('Invalid email format');
  }

  // First name validation
  if (input.firstName !== undefined && input.firstName.length < 2) {
    errors.push('First name must be at least 2 characters');
  }

  // Last name validation
  if (input.lastName !== undefined && input.lastName.length < 2) {
    errors.push('Last name must be at least 2 characters');
  }

  // Avatar URL validation
  if (input.avatarUrl !== undefined && !isValidUrl(input.avatarUrl)) {
    errors.push('Avatar URL must be a valid URL');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Check if email format is valid
 *
 * Internal helper function (not exported)
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Check if URL format is valid
 *
 * Internal helper function (not exported)
 */
function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

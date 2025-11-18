/**
 * User Profile Domain - Type Definitions
 *
 * @module domains/user/profile
 */

/**
 * User entity from database
 */
export interface User {
  /** Unique user identifier */
  id: string;

  /** User's first name */
  firstName: string;

  /** User's last name */
  lastName: string;

  /** User's email address */
  email: string;

  /** User's birth date */
  birthDate: Date;

  /** User's avatar URL (optional) */
  avatarUrl?: string;

  /** Account creation timestamp */
  createdAt: Date;
}

/**
 * User profile view model for presentation layer
 *
 * This is what the UI actually receives and displays
 */
export interface UserProfileViewModel {
  /** Full name (formatted as "FirstName LastName") */
  fullName: string;

  /** Calculated age in years */
  age: number;

  /** Email address */
  email: string;

  /** Avatar URL (if available) */
  avatarUrl?: string;

  /** Member since (formatted date) */
  memberSince: string;
}

/**
 * Input for updating user profile
 */
export interface UpdateProfileInput {
  /** Updated first name (optional) */
  firstName?: string;

  /** Updated last name (optional) */
  lastName?: string;

  /** Updated email address (optional) */
  email?: string;

  /** Updated avatar URL (optional) */
  avatarUrl?: string;
}

/**
 * Validation result for profile updates
 */
export interface ProfileValidationResult {
  /** Whether the input is valid */
  isValid: boolean;

  /** List of validation errors */
  errors: string[];
}

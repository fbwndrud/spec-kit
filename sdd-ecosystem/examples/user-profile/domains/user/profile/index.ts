/**
 * User Profile Domain - Public API
 *
 * This file defines what is exposed from the profile domain.
 * Other parts of the application should only import from this file.
 *
 * @module domains/user/profile
 */

// ===== Types =====
export type {
  User,
  UserProfileViewModel,
  UpdateProfileInput,
  ProfileValidationResult,
} from './profile.spec';

// ===== Business Logic =====
export {
  transformToViewModel,
  formatFullName,
  calculateAge,
  formatMemberSince,
  validateProfileUpdate,
} from './profile.logic';

// ===== UI Components =====
export { UserProfileCard, UserProfileForm } from './profile.ui';

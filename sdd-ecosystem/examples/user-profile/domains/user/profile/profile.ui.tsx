/**
 * User Profile Domain - UI Components
 *
 * @module domains/user/profile
 */

import type { UserProfileViewModel, UpdateProfileInput } from './profile.spec';
import { useState } from 'react';

/**
 * User Profile Card Component
 *
 * Displays user profile information in a card format
 *
 * @example
 * <UserProfileCard
 *   profile={profileViewModel}
 *   onEdit={() => setIsEditing(true)}
 * />
 */
interface UserProfileCardProps {
  profile: UserProfileViewModel;
  onEdit?: () => void;
}

export function UserProfileCard({ profile, onEdit }: UserProfileCardProps) {
  return (
    <div className="user-profile-card">
      {profile.avatarUrl && (
        <img
          src={profile.avatarUrl}
          alt={profile.fullName}
          className="profile-avatar"
        />
      )}

      <div className="profile-info">
        <h2>{profile.fullName}</h2>
        <p className="profile-age">Age: {profile.age}</p>
        <p className="profile-email">{profile.email}</p>
        <p className="profile-member-since">Member since {profile.memberSince}</p>
      </div>

      {onEdit && (
        <button onClick={onEdit} className="edit-button">
          Edit Profile
        </button>
      )}
    </div>
  );
}

/**
 * User Profile Form Component
 *
 * Form for editing user profile
 * Includes client-side validation feedback
 *
 * @example
 * <UserProfileForm
 *   initialValues={currentProfile}
 *   onSubmit={handleUpdateProfile}
 *   onCancel={() => setIsEditing(false)}
 * />
 */
interface UserProfileFormProps {
  initialValues?: UpdateProfileInput;
  onSubmit: (values: UpdateProfileInput) => void;
  onCancel?: () => void;
  validationErrors?: string[];
}

export function UserProfileForm({
  initialValues = {},
  onSubmit,
  onCancel,
  validationErrors = [],
}: UserProfileFormProps) {
  const [formData, setFormData] = useState<UpdateProfileInput>(initialValues);

  const handleChange = (field: keyof UpdateProfileInput, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="user-profile-form">
      {validationErrors.length > 0 && (
        <div className="validation-errors">
          <ul>
            {validationErrors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="form-group">
        <label htmlFor="firstName">First Name</label>
        <input
          id="firstName"
          type="text"
          value={formData.firstName || ''}
          onChange={(e) => handleChange('firstName', e.target.value)}
          placeholder="Enter first name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="lastName">Last Name</label>
        <input
          id="lastName"
          type="text"
          value={formData.lastName || ''}
          onChange={(e) => handleChange('lastName', e.target.value)}
          placeholder="Enter last name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={formData.email || ''}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="Enter email address"
        />
      </div>

      <div className="form-group">
        <label htmlFor="avatarUrl">Avatar URL</label>
        <input
          id="avatarUrl"
          type="url"
          value={formData.avatarUrl || ''}
          onChange={(e) => handleChange('avatarUrl', e.target.value)}
          placeholder="Enter avatar URL"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-button">
          Save Changes
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="cancel-button">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

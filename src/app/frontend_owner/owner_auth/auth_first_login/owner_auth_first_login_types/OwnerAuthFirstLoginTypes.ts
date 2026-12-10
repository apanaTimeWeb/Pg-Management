import type { FormEvent } from 'react';

/** Presentation props for the existing single-password form; no new auth contract. */
export interface OwnerAuthFirstLoginFormProps {
  newPassword: string;
  showPassword: boolean;
  error: string;
  loading: boolean;
  onPasswordChange: (value: string) => void;
  onShowPasswordChange: (visible: boolean) => void;
  onSubmit: (event: FormEvent) => void;
}

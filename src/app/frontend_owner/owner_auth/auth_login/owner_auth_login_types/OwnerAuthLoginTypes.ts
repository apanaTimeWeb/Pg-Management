import type { FormEvent } from 'react';

/** Existing form values and callbacks; no new authentication contract. */
export interface OwnerAuthLoginFormProps {
  email: string;
  password: string;
  showPassword: boolean;
  error: string;
  loading: boolean;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onShowPasswordChange: (visible: boolean) => void;
  onSubmit: (event: FormEvent) => void;
}

export interface OwnerAuthLoginDemoProps {
  email: string;
  password: string;
}

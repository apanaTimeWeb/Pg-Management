import type { FormEvent } from 'react';
import type { SessionUser } from '@/lib/types';

export interface OwnerAuthForcePasswordChangeModalProps {
  user: SessionUser | null;
  onSuccess: () => void;
}

export interface OwnerAuthForcePasswordChangeFormProps {
  password: string;
  confirmPassword: string;
  error: string;
  loading: boolean;
  onPasswordChange: (value: string) => void;
  onConfirmPasswordChange: (value: string) => void;
  onSubmit: (event: FormEvent) => void;
}

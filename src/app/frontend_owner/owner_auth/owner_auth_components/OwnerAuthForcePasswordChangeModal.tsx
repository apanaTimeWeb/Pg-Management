'use client';

import { useOwnerAuthForcePasswordChange } from '@/app/frontend_owner/owner_auth/owner_auth_hooks/useOwnerAuthForcePasswordChange';
import type { OwnerAuthForcePasswordChangeModalProps } from '@/app/frontend_owner/owner_auth/owner_auth_types/OwnerAuthForcePasswordChangeTypes';
import { OwnerAuthForcePasswordChangeHeader } from '@/app/frontend_owner/owner_auth/owner_auth_components/OwnerAuthForcePasswordChangeHeader';
import { OwnerAuthForcePasswordChangeForm } from '@/app/frontend_owner/owner_auth/owner_auth_components/OwnerAuthForcePasswordChangeForm';

/** Shared Owner auth modal; not a standalone route. State is initialized before the original visibility condition. */
export function OwnerAuthForcePasswordChangeModal({ user, onSuccess }: OwnerAuthForcePasswordChangeModalProps) {
  const { password, setPassword, confirmPassword, setConfirmPassword, error, loading, handleSubmit } = useOwnerAuthForcePasswordChange(onSuccess);

  if (!user || !user.mustChangePassword) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card border border rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in motion-safe:duration-300">
        <OwnerAuthForcePasswordChangeHeader />

        <OwnerAuthForcePasswordChangeForm password={password} confirmPassword={confirmPassword} error={error} loading={loading} onPasswordChange={setPassword} onConfirmPasswordChange={setConfirmPassword} onSubmit={(event) => handleSubmit(event, user)} />
      </div>
    </div>
  );
}

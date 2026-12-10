import { Lock } from 'lucide-react';

/** Original modal heading and security explanation. */
export function OwnerAuthForcePasswordChangeHeader() {
  return (
        <div className="p-6 bg-gradient-to-br from-orange-500/10 to-red-500/5 border-b border text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl"></div>
          <div className="w-16 h-16 bg-card/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-orange-500/30">
            <Lock className="w-8 h-8 text-orange-500" />
          </div>
          <h2 className="text-xl font-bold text-primary">Security Requirement</h2>
          <p className="text-sm text-secondary mt-1 max-w-xs mx-auto">
            Since this is your first time logging in, you must change the temporary password provided to you.
          </p>
        </div>
  );
}

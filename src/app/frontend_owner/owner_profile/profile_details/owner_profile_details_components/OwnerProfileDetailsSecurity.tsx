import { OwnerProfileDetailsPassword } from './OwnerProfileDetailsPassword';
import { OwnerProfileDetailsTwoFactor } from './OwnerProfileDetailsTwoFactor';

/** Compose existing password and 2FA presentations. */
export function OwnerProfileDetailsSecurity() {
  return (
              <div className="p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-xl font-bold text-primary mb-8">Security & 2FA</h2>
                
                <div className="space-y-8">
                  {/* Password Section */}
                  <OwnerProfileDetailsPassword />

                  {/* 2FA Section */}
                  <OwnerProfileDetailsTwoFactor />
                </div>
              </div>
  );
}

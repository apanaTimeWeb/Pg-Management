/** Original uncontrolled inputs and defaults; no persistence or validation added. */
export function OwnerProfileDetailsFields() {
  return (
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-secondary mb-2">First Name</label>
                      <input data-testid="owner_profile_details-fields-first-name" type="text" defaultValue="Admin" className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20 transition-all outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-secondary mb-2">Last Name</label>
                      <input data-testid="owner_profile_details-fields-last-name" type="text" defaultValue="Owner" className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20 transition-all outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-secondary mb-2">Gender</label>
                      <select data-testid="owner_profile_details-fields-gender" className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20 transition-all outline-none">
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-secondary mb-2">Date of Birth</label>
                      <input data-testid="owner_profile_details-fields-date-of-birth" type="date" className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20 transition-all outline-none" />
                    </div>
                  </div>
  );
}

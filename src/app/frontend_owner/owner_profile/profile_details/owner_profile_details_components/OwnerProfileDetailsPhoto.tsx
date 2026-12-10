import { Camera } from 'lucide-react';

/** Original avatar and unwired camera control. */
export function OwnerProfileDetailsPhoto() {
  return (
                  <div className="flex flex-col items-center gap-3">
                    <div className="relative">
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#1A3A5C] to-[#2D7D9A] flex items-center justify-center text-white text-4xl font-bold border-4 border-white shadow-lg">
                        O
                      </div>
                      <button data-testid="owner_profile_details-photo-camera" className="absolute bottom-0 right-0 p-2 bg-[#F5A623] text-white rounded-full shadow-md hover:scale-105 transition-transform">
                        <Camera className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Profile Photo</span>
                  </div>
  );
}

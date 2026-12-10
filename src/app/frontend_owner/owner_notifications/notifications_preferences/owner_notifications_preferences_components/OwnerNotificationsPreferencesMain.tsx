'use client';

import { OwnerNotificationsPreferencesHeader } from './OwnerNotificationsPreferencesHeader';
import { OwnerNotificationsPreferencesList } from './OwnerNotificationsPreferencesList';
import { OwnerNotificationsPreferencesSave } from './OwnerNotificationsPreferencesSave';

/** Compose the original uncontrolled sample channel settings. */
export default function OwnerNotificationsPreferencesMain() {
  return (
        <div className="bg-card rounded-2xl shadow-sm border border-border/50 p-6 md:p-8">
          <div className="max-w-3xl">
            <OwnerNotificationsPreferencesHeader />
            <OwnerNotificationsPreferencesList />
            <OwnerNotificationsPreferencesSave />
          </div>
        </div>
  );
}

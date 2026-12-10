export type ProfileTab = 'personal' | 'pg_info' | 'contact' | 'security' | 'sessions' | 'notifications';

/** Keep the existing optional string input contract for the Main. */
export interface OwnerProfileDetailsProps { initialTab?: string }
export interface OwnerProfileDetailsTabsProps { activeTab: string; setActiveTab: (tab: ProfileTab) => void }

import { INBOX_CATEGORIES } from '../owner_notifications_inbox_constants/OwnerNotificationsInboxConstants';

/** Existing category buttons remain unwired. */
export function OwnerNotificationsInboxCategories() {
  return (
    <>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 mt-8">Categories</h3>
            <div className="space-y-2">
              {INBOX_CATEGORIES.map(cat => (
                <button data-testid={`owner_notifications_inbox-categories-${cat.name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '')}`} key={cat.name} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold text-[var(--text-disabled)] hover:text-primary hover:bg-page transition-colors">
                  <cat.icon className="w-4 h-4 text-gray-400" />
                  {cat.name}
                </button>
              ))}
            </div>
    </>
  );
}

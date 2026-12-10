// Internal browser demo seed initialization; called only after the host's window guard.
export function prepareOwnerSeed(OWNER_ID: string, OWNER_SEED_KEY: string): boolean {
  // Check if properties for THIS owner already exist
  const existingProps = localStorage.getItem('spg_properties');
  if (existingProps) {
    try {
      const props = JSON.parse(existingProps);
      if (Array.isArray(props) && props.some((p: any) => p.ownerId === OWNER_ID)) return false;
    } catch (_) {}
  }
  
  const isSeeded = localStorage.getItem(OWNER_SEED_KEY);
  if (isSeeded) {
    // Clear old stale seed for different owner
    localStorage.removeItem(OWNER_SEED_KEY);
  }

  return true;
}

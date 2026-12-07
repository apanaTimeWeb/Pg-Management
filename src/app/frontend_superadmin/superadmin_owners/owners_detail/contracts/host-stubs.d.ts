// Actual dynamic route input for the owner detail preview; not proof of server authorization.
import type { ReactNode } from 'react';
export interface SuperadminOwnersDetailHostInput {
  id: string;
  /** Optional host navigation element; isolated presentation has a native anchor fallback. */
  backLink?: ReactNode;
}

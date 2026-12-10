import { OWNER_DOCUMENTS_DIRECTORY_ROUTES } from './documents_directory/owner_documents_directory_url_config';

/** Pure Documents domain routes; the leaf owns the existing Document Vault. */
export const OWNER_DOCUMENTS_ROUTES = {
  page: '/frontend_owner/owner_documents',
  directory: OWNER_DOCUMENTS_DIRECTORY_ROUTES.page,
  legacy: OWNER_DOCUMENTS_DIRECTORY_ROUTES.legacy,
} as const;

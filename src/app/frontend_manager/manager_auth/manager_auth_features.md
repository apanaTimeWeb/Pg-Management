# Manager Authentication — domain source ownership

Login and first-login are one authentication lifecycle, with separate local submodules `auth_login` and `auth_first_login`. Legacy route entry pages, error/loading boundaries and URL exports remain at manager_login and manager_first_login. Do not register new route paths: ManagerRequireManager checks literal `/manager/login` and `/manager/first-login`; proxy publicPaths includes `/manager/login`; no manager login or first-login rewrite/redirect was present in baseline next.config.ts. Existing pathname mismatch is not repaired. Shared services and role host composition remain in place pending exhaustive consumer closure. See manager_auth_retained_dependencies.md. Full rule compliance NOT_VERIFIED.

## E.02a — Host-integrated authentication modal ownership

`manager_auth_components/ManagerForcePasswordChangeModal.tsx` owns the existing host-integrated forced password-change action. It is distinct from the first-login screen and stays mounted by ManagerLayout in exactly the existing position. The component blob is unchanged; the sole verified shell consumer imports its new direct absolute path. Shared LoginAuth/LoginSession, validation, session write, callback and visual behavior are unchanged. No new route, feature, auth consolidation or permission change. Host guard, ManagerGuards, session hook and property context remain in place. Full authentication and UI/UX certification NOT_VERIFIED.


## E.02b — Authentication service ownership

`manager_auth_api/ManagerAuthApi.ts` is the unchanged existing auth service. `ManagerApi` imports this canonical file and still spreads the same `authApi` methods. Login and first-login callers, storage keys, credentials, errors and session writes are unchanged. `ManagerSession` remains role-level session plumbing; shared LoginAuth/LoginSession and forced-change behavior remain separate. Aggregate coupling and full portability NOT_VERIFIED.

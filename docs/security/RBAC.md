# Role-based access control — B06
Draft; deny by default. Roles scoped to workspace; assignments constrain SC access.
| Action | Employee/technician | Manager | Workspace admin |
|---|---|---|---|
| Capture/edit own entries | Yes, authorized context | Own only if assigned | Own only if assigned |
| Read own shifts | Yes | Own | Own |
| Read shared SC | Assigned only | Explicit department/SC scope | Explicit operational scope only |
| Review team reports | No unless delegated | Authorized scope | Explicit grant |
| Raw audio/photos of others | No by default; explicit shared SC media grant | Explicit evidence grant | Explicit evidence grant |
| Complete/reopen SC | Assigned permission; resolve active sessions | Authorized grant | Authorized grant |
| Manage memberships/roles | No | No by default | Yes, audited |
| Retention/deletion approval | Request | Delegated if approved | Policy-authorized |
| Private contribution analysis | Own only | No access to others' private reports | No routine access |
Platform operator has no routine content access; exceptional support access time-limited, approved and audited. Admin role is not blanket content access. Separate permission keys: entry:create/read/update, sc:read/assign/complete/reopen, media:read, report:read/export, membership:manage, retention:manage. Enforce server-side on each object and export; no cross-tenant joins. Explicit grants expire/revoke; prevent self-escalation and last-admin lockout. Audit membership, assignment, export and sensitive access changes. Offline grants provisional. Test role × action × tenant × assignment matrix including revoked users and guessed IDs. Exact department scope and shared media policy pending owner approval.

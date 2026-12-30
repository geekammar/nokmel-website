# LEGAL-TRUST-01 — Draft review and release gates

Status: proposed implementation for owner/lead review, not final legal text or Meta compliance approval. No production or hosting changes are authorized by this document.

## Scope and ownership

- Existing /privacy and /terms remain editable in the predefined Content & SEO CMS, with draft/preview/publish and existing schema compatibility (six sections per page). Improved source defaults are review drafts. Published database overrides remain unchanged and may still display the old copy; use the existing owner editor after review. No migration, data reset or automatic CMS publication.
- /contact already exists; use the existing owner Settings public contact fields. Set a real monitored contact email and verify delivery before an external reviewer is invited. No invented address.
- /data-deletion and /security have code-reviewed bilingual guidance, public access without a product account, links in the footer, and the same owner-configured contact email. The new pages have no tracking tag, remain noindex, and are not yet in the sitemap. They are not general CMS entries: procedural/security claims should be updated by a reviewed change, not arbitrary editable HTML. No new CMS or role.
- These pages explain how to submit a request; they do not implement deletion, a ticket intake database, Meta callback, or completion tracking. No public form that collects more personal data.

## Before approving any release or sending the URLs to Meta

1. Confirm actual public hosting, HTTPS, accessibility without deployment protection/login, existing contact channel, and the approved deployment revision.
2. Confirm who legally operates Nokmel; no incorporated entity, registration number, certification, address, privacy mailbox or compliance claim is invented.
3. Review the Arabic privacy/terms copy and prepare matching approved English text for the actual app and site. Confirm data categories, purposes, exact providers, roles, transfers, retention periods including backups, and deletion process with engineering and a qualified legal reviewer. The code still shows the draft notice; removing it requires a separate explicit approval.
4. Set and monitor the existing Settings contact email; operationally exercise intake, identity/authorization checking, store scope, action, exceptions, confirmation, and evidence on a synthetic request. Do not add a self-service deletion button until it can perform the real workflow.
5. Messenger launch additionally requires real permission review, business verification when applicable, and the app-side Meta deletion/deauthorization flows per the current App Dashboard requirements. Verify signatures, safely identify the affected channel identity and tenant, prevent cross-store deletion, record status with opaque identifiers, and test revocation and retries. The marketing website is not a webhook host and does not manage commerce tokens.
6. Keep existing noindex/launch controls, analytics and Telegram settings unchanged. Consider indexing final trust pages only in a reviewed release.
7. Run existing GitHub Actions checks, new public route tests, and verify Android mobile links; no claim of live acceptance until verified. No change to the commerce repository from this PR.

## Developer source for Meta review

- https://developers.facebook.com/docs/facebook-login/overview/
- https://developers.facebook.com/docs/development/create-an-app/app-dashboard/data-deletion-callback/
- https://developers.facebook.com/docs/app-review/

Re-check current documentation and actual dashboard options with the Meta app before submission. A public URL alone does not demonstrate readiness or approval.

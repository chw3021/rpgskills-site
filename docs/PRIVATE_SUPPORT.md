# Project hub private support

The GitHub Pages hub imports `/rpgskills-site/support-client-v1.js` on demand. The normal Pages build creates it with the public Firebase browser settings already used for the community. Deploy a compatible client before updating the hub. Keep admin credentials, lookup codes and customer messages out of the repositories.

## Operating the inbox

Open [the operator page](https://chw3021.github.io/ko/support/admin/) and sign in with an approved Google account. The session lasts only while this page stays open. Load older batches if needed. Replies are visible immediately on the next lookup. Guests who enter an email receive a one-time first-reply notice. The notice contains no lookup code. A new answer replaces the previous answer. After deleting a thread, its message and reply cannot be recovered through the site.

Admin access requires a verified Google login and an explicit boolean true at `hubSupport/admins/<Firebase Auth UID>`. Use the Firebase console to review and grant or revoke individual UIDs. First verify the identity and Google provider in Authentication. No site visitor can write this allowlist. Never set read or write permissions on the database root or the whole support subtree.

## Guest access

Each ticket is addressed by a 192-bit random bearer code. Possession of this code grants read and delete access to that ticket, including its reply. The hub never puts the code in navigation URLs or browser storage. There is no identity recovery. Project operators with database access can see codes and content. The data is not end-to-end encrypted.

New tickets and one of twelve rate slots are written as a single atomic update. Rules bind each slot to one receipt and require server time with a 60-second cooldown per slot. This is a shared capacity limit, not a per-user guarantee. A slot retains only the last code and timestamp until reuse. Watch Realtime Database usage in the Firebase console. If abuse exhausts the shared limit, consider a dedicated managed submission service with individual throttling.

## Verification

Run a local Realtime Database emulator on loopback port 9127, then run `npm run test:support`. The test replaces the support subtree and rules only in the local demo namespace. Use `TEST_DB_PORT` for another local port. Also run `npm run build`. Rules are deployed separately with `firebase deploy --only database --project rpgskills-fa855` after comparing live rules and preserving existing scopes. The site deployment does not publish security rules.

## Email notifications

The private, time-driven Apps Script project "chw3021 Support Mail" runs under the approved operator account. Its source and manifest live in `scripts/support-mail/`. Copy the two files to the private project on changes, review the diff and run `installSupportMail` once. A GitHub push does not update that project. Do not publish the script as a web app. It uses the effective user's OAuth grant for Firebase, not a credential in site code. Keep editor access private.

- Every five minutes the job checks the private Firebase mail queues. New tickets generate an operator notification with the batch count and a link to the authenticated inbox.
- Only an opted-in visitor gets a first-reply notice. It contains a general lookup link, never the lookup code, request, reply text or other recipients. The sender address is visible. Edits do not trigger further email. A provided address is not independently verified.
- The recipient is stored separately at `hubSupport/mail/recipients`. Client reads are denied. The worker removes the address after sending. Deleting a request clears all corresponding mail records. A message already handed to the sender cannot be recalled.
- If delivery stalls, inspect Apps Script Executions and Triggers. Pending work is retried when quota returns. The script lock prevents concurrent delivery. Temporary sent markers suppress duplicates on acknowledgement retries. Delivery can still be duplicated after an interruption between mail service acceptance and recording the marker.
- Run `node scripts/support-mail/test.mjs` for offline delivery tests and the database emulator suite for write and privacy rules. Use only the operator's own address in live tests.

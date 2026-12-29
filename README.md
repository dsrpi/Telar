# Telar — Personal CRM v1.0
**Build meaningful connections, remember the details, and follow through.**

Telar is a deploy-ready, local-first progressive web app (PWA). No account, API key, build process, database, or external service is required for this first version.

## Install it on your iPhone

1. Extract this ZIP. Upload the extracted files to a static web host with HTTPS enabled. Make sure `index.html` is at the root of the published app (do not upload just index.html).
2. Open the resulting HTTPS URL in Safari on your iPhone. Check that the dashboard loads.
3. Tap Share, then **Add to Home Screen** and confirm. Launch Telar from the new icon while online at least once; this lets the service worker cache the app shell.
4. Start in **Explore demo** to test the fictional workspace. Exit demo before entering real contacts. The demo is separate and temporary.
5. Open Settings and set your name, contact circles and weekly interaction goal. Add real contacts, log conversations and create commitments as you go.

You can use the same URL on your Mac. Each browser/installed instance stores its own local workspace; the two devices do not sync automatically.

## What works in V1

- Complete contact profiles: names and remembered aliases, company, role, industry, email, phone, alternate contact methods, website, manual social link, full address, birthday, one-time important date, meeting context, notes, categories, keyword tags, favorites, and preferred communication.
- Search names, aliases, company, tags, contact details, interaction notes, related event details and date terms. Sort and filter by circle, tag, favorites, date met/added/last interaction/next follow-up/last updated/birthday/important date.
- Follow-up agenda: recurring contact frequency, custom dates, overdue/today/upcoming views, separate commitments, completion and reopening. A new contact defaults to a 30-day frequency; you can change or disable it per contact.
- Journal: record real meetings, calls, messages, events and notes; organize contacts into networking events.
- Opportunity pipeline: identified, contact established, in progress, completed; link opportunities with contacts, target dates and next actions.
- Network map: add known connections between contacts manually, filter by circle, select a contact to focus. The overview shows up to 30 nodes to keep the graph readable; the People list contains all contacts.
- Weekly goals, progress ring, milestone badges and achievement celebrations (can be disabled). These measure your recorded actions, not the worth of people or the quality of relationships.
- Birthdays and important dates scheduled within the next 30 days. February 29 birthdays display on February 28 in non-leap years.
- CSV contact import/export, full JSON backup and restore, duplicate checks, and reset with confirmation.
- Install manifest, Apple touch icon, offline shell service worker and responsive desktop/mobile layouts.

## Backups and privacy — important

Your data is stored in localStorage in the browser/installed app for the specific hosting origin. It is **not encrypted** and is not sent to an application server. Clearing site data, uninstalling the app, changing domain, browser storage eviction or losing a device may lose your data. Protect your device and export a full JSON backup regularly via Settings → Export backup. Backups contain personal data; keep them in a trusted private location.

To move from iPhone to Mac (or vice-versa), export the full JSON backup, transfer it securely, then use Settings → Restore JSON and confirm replacement. This is manual transfer, not synchronization. CSV only transfers contact fields and does not include interactions, links, events, commitments or opportunities. CSV import skips duplicates (same email, or same name/company when no email is provided). It does not merge records.

V1 does not provide user accounts, authentication, server-side storage, cloud synchronization, automated email or LinkedIn access, push notifications, or background monitoring. Select email/phone links to open your device's respective apps. No external accounts are connected. Follow-ups are displayed in Telar when you open it.

## Optional: run locally on a Mac

Open Terminal in the extracted directory and run:

```sh
python3 -m http.server 8080
```

Then open http://localhost:8080 in a browser on that machine. Never open index.html directly via file:// because browser modules and PWA service workers need an HTTP origin. For iPhone installation, publish to an HTTPS web host.

## Files

- index.html — App shell
- style.css — Responsive interface
- app.js — Views, forms, local storage, workflows
- core.js — Data model, search, schedule, date, import/export and validation
- manifest.webmanifest — PWA metadata
- sw.js — Offline cache and versioning (change the cache version when updating app assets)
- icons/ — PWA app icons
- tests/core.test.mjs — Automated data-model and import/export tests (optional; run `node tests/core.test.mjs`)

## V1 verification

20 automated tests passed, covering keyword and date search, follow-up calculation, commitments, birthdays, deletion/reference integrity, CSV round trips, JSON backup validation and restore logic. Desktop browser tests verified contact entry, local persistence after reload, search of interaction notes, recurring follow-up recalculation, commitment completion, opportunity stage changes, relationship map, milestone feedback, important dates and a successful JSON backup download. PWA metadata and icons were validated.

The browser preview connection closed while testing the file chooser during the end-to-end JSON restore test. The restore logic passed automated tests, but file selection and restore in a live browser, actual iPhone installation, mobile Safari layout, and offline relaunch after disconnecting the device remain to be tested. Test with fictional data first, and keep a backup before using the app for real work.

No real contacts, passwords, secrets, or API keys are bundled. Demo records are explicitly fictional and separate from the normal workspace.

Telar is a working name for this prototype, not a trademark or name-availability determination.

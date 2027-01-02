# Architecture

This repo is Rohan Khullar's personal site plus a handful of standalone side
projects that happen to live in the same tree. There are two build systems:
**npm/Next.js** for everything web, and **Gradle** for the Android apps.

## Web app (`src/`)

Next.js 16 (App Router) + TypeScript + Tailwind v4. `src/app/page.tsx` is the
single-page portfolio (Hero → About → Experience → Projects → Skills →
Contact, see `SITE_SPEC.md` for the content spec); everything else under
`src/app/` is a separate route tree bolted onto the same Next app.

```
src/
├── app/
│   ├── page.tsx, layout.tsx         portfolio landing page
│   ├── api/                         route handlers (see below)
│   ├── articles/[slug], blogs/[slug]  markdown content, rendered via src/lib/posts.ts
│   ├── handbook/                    a paid PDF handbook funnel (Razorpay checkout → email delivery)
│   ├── services/                    AI automation services offer page (packages, care plans, contact)
│   ├── resume-builder/              resume tailoring tool (parses + rewrites a resume with Claude)
│   ├── passport-photo/              paid AI passport photo maker (Gemini → crop → Razorpay → JPEG, see below)
│   ├── course/                      AI for PMs course: landing, week pages (content in src/lib/course)
│   ├── productshot/                 a distinct sub-product with its own login/session flow
│   │                                 via src/lib/auth + src/lib/supabase (see subroutes below)
│   ├── projects/                    small interactive demos embedded as pages
│   │                                 (chladni-plate, decision-dice, stock-analyzer,
│   │                                 studio/ — Open Studio, 13 client-only apps under
│   │                                 src/components/studio/: creative (photo, vector, video,
│   │                                 develop, motion, design) and work (pdf, docs, sheets,
│   │                                 slides, viewer, ocr, zip — a web port of reminder-app's
│   │                                 Works Enabler; shared readers/writers in src/lib/office/)),
│   │                                 plus all/ — lists every project (src/lib/projects.ts),
│   │                                 linked from the homepage's 8-item featured subset
│   ├── what-i-built-in-2026/        year page: best 2026 work, no employer names or prices
│   ├── will-you-go-on-a-date-with-me/  one-off novelty page (src/lib/date-invite.ts)
│   ├── privacy, terms, refund-policy, unsubscribe, sitemap.ts
│   ├── feed.xml, llms.txt, og        RSS feed, AI-search site map, default share image (route handlers)
│   └── globals.css
├── components/                      shared/page-level React components (Navbar, Hero,
│                                     About, Experience, Projects, Skills, Contact, Footer,
│                                     BottomNav, plus feature-specific ones like
│                                     HandbookCheckout, ShotReveal, ChladniPlate, DecisionDice,
│                                     ProjectGrid — the card grid + tag filter shared by
│                                     Projects.tsx (homepage) and app/projects/all/page.tsx)
│   └── home/                        the marble version of the home page (route /marbles, shown at
│                                     "/" when the cookie home=marbles is set by MarbleSwitch.tsx;
│                                     rewrite in next.config.ts). Same words, sections and order as
│                                     the normal page: content.ts holds the words both versions
│                                     share, so change them there. rails.ts: gap widths are the real
│                                     drop-off numbers. engine.ts: marble physics on canvas, loaded
│                                     after the page. Pictures in public/home.
├── lib/
│   ├── projects.ts                  the Project type + full project list, with a `featured`
│   │                                 flag marking the homepage's 8-item subset
│   ├── anthropic.ts                 Claude API client wrapper (used by resume-builder, news)
│   ├── supabase/                    client.ts / server.ts / admin.ts / middleware.ts / public.ts
│   │                                 — Supabase clients scoped by context (browser, RSC, admin, edge)
│   ├── auth/                        productshot's own auth: admin-allowlist.ts, cron.ts
│   ├── posts.ts, articles/          markdown/frontmatter content loading (gray-matter)
│   ├── razorpay.ts, resend.ts       payment (handbook checkout) and transactional email
│   ├── resume/                      parse.ts (PDF → text via unpdf/mammoth), tailor.ts
│   │                                 (Gemini rewrite), guard.ts (drops/flags unsupported claims), ResumePdf.tsx, fonts/
│   ├── shots/                       generate.ts, rotation.ts — productshot's content pipeline
│   ├── news/generate.ts             productshot's news summarization pipeline
│   ├── date-invite.ts               backing logic for the novelty date-invite page
│   └── theme-context.tsx, use-scroll-animation.ts   client-side UI helpers
├── content/blog/                    markdown blog source files
└── types/                           shared TypeScript types
```

### API routes (`src/app/api/*/route.ts`)

| Route | Purpose |
|---|---|
| `create-order`, `verify-payment` | Razorpay order creation + payment verification (handbook checkout) |
| `course/{order,verify,webhook,login,access-link,feedback}` | AI for PMs course: Razorpay order, checkout verify, Razorpay `payment.captured`/`order.paid` webhook (grants access if the tab closed; needs `RAZORPAY_WEBHOOK_SECRET`), emailed sign-in links, build feedback and testimonials (`course_feedback` table) |
| `passport-photo/{process,order,download}` | AI passport photo: Gemini edit + preview, Razorpay order, paid file render |
| `handbook/download`, `handbook/email` | deliver the paid PDF handbook, email it via Resend |
| `gift-tags/{order,download}` | printable Christmas gift tag pack sold at `/gift-tags` (file in `gift-tag-assets/`) |
| `kits/{order,verify,download,links}` | small paid downloads (AI Prompt Pack, AI PRD and Eval Kit) sold at `/products/[slug]`; catalog and prices in `src/lib/kits-catalog.ts`, files in the private Supabase table `kit_files`, buyers in `kit_purchases`; the course webhook also delivers kit orders |
| `date-invite` | backs the novelty date-invite page |
| `posts`, `posts/[slug]` | serve markdown blog/article content |
| `productshot/latest` | productshot's latest-content feed |
| `unsubscribe` | email unsubscribe link handler |

### `productshot/` subroutes (`src/app/productshot/*`)

A distinct sub-product sharing the main Next.js app and Supabase project, with
its own login/session flow (`src/lib/auth/`). Every route below reads data via
one of the context-scoped `src/lib/supabase/*` clients unless noted otherwise.

| Route | Purpose | Backing lib |
|---|---|---|
| `login/` | sign-in page | `@/lib/supabase/client` |
| `auth/callback/` | OAuth/session callback (route handler) | `@/lib/supabase/server` |
| `dashboard/` | landing page after login, guest banner for unauthenticated visits | `@/lib/supabase/public`, `@/lib/articles/fetch-posts` |
| `teardowns/`, `teardowns/[slug]/` | product-teardown articles, list + detail | `@/content/teardowns.ts` (not `src/lib` — static content module) |
| `articles/`, `articles/[slug]/` | general article feed, list + detail | `@/lib/articles/fetch-posts` |
| `news/` | productshot's news feed | `@/lib/supabase/public`, `@/lib/supabase/client`; generated by `src/lib/news/generate.ts` |
| `shots/` | productshot's core content pipeline output | `@/lib/supabase/public`, `@/lib/supabase/client`; generated by `src/lib/shots/generate.ts` + `rotation.ts` |
| `bookmarks/` | user's saved items | `@/lib/supabase/client` |
| `files/` | file management | `@/lib/supabase/client` |

### `journey/` (`src/app/journey/*`)

A journal, trips, reminders and notes web app, sharing the main Next.js app and Supabase
project but with its **own** email-OTP login (`src/app/journey/login`,
`src/app/journey/auth/callback`) — gated via `PROTECTED_RULES` in
`src/lib/supabase/middleware.ts` (this fork calls the file that wires
middleware into routing `src/proxy.ts`, not `middleware.ts` — see AGENTS.md).
It is deliberately **not a separate data store**: it reads/writes the exact
same rows `reminder-app`'s Android client already syncs to the same Supabase
project, via `src/lib/journey/{journal,itinerary}.ts`, which mirror
`JournalEntry.kt`/`ItineraryTrip.kt`/`ItineraryStop.kt`'s JSON payload shapes
byte-for-byte:

| Data | Table | Notes |
|---|---|---|
| Journal entries | `journal_entries` | `{id, user_id, payload, updated_at, deleted}`; upsert by default PK (`id`) |
| Trips / itinerary stops | `auto_scheduler_rows` | shared generic table, discriminated by `kind` = `itinerary_trip` / `itinerary_stop`; upsert `onConflict: "user_id,kind,id"` |
| Reminders | `reminders` | its own table (`id` uuid PK); `src/lib/journey/reminders.ts` mirrors `Reminder.kt`'s `occursOn`/`nextTrigger` and Done semantics |
| Notes | `auto_scheduler_rows` | `kind` = `note`; attachment names are kept untouched on save |
| Message templates / recipient lists | `auto_scheduler_rows` | `kind` = `template` / `recipient_list` (Auto Scheduler); CSV/vCard import |

The generic `auto_scheduler_rows` calls for the newer kinds live in
`src/lib/journey/rows.ts` (`itinerary.ts` predates it). Routes:
`entries/`, `trips/`, `calendar/` (month view across journal entries by
`entryDate`, trips and reminder occurrences), `reminders/`, `notes/`
(Keep-style board, autosave on close), `messages/`. `ReminderAlerts`
(`src/components/journey/`) optionally raises browser notifications for the
next 24h of reminders while a Journey tab is open; the phone's alarms stay
the real delivery path, picking up web edits on its next sync.

Signing in on web with the same email as the Android app pulls the same
data immediately — there's no separate account system to keep in sync.
Deliberately out of scope for the web client (Android-only for now):
photo/video/audio attachments (`journal-media` / `notes-media` buckets),
GPS-based location capture and photo-gallery entry suggestions, widgets,
and anything that sends or listens on the phone itself (scheduled
SMS/WhatsApp tasks, auto reply/forward, call features, Watch Sync).

### Data & external services

- **Supabase** — primary datastore, used both for the main site (content,
  productshot auth/sessions) and split by client context in `src/lib/supabase/`.
- **Anthropic (Claude) API** — powers resume tailoring and productshot's news
  generation, via `src/lib/anthropic.ts`.
- **Google Gemini API** — powers the CarBecho/Inspector Co-Pilot chat, called
  directly from `src/app/api/inspector/route.ts` (no SDK wrapper). `GEMINI_API_KEY`.
- **Razorpay** — handbook payment checkout.
- **Resend** — transactional email (handbook delivery, notifications).
- **Vercel** — hosting/deploy target (see `vercel` sections implied by CI, `next.config.ts`).

## CarBecho / Inspector Co-Pilot

A field inspector's used-car checklist tool, unlisted (noindex, not in
sitemap/nav). Two entry points share one backend:

- **`src/app/inspector/`** — the original voice-only Co-Pilot: ask a question
  (text/voice/photo), get one answer, spoken back if wanted. Also carries an
  explainer above the tool linking to `/carbecho`. `history/` shows the shared
  findings log (search + severity/section/has-photo filters).
- **`src/app/carbecho/`** — the interactive flow: job list → verify & pair →
  200-point checklist (8 sections, 40 rows, Yes/No only — no N/A) → report.
  `CarBechoFlow.tsx` is the flow/checklist; `InspectionChat.tsx` is the chat
  sheet available from every row (text + voice + photo in one composer; a
  reply can write straight to the checklist via a one-tap Mark button).
- **`src/lib/inspector/`** — shared logic: `flow.ts` (SECTIONS/JOBS/palette +
  `resolveChecklistItem`, which fuzzy-matches a chat reply to a checklist row
  when there's no row-context to bind to), `prompt.ts` (brand/section
  constants + the Gemini system prompt), `store.ts` (writes findings to
  Supabase via the admin/service-role client — the anon key stays read-only).
- **`src/app/api/inspector/`** — the one route both surfaces call. Tries
  `gemini-2.5-flash` then falls back to `gemini-3.5-flash-lite` on 429/503
  (Gemini quota is per-model, so this also doubles the effective free-tier
  cap); a 400 fails fast since it's a request-shape bug, not a quota issue.
  `findings/route.ts` persists to the `inspection_findings` Supabase table
  (thumbnail only, not the full-size photo).

## AI Passport Photo Maker (`/passport-photo`)

A paid micro-tool: selfie in, upload-ready passport photo out, ₹79 per photo
via the same Razorpay account as the handbook (`src/lib/razorpay.ts`).

- **`src/app/passport-photo/`** — the page. The browser downscales the selfie
  to 1280 px, then shows a watermarked preview with a draggable/zoomable crop
  frame at the preset's aspect and an oval head guide. A paid job is stashed
  in `sessionStorage` so a refresh doesn't make anyone pay twice.
- **`src/app/api/passport-photo/`** — `process` calls Gemini's image model
  (`gemini-2.5-flash-image`, then `gemini-3-pro-image-preview`;
  `PASSPORT_PHOTO_MODEL` overrides) to whiten the background and optionally
  add a suit/blazer, and returns the preview plus a **sealed token**: the clean
  image AES-256-GCM-encrypted (`src/lib/passport-photo/token.ts`, key from
  `PASSPORT_PHOTO_SECRET` or else derived from `RAZORPAY_KEY_SECRET`, 24 h
  expiry). `order` creates a Razorpay order whose `notes.job` is the token's
  hash. `download` verifies the signature, fetches the order to check it is
  paid and that `notes.job` matches the token, then crops and renders with
  `sharp` (`render.ts`): the single JPEG at exact pixels / 300 DPI, compressed
  under the preset's KB limit, and a 6 × 4 in print sheet.
- **No storage.** Nothing touches Supabase; the selfie only exists in the
  request and the browser. Presets live in `presets.ts` (35 × 45 mm ≤ 50 KB,
  2 × 2 in ≤ 240 KB). `process` is rate-limited hard (6 per 10 min per IP)
  because every preview costs an image generation before anyone pays.

## Issue Check (`/issue-check`)

An unlisted (noindex) phone page for field inspectors: send a photo or a
short video of a car part, get back which part it is and which issue to mark,
chosen only from the company's part/issue list. Ported from a Google Apps
Script prototype.

- **`src/app/issue-check/`** — the page. Photos are downscaled to 1280 px JPEG
  in the browser; videos (≤ 2 min) become 6–20 JPEG frames (one per ~4 s), so
  every request stays far below Vercel's 4.5 MB body cap and works with either
  model. Findings draw boxes on the frame they point at; each finding has
  Right/Wrong buttons (Wrong → pick the correct issue) that build the accuracy
  log.
- **`src/app/api/issue-check/`** — `route.ts` runs a check (Gemini
  `gemini-2.5-flash` → `gemini-3.5-flash-lite`, then Claude as fallback if
  `ANTHROPIC_API_KEY` is set; `ISSUE_CHECK_PROVIDER=claude` flips the order,
  `ISSUE_CHECK_CLAUDE_MODEL` overrides the model). `rate/route.ts` saves a
  rating (POST) and returns overall accuracy (GET).
- **`src/lib/issue-check/`** — `taxonomy.ts` loads the list, `analyze.ts`
  holds the prompt, provider calls and the mapping of the model's P-numbers /
  issue ids back onto the real list (anything invented is dropped),
  `access.ts` the optional shared code (`ISSUE_CHECK_CODE`; unset = open,
  still rate-limited).
- **`src/app/issue-check/history/`** — the shareable history log: every
  check (failed ones too) newest first, with the saved photo or video frames,
  boxes, the full answer and each finding's Right/Wrong verdict; search plus
  Photos / Videos / Marked wrong / Not rated / Failed filters, paged 20 at a
  time via `GET /api/issue-check/history`. Same `ISSUE_CHECK_CODE` gate.
- **Data** — the part/issue list (379 parts, 1,479 issues) is company data,
  so it is **not in this public repo**: it lives in the Supabase table
  `issue_check_parts` (`idx`, `path`, `issues` jsonb). Checks and ratings go
  to `issue_check_log` (`kind` = check | rating, ratings link via
  `check_id`; a check row also keeps the full findings, `error` if it failed,
  and `media` = `[{path, t}]`). The photo / video frames themselves are
  uploaded after the response (`after()`) to the private Storage bucket
  `issue-check-media` (`<check id>/<n>.jpg`); history serves them as 1-hour
  signed URLs. Both tables have RLS on with no policies — service role only.

## Weekly content routine (`ops/product-shots-weekly/`)

Not app code. The Sunday pipeline that writes the Shots question, News items,
blog post (`src/content/blog/`), teardown (`src/content/teardowns.ts`) and
LinkedIn post. `SKILL.md` is the pipeline, `checks/check.mjs` the publish
gates, and the `.md` / `.jsonl` files are its run-to-run state, which each run
commits back to `master`. It runs as a claude.ai cloud scheduled task;
`CLOUD.md` maps the original laptop paths and tools onto the cloud. Ignored by
ESLint.

## Android apps

Three Gradle modules under one root build (plus `sms-sorter-app/`, a separate build) (`settings.gradle.kts`), sharing a
common library:

- **`usage-core/`** — shared library both apps depend on: fetches/tracks
  Claude usage or session data used to compute the widgets' bars/timers.
- **`reminder-app/`** — started as a general reminders app (alarm scheduling
  via `AlarmScheduler`/`AlarmService`/`AlarmReceiver`/`NotificationHelper`,
  local storage in `ReminderStore`, Supabase sync via `SyncManager`) and a
  journal feature (`Journal*` — entries, media, calendar view, location,
  Supabase sync). Each `JournalEntry` carries an editable `entryDate`
  (independent of `createdAt`), settable via a date picker in
  `JournalEditActivity`, so a past or future day can be journaled for; the
  Journal calendar (`JournalCalendarActivity`) filters by `entryDate`.
  Photo/video/audio attachments sync across the signed-in user's devices via
  a private Supabase Storage bucket (`journal-media`, RLS-scoped per user
  folder — see `SupabaseClient.uploadStorageObject`/`downloadStorageObject`
  and `JournalSyncManager.syncMedia`), since the on-device AES encryption
  key (`JournalMediaStore`, Android Keystore-backed) is device-bound and
  can't travel between devices on its own. It has since grown an **Auto
  Scheduler**, a second distinct feature area for scheduling one-off/
  recurring outbound actions:
  - **`AutoTask`** (+ `AutoTaskStore`, `AutoTaskAdapter`, `AutoSchedulerActivity`,
    `EditAutoTaskActivity`) — a task list (Pending/Done/Failed tabs) that can
    schedule SMS, WhatsApp, Telegram, Email (modeled only), Reminder, Call, or
    Fake Call, one-off or recurring (Daily/Weekdays). Firing goes through
    `AutoTaskAlarmScheduler`/`AutoTaskAlarmReceiver`, with `AutoTaskFireRecorder`
    handling recurrence/retry bookkeeping shared across all three completion
    paths (sync dispatch, WhatsApp accessibility success, watchdog timeout).
    A task can opt into automatic retry-on-failure (`retryOnFailure`, up to 5
    attempts) or lock-screen retry (`AutoTaskLockRetryReceiver` polls every
    60s until unlocked rather than failing just for being locked).
  - **`ChatApp`/`ChatAppSender`** — generalized WhatsApp/Telegram sending via
    deep link (`wa.me` / `tg://resolve`) + `AutoTextAccessibilityService`
    driving the actual send, watched for completion by
    `AutoTextNotificationListenerService`.
  - **`RecipientList`/`RecipientListStore`/`RecipientListActivity`** and
    **`Template`/`TemplateStore`/`TemplateActivity`** — reusable recipient
    groups and message templates shared across scheduled tasks.
  - **Auto Reply** (`AutoReplySettings`, `AutoReplySettingsActivity`) — replies
    automatically to incoming WhatsApp/Telegram messages (picked up by
    `AutoTextNotificationListenerService`) and SMS (`SmsAutoReplyReceiver`,
    sent directly via `SmsManager` — no notification/accessibility dance
    needed there). Gating is shared across all three transports via
    `AutoReplyEngine`: a filter mode (Everyone vs. Specific people, via an
    allowed-senders list) with a separate always-wins ignored-senders list;
    per-sender custom reply rules (`AutoReplyRule`/`AutoReplyRuleStore`,
    edited via `AutoReplyRuleListActivity`/`EditAutoReplyRuleActivity`); a
    0–120s reply delay; a 1:1-vs-group toggle (off by default, WhatsApp/
    Telegram only); device-state gating (`AutoReplyConditions` — screen
    locked / charging / silent-DND / Bluetooth on, each independent and
    AND'd); and optionally replying to missed WhatsApp calls (detected
    heuristically from notification text). Telegram (`includeTelegram`) and
    SMS (`replyToSms`) are each off by default, matching the original
    WhatsApp-only behavior.
  - **Auto Forward** (`AutoForwardSettings`, `AutoForwardSettingsActivity`) —
    relays incoming WhatsApp (and Telegram, when Auto Reply's "Also watch
    Telegram" is on, since both features share the same listener) message
    text to a fixed number, also driven by `AutoTextNotificationListenerService`.
  - **Forward Call** (`ForwardCallSettings`, `ForwardCallSettingsActivity`,
    `ForwardCallReceiver`) — forwards a missed call's number as an SMS to a
    fixed number. Detection is heuristic (RINGING → IDLE without ever
    reaching OFFHOOK, the same pattern call-screening apps use, since
    Android has no distinct "missed call" broadcast of its own); the number
    itself comes from a `CallLog` query rather than the state-changed
    intent's own extra, which needs `READ_CALL_LOG` from Android 10 onward
    anyway.
  - **Call Auto Reply** (`CallReplySettings`, `CallReplySettingsActivity`,
    `CallReplyReceiver`) — texts the *caller* back once their call ends,
    instead of forwarding the number elsewhere. Reuses Forward Call's
    RINGING/OFFHOOK → IDLE heuristic; missed calls (never answered) and
    ended calls (answered then hung up) are each independently toggleable.
  - Recipient lists can also **import from a CSV or vCard file**
    (`RecipientImportParser`), not just one contact at a time via the
    system contact picker.
  - Custom repeat: `AutoTask.recurrence` has a `CUSTOM_DAYS` option on top
    of ONE_TIME/DAILY/WEEKDAYS, firing only on the days set in
    `AutoTask.customDays` (a day-of-week bitmask) — any subset of the week,
    not just Mon–Fri.
  - WHATSAPP/TELEGRAM tasks can carry a file **attachment**
    (`AutoTask.attachmentUri`, a persisted-permission `content://` URI).
    Since neither app's deep link supports pre-attaching media, an
    attached task skips the deep-link + accessibility-typed-send flow and
    hands off to the system share sheet instead, scoped to that app's
    package (`AutoTaskAlarmReceiver.sendAttachmentViaShareSheet`) — the
    recipient isn't pre-filled there, so the user picks the chat and taps
    send. SMS has no equivalent (no MMS API here), so it's WhatsApp/
    Telegram only.
  - **`AccountActivity`** — signatures and SMS-delay settings shared across
    the scheduler features, a full local backup/restore covering every
    Auto Scheduler data set (`BackupManager` — auto tasks, recipient
    lists, templates, auto-reply rules, and every settings screen, dumped
    generically via `SharedPreferences.getAll` so it doesn't need updating
    per new setting) on top of `MainActivity`'s existing reminders-only
    export, plus the installed app version (`versionName`/`versionCode`)
    at the bottom — the only place the app currently shows which build is
    installed. On top of that manual export, `backup_rules.xml` (API < 31)
    and `data_extraction_rules.xml` (API 31+) list the same files so
    Android's own auto-backup (Google account cloud backup, and
    device-to-device transfer) round-trips everything automatically on
    reinstall/new-device setup, without the user needing to remember to
    tap Backup first. `supabase_session` (the signed-in auth token) is
    deliberately excluded from both — it shouldn't silently restore onto
    a different device.
  - A third layer, on top of both of those: **`AutoSchedulerSyncManager`**
    mirrors `SyncManager`'s existing reminders-only cloud sync onto every
    Auto Scheduler data set, so it survives an uninstall/reinstall the same
    way reminders already do — tied to the signed-in account (email/OTP),
    not to Google's device backup. Auto tasks, recipient lists, templates,
    and auto-reply rules each sync as individual rows (last-write-wins by
    `updatedAt`, tombstoned deletes) through one shared Supabase table,
    `auto_scheduler_rows` (columns `user_id`/`kind`/`id`/`payload`/
    `updated_at`/`deleted`, RLS-scoped to `auth.uid() = user_id`), via a
    generic engine — `RowSyncEngine.sync()` — parameterized per store
    instead of one bespoke table + sync function per data set (the same
    "kind" discriminator also holds the five settings screens as whole-blob
    rows, dumped/restored via the shared `PrefsJson` helper `BackupManager`
    also uses, with change-tracking via `SettingsSyncMeta` since
    SharedPreferences has no update timestamp of its own). Triggered from
    `AutoSchedulerActivity.onResume()` (pull) and after every
    save/delete across the Auto Scheduler screens (push) — see
    `RowSyncEngine.recordDeletion` for the tombstone-before-delete calls
    that make deletions propagate instead of resurrecting.
  - **`FakeCallActivity`**, **`ClaudeAlertsActivity`** — the Fake Call task
    type's ringing screen, and a small alerts/status surface.
  - **Watch Sync** (`WatchSyncActivity`) — a third feature area: BLE sync,
    now with **two unrelated watch families**. The **Noise ColorFit Pulse 2
    Max** is working end to end as of 2026-09-07 (verified on hardware):
    pairing, the app-level bind, time sync, push notifications to the watch,
    battery read, and real-time heart rate. A second watch, a **FireBoltt
    100**, showed up in a later session speaking a completely different
    vendor protocol ("DaFit") — time sync and live steps/distance/calories
    are implemented for it, built from a real open-source (Gadgetbridge)
    reverse-engineering of the same protocol family rather than decompiling
    this watch's own app, and **not yet verified on hardware**. The screen
    remembers the synced watch in its own `watch_sync` prefs and reconnects
    on open via `getRemoteDevice(mac)` — no scan — regardless of which watch
    family it is.

    Neither watch implements the standard Current Time Service; each speaks
    its own private vendor service instead. The Pulse 2 Max's is a protobuf
    protocol reverse-engineered from the decompiled NoiseFit app, hand-encoded
    with no protobuf runtime dependency. The FireBoltt 100's ("DaFit"/CRRepa
    family — a different vendor than the Pulse 2 Max's zhapp SDK, though the
    NoiseFit app happens to bundle an unused copy of it too, for other Noise
    models) uses a simpler `FE EA <len> <cmd> <payload>` framing with no
    protobuf and, notably, no app-level bind handshake at all — only OS-level
    Bluetooth pairing is needed. For the Pulse 2 Max, pairing is two layers,
    both required: OS-level `createBond()` — connect with `TRANSPORT_LE`
    explicitly, never the 3-arg `connectGatt` overload's `TRANSPORT_AUTO`,
    since this watch is dual-mode — plus the vendor's own cmd 16/17/18 bind
    handshake. Nothing works until the watch is OS-paired, on either watch.

    Commands are *not* delivered by writing bytes to a characteristic:
    there's a header/ready/chunk handshake, a serialized GATT op queue
    (Android allows one outstanding GATT operation at a time), and
    multi-packet response reassembly. **Sequencing rule, learned the hard
    way: never queue a command directly after one the watch has to do real
    work for — chain it off that command's *reply*.** Doing otherwise cost
    this feature several sessions of debugging (cmd 48 was interrupting cmd
    18, silently killing every bind).

    **Read `reminder-app/WATCH_SYNC_PROTOCOL.md` before touching this** — it
    carries the full command catalog, the framing spec, the root-cause
    write-up of that bind bug, a list of theories that were wrong and why,
    and a "Which build are you running?" section explaining a class of
    failure that repeatedly looked like a protocol bug and wasn't.

  - **Itinerary Planner** (`ItineraryActivity`, `ItineraryCalendarActivity`,
    `EditItineraryTripActivity`, `EditItineraryStopActivity`) — a fourth
    feature area, one menu item ("Itinerary Planner") off `MainActivity`.
    `ItineraryTrip` (name + date range) and `ItineraryStop` (title, optional
    time, location, notes, `tripId` FK) each get their own JSON-file store
    (`ItineraryTripStore`/`ItineraryStopStore`, same atomic-write pattern as
    `ReminderStore`). The trip list (`ItineraryActivity`) shows every trip
    under "Upcoming"/"Past" section headers (`ItineraryTripAdapter`'s rows
    are a sealed `Header`/`Item`, not a flat trip list), upcoming first
    (soonest start date) then past (most recent first); each trip opens a
    day-by-day calendar (`ItineraryCalendarActivity`, mirroring
    `JournalCalendarActivity`'s `CalendarView` pattern, clamped to the
    trip's own date range and opening on the trip's start date rather than
    today). Renaming or deleting a trip is an overflow-menu action
    ("Edit trip") on that calendar screen, not on the list item itself —
    the list item's tap target is already taken by "open the calendar";
    editing/deleting a stop is a direct tap on it there instead, same as
    `Reminder`/`JournalEntry`. Stops are a visual plan only — no alarm/
    notification integration, unlike `Reminder`. Sync reuses the Auto Scheduler's
    generic plumbing (`ItinerarySyncManager` → `RowSyncEngine.sync(...)`
    against the shared `auto_scheduler_rows` table, kinds `itinerary_trip`/
    `itinerary_stop`) rather than a dedicated table. `ItineraryWidgetProvider`
    is a home-screen widget showing the single next upcoming stop across
    every trip, refreshed by an explicit `refreshAll()` call after any
    local write (there's no background poller — the data is a fast local
    JSON read, not a network fetch like the Claude-usage widget).

  - **Notes** (`NotesActivity`, `NoteEditActivity`, `DrawingActivity`) — a
    fifth feature area, one menu item ("Notes") off `MainActivity`, built as
    a Google-Keep-style notes section: title + free text *or* a checklist
    (`Note`/`ChecklistItem`), an optional color, pin/archive state, and
    image/drawing/audio attachments. `NoteStore` is the same JSON-file
    atomic-write pattern as `ReminderStore`/`ItineraryStopStore`; sync reuses
    Auto Scheduler's generic plumbing (`NotesSyncManager` →
    `RowSyncEngine.sync(...)` against the shared `auto_scheduler_rows` table,
    kind `note`) rather than a dedicated table, same as Itinerary. There is
    no explicit Save action — every change commits via `onPause()`
    (`NoteEditActivity.saveNow()`), and leaving a brand-new note completely
    empty discards it instead of creating a blank row, matching Keep's own
    autosave behavior. Image/drawing/audio attachments are AES-encrypted at
    rest (`NoteMediaStore`, same Keystore-backed pattern as
    `JournalMediaStore`) and synced across the signed-in user's devices via a
    private Storage bucket, `notes-media` — mirroring `journal-media`'s
    bucket + per-user-folder RLS policies (`notes_media_owner_*`), created by
    migration `notes_media_storage_bucket`. `DrawingActivity` is a small
    freehand-sketch `Canvas`/`Path` view (`DrawingView`) whose "Done" hands a
    saved PNG back to the note editor as an image attachment. **CI-compiled
    but not hardware-verified**: this sandbox has no Android SDK reachable
    through its network policy (Google's Maven repo is unavailable), so this
    feature area has only been checked by careful manual review, never by an
    actual Gradle build or a device — treat it the same as any change here
    that hasn't cleared `reminder-app.yml`'s CI build yet.

  - **Works Enabler** (`WorksEnablerActivity` hub, `PdfToolsActivity`,
    `OcrScanActivity`, `SpreadsheetActivity`, `DocxEditorActivity`,
    `PptxEditorActivity`, `OfficePreviewActivity` — a read-only WebView
    viewer rendering docx/pptx/xlsx with bundled JS libs in
    `assets/office_viewer/`) — a sixth feature area, one menu item
    ("Works Enabler") off `MainActivity`: an open-source office-document
    toolkit, now covering all four planned phases. `PdfToolsActivity`
    opens/creates/merges a PDF, edits it page-by-page (rotate/delete/reorder),
    compresses it, removes its password/permission protection given the
    password ("Unlock PDF"), and converts it to a `.docx` (Phase 4, plain text only),
    using `PdfBox-Android` (`com.tom-roush:pdfbox-android`, package
    `com.tom_roush.pdfbox.*` — note the underscore, unlike the Maven
    coordinate) for everything but page thumbnails, which use Android's
    built-in `PdfRenderer`. Any structural edit re-saves the in-memory
    `PDDocument` to a fresh cache file and re-renders thumbnails from that
    file — the same "operate on a real `File`, not the SAF stream directly"
    shape `ZipExtractorActivity` already uses, since neither PdfBox nor
    `PdfRenderer` can work with a `PDDocument` object or a `content://` Uri
    directly. `OcrScanActivity` runs on-device OCR via Tesseract4Android
    (`cz.adaptech.tesseract4android`, package `com.googlecode.tesseract.android`
    — kept deliberately open source instead of Google ML Kit); it needs
    `eng.traineddata` at `reminder-app/app/src/main/assets/tessdata/`, which
    is **not vendored in this repo** (a ~4 MB binary) — a `downloadTessdata`
    Gradle task in `reminder-app/app/build.gradle.kts` fetches it
    automatically as a `preBuild` dependency (see the README in that
    directory for the manual fallback), and OCR fails gracefully with a
    clear message rather than crashing if it's somehow still missing.
    Tesseract4Android is published on JitPack, not Maven Central, so
    `settings.gradle.kts` has an extra `maven { url = "https://jitpack.io" }`
    repository just for it.

    `SpreadsheetActivity`, `DocxEditorActivity`, and `PptxEditorActivity`
    (Phases 2–3) are grid/paragraph/slide editors over three hand-rolled
    engines — `XlsxEngine`, `DocxEngine`, `PptxEngine` — rather than Apache
    POI (not built for Android — AWT dependencies, huge method count) or a
    new dependency: docx/pptx/xlsx are just zip containers of XML parts, and
    the engines read/write just enough of those parts (`XmlPullParser` via
    `android.util.Xml.newPullParser()`, namespace-unaware — tag/attribute
    names are matched with their raw prefixes, e.g. `"w:p"`, `"r:id"` — plus
    `java.util.zip`, not `zip4j`, since these files are never
    password-protected) to round-trip a deliberately narrow model: xlsx is
    cell text/numbers with no formulas or styling (first sheet only is
    shown/edited; other sheets round-trip unchanged); docx is paragraphs with
    a whole-paragraph bold/italic flag, no per-run styling, tables, or inline
    images; pptx is per-slide title/body placeholder text only, no images or
    transitions. `PptxEngine` additionally writes a minimal slide
    master/layout chain (unlike the other two engines, which write only their
    top-level XML part) because PowerPoint risks a "repair" prompt on a pptx
    that lacks one. `DocumentConverter` (Phase 4) does the PDF⇄Word
    conversion in both directions — `PDFTextStripper` for PDF → `DocxEngine`,
    and `PDPageContentStream`'s text-drawing operators (`beginText`/
    `setFont`/`showText`/`newLine`) plus `PDType1Font`'s standard-14 fonts for
    `DocxEngine` → PDF — again plain text only, with no attempt at layout
    fidelity; text is sanitized to the WinAnsiEncoding-safe range before
    drawing since `PDType1Font.encode` throws for characters outside it.
    `OoxmlCompressor` is a separate, format-preserving utility exposed as
    "Compress a file…" on all three editors: unlike the engines above it
    never parses the document XML, so it can shrink *any* docx/pptx/xlsx
    (not just ones this app created) by rezipping at maximum DEFLATE
    compression and recompressing embedded JPEGs, without losing anything
    the engines can't read back.

    None of these screens sync their files through Supabase — like Journal
    media and Auto Scheduler's WhatsApp attachments, documents stay wherever
    the user picked them via SAF. **CI-compiled but not hardware-verified**,
    same caveat as Notes above, for the same reason (no Android SDK / no
    Google Maven access in this sandbox) — every PdfBox-Android and
    Tesseract4Android API used here was checked against upstream source on
    GitHub rather than compiled, but that is not a substitute for an actual
    build. The pptx writer in particular has never been opened in real
    PowerPoint or LibreOffice — only checked against the ECMA-376 part
    structure from memory — so treat it as the least trustworthy part of
    this feature until someone verifies it on a device.

  - **Open Gym** (`OpenGymActivity`, `reminder-app/opengym/`) — a seventh
    feature area, one menu item ("Open Gym") off `MainActivity`:
    [openGym](https://github.com/DuarteSantos8/openGym), a third-party
    open-source (AGPL-3.0) gym tracker, running entirely on the phone. It is
    **not vendored**: `opengym/build.sh` (Gradle task `buildOpenGym`, a
    `preBuild` dependency like `downloadTessdata`) fetches a pinned upstream
    commit, applies `opengym/opengym.patch`, runs its Vite phone build
    (`VITE_MOBILE=1`, i.e. no backend) and writes the bundle to the
    git-ignored `assets/opengym/` — so the build machine needs Node 22+
    (`reminder-app.yml` installs it). `OpenGymActivity` serves that folder to
    a WebView from `https://appassets.androidplatform.net/` via
    `shouldInterceptRequest`; there is no Capacitor shell, so openGym's
    native-only features (notifications, Health Connect, watches, widgets,
    NFC, PDF print) are inert. The patch adds the one feature upstream lacks —
    **a suggested session for every weekday** on Home
    (`lib/daily-suggest.js`: a fixed push/pull/legs/core/upper/lower/recovery
    split whose exercises rotate weekly and respect the equipment profile) —
    plus three host hooks behind `window.OpenGymHost` (`HostBridge`): skip
    the "this device or my server?" question, route Export to Android's
    "save to" picker, and route the system back press through openGym's own
    back handler. `opengym/host-bridge.js` mirrors openGym's localStorage
    state to `files/opengym_state.json` (listed in both backup-rules files)
    and restores it when the WebView's storage is empty. Nothing syncs
    through Supabase. Two licence constraints, both in
    `opengym/README.md`: shipping the modified AGPL bundle means the patch
    must stay publicly available, and upstream's exercise pictures/animations
    are licensed for openGym only, so `build.sh` never downloads them and
    exercises show a placeholder. **CI-compiled but not hardware-verified** —
    the web bundle was exercised in headless Chromium against a fake
    `OpenGymHost`, but the Kotlin host has never run on a device.

  Two things worth knowing when touching this app: **versioning** —
  `versionCode` derives from `GITHUB_RUN_NUMBER` (always increasing on every
  CI build) rather than being hand-bumped, and `versionName` is bumped
  manually per release batch. And **CI/release** — `reminder-app.yml`
  builds a debug APK on every push/PR and publishes it to the
  `reminder-app-latest` GitHub Release on pushes to `master`, and to
  `reminder-app-preview` for branch builds. Note that `-latest` tracks
  `master` only: long-lived stacked draft PRs leave it rebuilding code that
  is several merges behind the actual work, while branch previews race
  ahead — which has already caused one multi-session debugging detour (see
  `reminder-app/WATCH_SYNC_PROTOCOL.md`). A release's dates won't show this:
  `published_at` is pinned to when the tag was created, and the APK asset is
  replaced in place. `versionCode` being the CI run number is the only thing
  that makes an installed build traceable back to its commit.
- **`claude-limits-app/`** — a home-screen widget showing Claude subscription
  usage limits (5-hour session window + weekly cap) that rings an alarm when a
  window resets. No API exists for this data; see `claude-limits-app/README.md`
  for how it's obtained (browser session, refreshed in the background).

- **`sms-sorter-app/`** — an SMS app that replaces Microsoft SMS Organizer
  (retiring 17 Jan 2027): Personal / Transactions / Promotions / Starred
  tabs, bill and train reminders, a monthly finance view, and star-protected
  deletes. **A standalone Gradle build** with its own `settings.gradle.kts`
  and wrapper, not part of the root build, because it uses Kotlin 2 +
  Jetpack Compose while the root build is pinned to Kotlin 1.9. `core/` is
  pure Kotlin (classifier and parsers, JVM unit tests); `app/` is the
  Android UI and the default-SMS-app plumbing. CI:
  `.github/workflows/sms-sorter-app.yml` → release `sms-sorter-app-latest`.

**App downloads (since Dec 2026):** this repo is private, so phones can't fetch
GitHub release assets. On every `master` build, the SMS Sorter, Reminders and
Claude Limits workflows also copy the APK into `public/downloads/` (SMS Sorter
adds `sms-sorter-version.json` for its in-app update check) and commit it as
github-actions[bot]; the site links there. `public/product-shots.apk` works the
same way. The Reminders workflow also refreshes `public/source/opengym/`, the
public copy of the openGym AGPL source (patch, build script, host bridge) that
the bundle's SOURCE.txt points to. On Vercel Hobby a private repo only deploys
commits authored by the account owner, so a bot commit goes live with the next
commit by Rohan.

The two root-build apps keep their original directory layout; only the Gradle build files
were lifted to the repo root so they can share `usage-core` without a source
move (see the comment in `settings.gradle.kts`).

## Conventions worth knowing

- **This is not the Next.js you know** (see `AGENTS.md`) — the vendored
  `next` package may diverge from upstream docs/conventions; check
  `node_modules/next/dist/docs/` before assuming familiar App Router behavior.
- Side projects (`projects/chladni-plate`, `projects/decision-dice`,
  `projects/stock-analyzer`) are self-contained pages/components, not
  separate apps — they render inside the main Next.js site.
- `public/survive-as-a-pm/` is a browser game in plain HTML, CSS and classic
  scripts (no React, no build step), served at `/survive-as-a-pm` through a
  rewrite in `next.config.ts`. `content.js`, `pool.js` and `real.js` hold the
  scenes, `engine.js` the rules, `ui.js` the screens. Progress is saved only in
  the player's localStorage. All companies and people in it are invented.
- `productshot/` is effectively a second product sharing the same Next.js
  app and Supabase project, with its own auth flow (`src/lib/auth/`) — treat
  it as a distinct feature area when making auth/session changes.

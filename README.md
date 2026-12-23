# KwikTok — free-stack build (no Base44, no subscription)

Owner: Davincci · Operator: Dah-Master Studios · Contact: kwiktokapp@gmail.com

Plain HTML/CSS/JS PWA. No build step, no npm dependencies, no paid services.
Open `index.html` through any static server and it runs.

## What works now (local, real)
- For You vertical feed, scroll-snap, **one active audio/video at a time**,
  tap for sound, double-tap animated heart, like/comment/follow/share/report/block.
- **One like per user per video** (localStorage now; unique PK in backend schema).
- Bottom nav: **Home / Discover / Create / Inbox / Profile**.
- Discover: search + trending chips + video grid. Sounds page with Use sound.
- **Create camera (real):** `getUserMedia` front/back flip, flash/torch toggle
  where the device supports it, 3s/10s timer, speed 0.5/1/2/3x, CSS filters and
  effects tray, beauty slider, `MediaRecorder` recording, preview, caption,
  post into the feed locally. Upload from gallery also works.
- **LIVE:** go-live setup (title + cover), host camera preview (real, local),
  live room UI — viewer count, comments ticker, floating hearts, gifts tray,
  share, end live.
- Duet / Stitch entry points from the share sheet (opens camera).
- Inbox notifications, profile with Following/Followers/Likes counts, video
  grid + Liked tab, blue-K verified badge, staff announcement banner,
  admin panel (local demo), settings.
- Language selector EN/ES/PT/FR/DE/ZH/HI/AR/JA/KO (UI labels; RTL for Arabic).
- Guest browsing; sign-in prompt for like/comment/follow/upload/live.
- Policy pages: `child-safety-standards.html`, `privacy-policy.html`,
  `terms.html`, `guidelines.html`, `delete-account.html`, `contact.html`
  (operator Dah-Master Studios, kwiktokapp@gmail.com,
  minimum-age-by-jurisdiction wording).
- PWA: `manifest.json` + `sw.js` (installable, offline shell).

Seed videos are CC0 sample media from MDN, clearly marked as seed data.
Replace with real uploads once the backend is connected.

## Honest limit: LIVE broadcasting
The LIVE room UI and host camera are real **on this device**. Sending that
stream to other people's phones needs a streaming backend — a web page alone
cannot broadcast. Free next steps, in order:
1. **LiveKit Cloud free tier** — WebRTC SFU with a free starter quota;
   add a token endpoint (free serverless function) and publish the camera
   track from the LIVE room. Best first choice.
2. **Self-hosted WebRTC SFU** (LiveKit server / mediasoup) on any free/cheap
   VPS later when there is revenue.
3. Cloudflare Stream is **paid** — not used while there is no budget.
Demo viewer counts/comments/gifts in the room are local simulation until the
streaming backend + realtime channel are connected. No fake live server is claimed.

## Free hosting (pick one, $0)
### Cloudflare Pages (recommended)
1. Create a free Cloudflare account (Davincci does this — no card for Pages free).
2. Workers & Pages → Create → Pages → Upload assets → drop this `app/` folder.
3. You get `https://kwiktok.pages.dev` (name permitting) with HTTPS — camera,
   PWA install, and policy links all work. Custom domain later, optional.

### GitHub Pages
1. Free GitHub account → new public repo → upload this folder's contents.
2. Settings → Pages → deploy from branch → `https://<user>.github.io/<repo>/`.

Either way the policy URLs become stable public links for Play Console,
e.g. `https://kwiktok.pages.dev/child-safety-standards.html`.

## Free backend next step (Supabase free tier)
1. Create a free Supabase project (Davincci's account, no card to start).
2. SQL editor → run `supabase/schema.sql`
   (profiles, videos, likes with unique user+video, comments, follows,
   reports, announcements, Row Level Security policies).
3. Storage → create public-read bucket `videos`; upload policy: users write
   only under their own `auth.uid()` folder.
4. Auth → enable email + Google sign-in.
5. Put the project URL + anon key in a small `config.js` and swap the
   localStorage calls in `app.js` for Supabase queries. Anon key is public by
   design; RLS is what protects the data.
Free-tier quotas apply (storage/bandwidth) — compress uploads; upgrade only
when the app earns.

## Google Play path (new app, policy-clean)
Google rejected the old appeal: do **not** republish the same app. This is a
new codebase; ship it as a new listing:
- New package, e.g. `com.dahmaster.kwiktok` (never the removed packages).
- New icon/screenshots/description assets (icons in `icons/` are a fresh start).
- Wrap the PWA as a **TWA** (Bubblewrap, free) or **Capacitor** (free) —
  TWA is simplest for a PWA and keeps one codebase.
- Policy links in Play Console = the hosted pages above; test logged-out.
- Data safety form must match reality (account, uploads, activity).
- **Internal testing track first** on a real Android phone: launch, feed,
  sound, login, camera record, upload, live setup, delete account.
- Fix everything, then one clean production submission. Repeat rejections
  risk the developer account — no shortcuts, no new-account dodging.

## Run locally
```sh
cd app && python3 -m http.server 8080
# open http://localhost:8080  (camera needs localhost or HTTPS)
```

## Still needs Davincci (free, his accounts)
1. Cloudflare Pages **or** GitHub account to host (free).
2. Supabase free account for real accounts/uploads/comments.
3. LiveKit free account when ready for real multi-user LIVE.
4. Confirm exact minimum age + legal operator name for policy pages/store.
No money, no subscription, no Base44 anywhere in this stack.

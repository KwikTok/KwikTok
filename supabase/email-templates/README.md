# KwikTok email branding

Official sender/footer for every KwikTok email:

- Sender name: **KwikTok Team** (not KwikTok / Dah-Master Studios)
- Sign-off: **— KwikTok Team**
- Footer: **© 2026 KwikTok. All rights reserved.** (update the year each January)

## Apply in Supabase (dashboard, project yuwccwfgsuhxaxbqzcgu)

1. Authentication → Emails → SMTP Settings: set **Sender name** to `KwikTok Team`
   (sender email stays kwiktokapp@gmail.com; do not change host/port/password).
2. Authentication → Emails → Templates: paste each file here into the matching
   template — Confirm signup, Magic link, Reauthentication, Reset password,
   Change email address, Invite user. Keep subjects:
   "Your KwikTok code" / "Your KwikTok sign-in code".
3. Send a test signup/sign-in code and check the sender shows KwikTok Team and
   the footer shows the copyright line.

These files are the source of truth; the dashboard copy must match them.
Gmail-sent mail (e.g. tester invites) must use the same sign-off and footer.

## Deliverability / spam-folder notes (2026-12-24)

- Current sender is Gmail SMTP as KwikTok Team <kwiktokapp@gmail.com>. Google
  controls gmail.com SPF/DKIM/DMARC; KwikTok cannot publish its own records
  for gmail.com, and no sender can guarantee Primary placement.
- Templates are intentionally plain, light, short, and transactional: no
  slogan/marketing copy, no images, no attachments, and code emails contain
  no links. Keep subjects specific: "Your KwikTok code" /
  "Your KwikTok sign-in code".
- Do not send bulk announcements or tester blasts from kwiktokapp@gmail.com.
  The 2026-12-24 tester invite bounced for 13 of 21 addresses; high bounces
  and repeated test codes can hurt this personal mailbox's reputation.
  Announcements belong in the app Inbox/System tab until a real sending
  domain is authenticated.
- Free permanent fix once Wix/domain access returns: verify
  kwik-vibe-flow.com (or a mail/auth subdomain) in Resend, publish the exact
  DKIM TXT, bounce/SPF records, and DMARC TXT Resend shows, wait for
  verification, then switch Supabase SMTP to Resend and send from an address
  on that domain. Do not switch to Brevo/Gmail lookalike sending without
  verified domain authentication and a fresh test.
- After any template/SMTP change, trigger one code to a mailbox KwikTok does
  not own, inspect Authentication-Results (SPF/DKIM/DMARC), and record the
  folder. One Primary result is evidence for that mailbox only, not a
  guarantee for every recipient. Users who find a code in Spam should tap
  "Not spam" / move it to Primary and add kwiktokapp@gmail.com to contacts.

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

# Connect Google Calendar to research-call bookings

Until this is done, the form still works: visitors send a preferred day and time, and you confirm by email.

Takes about 15 minutes, once. Use the Google account that will **host the calls**: bookings go on its calendar and invitations come from it. A work account (Google Workspace) or a personal Gmail both work.

## 1. Set up Google

1. Open [console.cloud.google.com](https://console.cloud.google.com), signed in as the host account, and create a project (for example "PlanPrompt bookings").
2. Search for **Google Calendar API** and press **Enable**.
3. Open **Google Auth platform** and fill in **Branding** (app name and your email).
4. Under **Audience**:
   - Work account: choose **Internal**.
   - Personal Gmail: choose **External**, then press **Publish app** so the status is **In production**. If you leave it on "Testing", Google ends the connection after 7 days.
5. Under **Clients**, press **Create client**, choose **Desktop app**, and create it. Keep the page open for the next step.

## 2. Connect the site

1. Copy `.env.example` to `.env.local` in the project folder.
2. Paste the **Client ID** and **Client secret** into `.env.local`. Don't share them or put them in chat.
3. In a terminal in the project folder, run:

   ```bash
   npm run calendar:connect
   ```

4. Open the link it prints, sign in as the host account, and tick both calendar permissions. With a personal Gmail, Google may warn that the app isn't verified. That's expected for your own app: choose **Advanced**, then continue.
5. When it says "Connected", restart the site.

This step only reads busy times. It doesn't create any events.

## 3. Test it

Book a call with your own second email address. Check that the event appears, the invitation arrives, and the Meet link opens. Then delete the event; the time becomes free again.

## 4. Put it live

Add the same `GOOGLE_…` values from `.env.local` to your hosting provider's environment variables, then redeploy.

## Good to know

- **Hours, call length, notice and how far ahead people can book** are in `RESEARCH_CALL_SCHEDULE` in `lib/site.ts`. Now: Mon–Fri, 10 am–6 pm IST, 30 minutes, 12 hours' notice, 14 days ahead.
- **Blocking time off:** add an event marked **Busy**. Google marks all-day events **Free** by default, so change that for holidays.
- **Only one calendar is checked.** To use one other than the account's main calendar, set `GOOGLE_CALENDAR_ID` (Google Calendar > that calendar's settings > Integrate calendar). It must be owned by the host account.
- **If Google can't be reached,** visitors are offered the "preferred time" form instead. The reason is in the server log, on a line starting `[calendar]`. If it says `invalid_grant`, run step 2.3 again and update the hosting values.
- **Fake bookings:** the form has a hidden trap for simple bots, but no limit on how often one person can book. Before promoting the page widely, add a rate limit at your hosting provider for `/research-call` and the pages with the pop-up.

## Trying it without Google

`npm run calendar:fake` starts a stand-in calendar on your computer that sends nothing to anyone. The settings to use with it are at the top of `scripts/fake-google-calendar.mjs`.

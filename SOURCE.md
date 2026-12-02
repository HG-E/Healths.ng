# Healths.ng Source: running it

## What arrives by email (to RESEND_TEAM_EMAIL)
- Requests, with a reference like HNGS-ABC234 and a spreadsheet row at the bottom.
- Supplier applications.
- Survey answers, also with a spreadsheet row.
- Buyer reviews, with the fields to copy into the editor.

A subject starting **[CHECK FIRST]** means the wording may involve a restricted item.
The word list is only a prompt to look. Read every request yourself.

## Publishing a supplier
1. Check them. Record only checks you actually did, each with its date.
2. In the editor (`/keystatic`), open **Source: suppliers** and add them.
3. Get their approval, then tick **Show on the website**.

`/keystatic` works on your computer with `npm run dev`; commit and push to publish.
On the live site it stays off until the GitHub App settings in `.env.local.example` are set.

## Reviews
1. Set `SOURCE_SECRET` and `SOURCE_TEAM_KEY` in Vercel (two different random strings,
   24 characters or more).
2. Open `/source/team`, enter the key, choose the supplier and the request reference.
3. Send the link to the buyer. It lasts 30 days.
4. When the review email arrives, check the reference is real, add it under
   **Source: buyer reviews**, and tick **Show on the website**.

A link is limited to one review per server. Set the Upstash variables to enforce this
across all servers and to share rate limits.

## Not built
Buyer or supplier accounts, online payment, a public needs board, push notifications.
These need a working database and, for payment, a payment provider.

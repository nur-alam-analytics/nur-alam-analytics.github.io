# Website AI chatbot (Cloudflare Workers AI)

This backend powers the chatbot on the GitHub Pages website. The website UI is in `docs/assets/chatbot.js` and `docs/assets/chatbot.css`.

## Free-plan design

- Cloudflare Workers Free: up to 100,000 Worker requests/day.
- Workers AI Free allocation: 10,000 Neurons/day, shared across Workers AI usage on the account.
- The Worker uses `@cf/google/gemma-4-26b-a4b-it`, short conversation history and a 600-token output cap. Gemma 4 thinking mode is disabled for concise customer-facing replies.
- A Cloudflare rate-limit binding limits each IP to approximately 8 requests per minute per Cloudflare location.
- When the free AI allocation is exhausted, the assistant returns an unavailable response. It does not intentionally switch models or enable paid usage.
- **Keep the Cloudflare account on Workers Free. Do not upgrade to Workers Paid or enable paid AI usage if you require a strict $0 ceiling.** On a paid Workers plan, usage above the daily AI free allocation can be billed.

Free allocation and plan limits can change. Confirm current limits in your Cloudflare dashboard before launch.

## Deploy

1. Create/sign in to a Cloudflare account: https://dash.cloudflare.com/
2. Keep the account on the **Workers Free** plan.
3. Install Node.js (LTS) on your computer.
4. Make sure you have the latest repository version. From the repository root, run `git pull origin main`, then open a terminal in the `cloudflare-chatbot` folder.
5. Confirm that `src/index.js` contains the current model-response handling and the allowed website origin `https://nur-alam-analytics.github.io`.
6. Run:

   ```bash
   npx wrangler login
   npx wrangler deploy
   ```

7. Wrangler will deploy the Worker and print a URL similar to:

   `https://nur-growth-analytics-chatbot.YOUR-SUBDOMAIN.workers.dev`

8. Open `docs/assets/chatbot.js` in the repository and confirm its `CHATBOT_API` value matches the exact deployed Worker URL. Replace it only if the URL changed:

   `https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev`

   with the exact Worker URL from step 6. Commit the change to GitHub.
9. Wait for GitHub Pages to deploy, then test both a normal chat question and the project inquiry form. If the assistant still fails, run `npx wrangler tail nur-growth-analytics-chatbot` from the Worker folder while sending one test message, and inspect the `CHATBOT_EMPTY_MODEL_REPLY` or `CHATBOT_BACKEND_ERROR` log entry.

For the optional project inquiry email form, configure the Resend secret in the same Worker:

```bash
npx wrangler secret put RESEND_API_KEY
```

Paste a Resend API key when prompted. The Worker currently uses Resend's test sender, which is restricted to the email address registered with the Resend account. To deliver inquiries reliably to `zarictg@gmail.com`, verify a sending domain in Resend and update the `from` address in `src/index.js` to an address on that verified domain. If this email integration is not configured, the AI chat can still work, but the project inquiry form will ask visitors to use the website contact links instead.

No Gemini/OpenAI API key is needed. The AI binding is managed by Cloudflare and is not exposed in the browser.

## Privacy and message handling

- Visitor chat messages are sent to this Worker and Cloudflare Workers AI to generate replies. The browser sends up to the eight most recent conversation turns for context.
- The browser keeps chat history in page memory only; reloading the page clears it. The Worker does not intentionally persist chat transcripts or log visitor message content.
- Cloudflare receives request metadata, including the visitor IP used by the rate limiter.
- When a visitor submits the chatbot project inquiry form, the visitor's name, email, optional company, project description and up to eight recent chat turns are sent to the Worker. The Worker forwards this information to the configured business inbox through Resend.
- The chatbot lead form requires explicit consent before submission. The separate website contact form is handled by Web3Forms.
- Do not request passwords, payment information, confidential business information or identifiable customer records through chat or either enquiry form.
- The public website privacy notice is at https://nur-alam-analytics.github.io/privacy/.

## Important configuration notes

- The Worker accepts browser requests only from `https://nur-alam-analytics.github.io`. The model response parser supports both Workers AI's `response` field and OpenAI-compatible `choices[0].message.content` output.
- It does not store chat transcripts.
- The browser keeps the conversation only in page memory. Reloading clears it.
- Do not ask visitors to submit passwords, payment information, or confidential customer records.
- The rate limiter is approximate and operates per Cloudflare location. It is an abuse-control layer, not a strict global spending cap.
- The Cloudflare Workers AI free allocation is an account-wide daily allowance, not a per-chat allowance. If it is exhausted, requests fail until the quota resets.
- Do not run `wrangler dev` against the remote AI binding for casual testing if you want to conserve the free allowance; remote AI inference uses the account's quota.

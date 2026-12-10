# Support form backend

The website is static (GitHub Pages), so the support form on `/support/` posts to an outside endpoint that sends the
email. This folder holds that endpoint as a Google Apps Script web app. It runs in the developer's own Google account,
costs nothing and needs no new service account.

**Status:** written, not deployed and not tested against Google. Deploying it is the developer's step, because it
runs in their Google account. Short Turkish step-by-step guide: [KURULUM.md](KURULUM.md).

## Where the approach comes from

The developer's earlier WordPress site sends its contact form with Contact Form 7 and an SMTP mailer plugin. That setup
was read, but none of its code was copied (the plugins are GPL). This backend rebuilds the same approach for a static
site:
- The recipient is set only on the server: here Script Properties, there the WordPress admin.
- The visitor's address becomes the email's Reply-To.
- Fields are validated on the server, and the page gets a status code and the list of invalid fields.
- An optional list of blocked words marks a message as spam.

Two things were deliberately left out:
- The CAPTCHA (Turnstile). A honeypot is used instead.
- The confirmation email to the visitor. It would let anyone make this account send email to any address.

## Where the recipient address lives

Only in the Apps Script project's **Script Properties** (`SUPPORT_TO`). It is not in this repository, the built HTML,
the JavaScript, the workflow or any GitHub setting. The website only knows the web app URL, which is public anyway.

## Deploy (one time, about 10 minutes)

1. Open <https://script.google.com> with the Google account that should send the emails. Create a **New project**.
2. Replace the editor's `Code.gs` with [`apps-script/Code.gs`](apps-script/Code.gs).
3. Project Settings: tick **Show "appsscript.json" manifest file in editor**, then replace that file with
   [`apps-script/appsscript.json`](apps-script/appsscript.json). The only permission it asks for is "send email as you".
4. Still in Project Settings, under **Script Properties**, add:
   - `SUPPORT_TO`: the address that should receive support requests.
   - `MAX_PER_HOUR` (optional, default 20): a cap so a flood cannot use up the account's daily email quota.
   - `SUBJECT_PREFIX` (optional, default `[Support]`) and `SENDER_NAME` (optional, default `Website support form`).
   - `BLOCKED_WORDS` (optional): comma-separated words or domains. A message that contains one is dropped as spam.
5. **Deploy → New deployment → Web app**. Set "Execute as" to **Me** and "Who has access" to **Anyone**. Authorise
   when asked, then copy the **Web app URL** (it ends in `/exec`).
6. GitHub repository → Settings → Secrets and variables → Actions → **Variables** → New repository variable:
   `SUPPORT_FORM_ENDPOINT` = that URL. The deploy workflow passes it to the build, and the form appears on the next
   deploy. It is a variable, not a secret, because the URL ends up in the public HTML; nothing private is in it.
7. Test: send one request from the live `/support/` page and check that the email arrives. Answer it with **Reply**:
   the email's reply-to is the sender's address.

To change the code later, edit the project and use **Deploy → Manage deployments → Edit → New version**. This keeps
the same URL.

## Spam protection

- **Honeypot:** the form has a hidden `_gotcha` field. People never see it; if it is filled, the page and the
  backend both report success and send nothing.
- **Validation:** an email address, a known topic and a message of at least 10 characters are required. All fields
  are trimmed and cut to fixed lengths, and the email is sent as plain text.
- **Rate cap:** at most `MAX_PER_HOUR` emails per clock hour. Google's daily `MailApp` quota for the account also
  applies; when either is reached, the form tells the visitor to try later.
- There is no CAPTCHA, by design.

## Contract (if another backend replaces this one)

- **Request:** `POST`, `application/x-www-form-urlencoded`, with the fields `email`, `name`, `topic`
  (`bug|gameplay|privacy|other`), `device`, `version`, `message` and `_gotcha`.
- **Response:** JSON `{"ok": true, "status": "mail_sent"}`, `{"ok": false, "status": "validation_failed", "invalid":
  ["email", ...]}` (the page marks those fields), or `{"ok": false, "status": "busy|not_configured|mail_failed"}`. Spam
  gets the same answer as a sent message.
- **Other services:** a 2xx response that is not JSON counts as success, and the older key `error` is read like `status`.
  So a service such as Formspree also works. It needs the `Accept: application/json` header, which the form sends, and
  its honeypot field is also `_gotcha`.
- If you switch services, update `site.supportForm.processor` in `src/config/site.ts`. The privacy policy names that
  service.

## Local test

`node scripts/mock-form-backend.mjs` starts a fake backend on <http://localhost:4401/>. It logs posts to the console
and sends no email. Build with `SUPPORT_FORM_ENDPOINT=http://localhost:4401/submit` to try the form locally.
Extra paths simulate failures: `/busy` and `/fail`.

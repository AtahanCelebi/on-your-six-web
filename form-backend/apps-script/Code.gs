/**
 * Support form backend for the game website (website/src/components/SupportForm.astro).
 * Runs as a Google Apps Script web app in the developer's own Google account and emails each request.
 *
 * Same approach as the developer's earlier WordPress contact form (Contact Form 7 + an SMTP mailer), rebuilt here
 * without any of its code: the recipient lives only in server-side settings, the visitor's address becomes Reply-To,
 * fields are validated on the server and the answer is a status code the page can show. Not carried over: the
 * CAPTCHA (Turnstile) and the confirmation email to the visitor (it would let anyone make this account email any
 * address).
 *
 * Settings (Apps Script editor -> Project Settings -> Script Properties). None of them is in this file or the repo:
 *   SUPPORT_TO      required  address that receives support requests
 *   MAX_PER_HOUR    optional  emails allowed per clock hour (default 20), protects the daily MailApp quota
 *   SUBJECT_PREFIX  optional  start of the email subject (default "[Support]")
 *   SENDER_NAME     optional  display name of the sender (default "Website support form")
 *   BLOCKED_WORDS   optional  comma-separated words or domains; a message containing one is dropped like spam
 *
 * Deploy: Deploy -> New deployment -> Web app, "Execute as: Me", "Who has access: Anyone".
 * The /exec URL it gives is the website's SUPPORT_FORM_ENDPOINT. Steps: ../KURULUM.md (Turkish) or ../README.md.
 *
 * Response (JSON):
 *   {"ok": true,  "status": "mail_sent"}
 *   {"ok": false, "status": "validation_failed", "invalid": ["email", "message", ...]}
 *   {"ok": false, "status": "busy" | "not_configured" | "mail_failed"}
 * Spam (honeypot filled or a blocked word) gets the same answer as a sent message, so bots learn nothing.
 */

var LIMITS = { email: 254, name: 100, topic: 20, device: 100, version: 40, message: 5000 };
var MIN_MESSAGE = 10;
var TOPICS = {
  bug: 'Problem or bug',
  gameplay: 'Question about the game',
  privacy: 'Privacy or data request',
  other: 'Something else',
};
var EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};
    var props = PropertiesService.getScriptProperties();

    // Honeypot: people never see this field.
    if (p._gotcha) return json_({ ok: true, status: 'mail_sent' });

    var to = props.getProperty('SUPPORT_TO');
    if (!to) return json_({ ok: false, status: 'not_configured' });

    var data = {
      email: field_(p.email, LIMITS.email),
      name: field_(p.name, LIMITS.name),
      topic: field_(p.topic, LIMITS.topic),
      device: field_(p.device, LIMITS.device),
      version: field_(p.version, LIMITS.version),
      message: text_(p.message, LIMITS.message),
    };

    var invalid = [];
    if (!EMAIL_RE.test(data.email)) invalid.push('email');
    if (!TOPICS.hasOwnProperty(data.topic)) invalid.push('topic');
    if (data.message.length < MIN_MESSAGE) invalid.push('message');
    if (invalid.length) return json_({ ok: false, status: 'validation_failed', invalid: invalid });

    if (blocked_(data, props.getProperty('BLOCKED_WORDS'))) return json_({ ok: true, status: 'mail_sent' });

    if (!underHourlyLimit_(Number(props.getProperty('MAX_PER_HOUR')) || 20) || MailApp.getRemainingDailyQuota() < 1) {
      return json_({ ok: false, status: 'busy' });
    }

    var topic = TOPICS[data.topic];
    var body = [
      'Topic: ' + topic,
      'From: ' + (data.name ? data.name + ' <' + data.email + '>' : data.email),
      'Device and system: ' + (data.device || '-'),
      'Game version: ' + (data.version || '-'),
      'Received: ' + new Date().toISOString(),
      '',
      data.message,
      '',
      '-- Sent from the website support form. Reply to this email to answer the sender.',
    ].join('\n');

    try {
      MailApp.sendEmail({
        to: to,
        replyTo: data.email,
        subject: (props.getProperty('SUBJECT_PREFIX') || '[Support]') + ' ' + topic + ' from ' + data.email,
        body: body,
        name: props.getProperty('SENDER_NAME') || 'Website support form',
      });
    } catch (mailErr) {
      console.error(mailErr);
      return json_({ ok: false, status: 'mail_failed' });
    }
    return json_({ ok: true, status: 'mail_sent' });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, status: 'mail_failed' });
  }
}

/** A GET (someone opening the URL) does nothing. */
function doGet() {
  return json_({ ok: false, status: 'post_only' });
}

/** One line, trimmed, control characters removed, cut to max length. */
function field_(value, max) {
  return String(value || '')
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .trim()
    .slice(0, max);
}

/** Multi-line text: keeps line breaks and tabs, removes other control characters. */
function text_(value, max) {
  return String(value || '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f]+/g, '')
    .trim()
    .slice(0, max);
}

/** Like a disallowed-words list: any listed word or domain in the name or message marks the post as spam. */
function blocked_(data, list) {
  if (!list) return false;
  var haystack = (data.name + '\n' + data.message).toLowerCase();
  return list
    .split(',')
    .map(function (w) { return w.trim().toLowerCase(); })
    .filter(function (w) { return w.length > 1; })
    .some(function (w) { return haystack.indexOf(w) !== -1; });
}

/** Counter per clock hour, so a flood cannot use up the account's daily email quota. */
function underHourlyLimit_(max) {
  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    var cache = CacheService.getScriptCache();
    var key = 'sent-' + Math.floor(Date.now() / 3600000);
    var count = Number(cache.get(key)) || 0;
    if (count >= max) return false;
    cache.put(key, String(count + 1), 3700);
    return true;
  } finally {
    lock.releaseLock();
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

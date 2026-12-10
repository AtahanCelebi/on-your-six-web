/**
 * Support form backend for the game website (website/src/components/SupportForm.astro).
 * Runs as a Google Apps Script web app in the developer's own Google account and emails each request.
 *
 * The recipient address is NOT in this file. Set it in the Apps Script editor:
 *   Project Settings -> Script Properties -> SUPPORT_TO = <address that receives support requests>
 * Optional: MAX_PER_HOUR (default 20) caps how many emails the form can send per hour.
 *
 * Deploy: Deploy -> New deployment -> Web app, "Execute as: Me", "Who has access: Anyone".
 * The /exec URL it gives is the website's SUPPORT_FORM_ENDPOINT. See ../README.md.
 *
 * Responses are JSON: {"ok": true} or {"ok": false, "error": "invalid" | "busy" | "not_configured" | "server"}.
 */

var LIMITS = { email: 254, name: 100, topic: 20, device: 100, version: 40, message: 5000 };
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

    // Honeypot: people never see this field. Pretend success so bots learn nothing.
    if (p._gotcha) return json_({ ok: true });

    var to = PropertiesService.getScriptProperties().getProperty('SUPPORT_TO');
    if (!to) return json_({ ok: false, error: 'not_configured' });

    var email = field_(p.email, LIMITS.email);
    var name = field_(p.name, LIMITS.name);
    var topicKey = field_(p.topic, LIMITS.topic);
    var device = field_(p.device, LIMITS.device);
    var version = field_(p.version, LIMITS.version);
    var message = text_(p.message, LIMITS.message);

    if (!EMAIL_RE.test(email) || message.length < 10 || !TOPICS.hasOwnProperty(topicKey)) {
      return json_({ ok: false, error: 'invalid' });
    }
    if (!underHourlyLimit_() || MailApp.getRemainingDailyQuota() < 1) {
      return json_({ ok: false, error: 'busy' });
    }

    var topic = TOPICS[topicKey];
    var body = [
      'Topic: ' + topic,
      'From: ' + (name ? name + ' <' + email + '>' : email),
      'Device and system: ' + (device || '-'),
      'Game version: ' + (version || '-'),
      'Received: ' + new Date().toISOString(),
      '',
      message,
      '',
      '-- Sent from the website support form. Reply to this email to answer the sender.',
    ].join('\n');

    MailApp.sendEmail({
      to: to,
      replyTo: email,
      subject: '[Support] ' + topic + ' from ' + email,
      body: body,
      name: 'Website support form',
    });
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server' });
  }
}

/** A GET (someone opening the URL) does nothing. */
function doGet() {
  return json_({ ok: false, error: 'post_only' });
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

/** Simple counter per clock hour, so a flood cannot use up the account's daily email quota. */
function underHourlyLimit_() {
  var max = Number(PropertiesService.getScriptProperties().getProperty('MAX_PER_HOUR')) || 20;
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

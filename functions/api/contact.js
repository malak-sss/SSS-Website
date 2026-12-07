const TEST_TURNSTILE_SECRET = '1x0000000000000000000000000000000AA';
const MAX_BODY_BYTES = 16 * 1024;
const MIN_COMPLETION_TIME_MS = 1_500;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1_000;

const INFO_EMAIL = 'info@salahuddinss.com.bh';
const emailRoutes = Object.freeze({
  'General Inquiry': { to: [INFO_EMAIL] },
  'AEC Software & Licensing': {
    to: [INFO_EMAIL],
    cc: ['vishnu@salahuddinss.com.bh', 'jobin@salahuddinss.com.bh'],
  },
  Adobe: { to: [INFO_EMAIL] },
  Autodesk: { to: [INFO_EMAIL] },
  'Bentley Systems': { to: [INFO_EMAIL] },
  Lumion: { to: [INFO_EMAIL] },
  'Oracle Primavera': { to: [INFO_EMAIL] },
  SketchUp: { to: [INFO_EMAIL] },
  'IT & Hardware Supply': {
    to: [INFO_EMAIL],
    cc: ['fairooz@salahuddinss.com.bh'],
  },
  '3D Laser Scanning': {
    to: [INFO_EMAIL],
    cc: ['vishnusk@salahuddinss.com.bh'],
  },
  'Ground Penetrating Radar': {
    to: [INFO_EMAIL],
    cc: ['vishnusk@salahuddinss.com.bh'],
  },
  'Cybersecurity & Surveillance': {
    to: [INFO_EMAIL],
    cc: ['vishnusk@salahuddinss.com.bh'],
  },
  'Digital Solutions & AI': {
    to: [INFO_EMAIL],
    cc: ['jalal@salahuddinss.com.bh', 'malak@salahuddinss.com.bh'],
  },
  Careers: {
    to: ['fahad@salahuddinss.com.bh', 'jobin@salahuddinss.com.bh'],
  },
});
const allowedInterests = new Set(Object.keys(emailRoutes));
const allowedPurposes = new Set(['inquiry', 'quote']);

const responseHeaders = {
  'Cache-Control': 'no-store, max-age=0',
  'Content-Type': 'application/json; charset=utf-8',
  'X-Content-Type-Options': 'nosniff',
};

function jsonResponse(status, body, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...responseHeaders, ...extraHeaders },
  });
}

function isLocalHostname(hostname) {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1';
}

function hasUnsafeControlCharacters(value) {
  return /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value);
}

function cleanField(value, {
  name,
  maxLength,
  minLength = 0,
  required = false,
  singleLine = false,
}) {
  if (typeof value !== 'string') {
    if (required) throw new Error(`${name} is required.`);
    return '';
  }

  const cleaned = value.normalize('NFC').trim();
  if (required && !cleaned) throw new Error(`${name} is required.`);
  if (cleaned && cleaned.length < minLength) throw new Error(`${name} is too short.`);
  if (cleaned.length > maxLength) throw new Error(`${name} is too long.`);
  if (hasUnsafeControlCharacters(cleaned)) throw new Error(`${name} contains invalid characters.`);
  if (singleLine && /[\r\n]/.test(cleaned)) throw new Error(`${name} must be one line.`);
  return cleaned;
}

function isValidEmail(value) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u.test(value);
}

function isValidPhone(value) {
  if (!value) return true;
  const digitCount = (value.match(/\d/g) || []).length;
  return /^[+\d][\d\s().-]*$/u.test(value) && digitCount >= 7 && digitCount <= 15;
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

async function readJsonWithLimit(request) {
  const declaredLength = Number(request.headers.get('Content-Length') || 0);
  if (declaredLength > MAX_BODY_BYTES) throw new Error('Request body is too large.');
  if (!request.body) throw new Error('Request body is missing.');

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let totalBytes = 0;
  let body = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new Error('Request body is too large.');
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } finally {
    reader.releaseLock();
  }

  const parsed = JSON.parse(body);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Request body must be an object.');
  }
  return parsed;
}

function timeoutSignal(milliseconds) {
  return typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
    ? AbortSignal.timeout(milliseconds)
    : undefined;
}

async function verifyTurnstile({ token, secret, remoteIp, hostname, isLocal }) {
  const formData = new FormData();
  formData.set('secret', secret);
  formData.set('response', token);
  if (remoteIp) formData.set('remoteip', remoteIp);

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: formData,
    signal: timeoutSignal(8_000),
  });
  if (!response.ok) return false;

  const result = await response.json().catch(() => null);
  if (!result?.success) return false;
  if (isLocal) return true;

  return result.action === 'contact' && result.hostname === hostname;
}

function buildEmail({ fullName, email, phone, company, message, submittedAt }) {
  const safe = {
    fullName: escapeHtml(fullName),
    email: escapeHtml(email),
    phone: escapeHtml(phone || 'Not provided'),
    company: escapeHtml(company || 'Not provided'),
    message: escapeHtml(message).replaceAll('\n', '<br />'),
    submittedAt: escapeHtml(submittedAt),
  };

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0b1220">
      <table role="presentation" style="border-collapse:collapse;width:100%;max-width:640px">
        <tr><td style="padding:7px 12px 7px 0;font-weight:700;vertical-align:top">Name</td><td style="padding:7px 0">${safe.fullName}</td></tr>
        <tr><td style="padding:7px 12px 7px 0;font-weight:700;vertical-align:top">Company</td><td style="padding:7px 0">${safe.company}</td></tr>
        <tr><td style="padding:7px 12px 7px 0;font-weight:700;vertical-align:top">Email</td><td style="padding:7px 0">${safe.email}</td></tr>
        <tr><td style="padding:7px 12px 7px 0;font-weight:700;vertical-align:top">Phone</td><td style="padding:7px 0">${safe.phone}</td></tr>
        <tr aria-hidden="true"><td colspan="2" style="height:1.6em;line-height:1.6em">&nbsp;</td></tr>
        <tr><td style="padding:7px 12px 7px 0;font-weight:700;vertical-align:top">Message</td><td style="padding:7px 0">${safe.message}</td></tr>
        <tr aria-hidden="true"><td colspan="2" style="height:3.2em;line-height:3.2em">&nbsp;</td></tr>
        <tr><td style="padding:7px 12px 7px 0;font-weight:700;vertical-align:top">Submitted</td><td style="padding:7px 0">${safe.submittedAt}</td></tr>
      </table>
    </div>
  `;

  const text = [
    `Name: ${fullName}`,
    `Company: ${company || 'Not provided'}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`,
    '',
    `Message: ${message}`,
    '',
    '',
    `Submitted: ${submittedAt}`,
  ].join('\n');

  return { html, text };
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') {
    return jsonResponse(405, { ok: false }, { Allow: 'POST' });
  }

  const requestUrl = new URL(request.url);
  const requestOrigin = request.headers.get('Origin');
  const fetchSite = request.headers.get('Sec-Fetch-Site');
  if (requestOrigin !== requestUrl.origin || (fetchSite && fetchSite !== 'same-origin')) {
    return jsonResponse(403, { ok: false });
  }

  const contentType = request.headers.get('Content-Type') || '';
  if (!contentType.toLowerCase().startsWith('application/json')) {
    return jsonResponse(415, { ok: false });
  }

  let payload;
  try {
    payload = await readJsonWithLimit(request);
  } catch {
    return jsonResponse(400, { ok: false });
  }

  const honeypot = typeof payload.website === 'string' ? payload.website.trim() : '';
  if (honeypot) return jsonResponse(200, { ok: true });

  let fields;
  try {
    fields = {
      fullName: cleanField(payload.fullName, {
        name: 'Full name',
        maxLength: 100,
        required: true,
        singleLine: true,
      }),
      email: cleanField(payload.email, {
        name: 'Email',
        maxLength: 254,
        required: true,
        singleLine: true,
      }).toLowerCase(),
      phone: cleanField(payload.phone, { name: 'Phone', maxLength: 40, singleLine: true }),
      company: cleanField(payload.company, {
        name: 'Company',
        maxLength: 120,
        singleLine: true,
      }),
      purpose: cleanField(payload.purpose, {
        name: 'Purpose',
        maxLength: 16,
        required: true,
        singleLine: true,
      }),
      interest: cleanField(payload.interest, {
        name: 'Interest',
        maxLength: 80,
        required: true,
        singleLine: true,
      }),
      message: cleanField(payload.message, {
        name: 'Message',
        minLength: 20,
        maxLength: 4_000,
        required: true,
      }),
    };
  } catch {
    return jsonResponse(400, { ok: false });
  }

  if (
    !isValidEmail(fields.email)
    || !isValidPhone(fields.phone)
    || !allowedPurposes.has(fields.purpose)
    || !allowedInterests.has(fields.interest)
  ) {
    return jsonResponse(400, { ok: false });
  }

  const startedAt = Number(payload.startedAt);
  const completionTime = Date.now() - startedAt;
  if (
    !Number.isFinite(startedAt) ||
    completionTime < MIN_COMPLETION_TIME_MS ||
    completionTime > MAX_FORM_AGE_MS
  ) {
    return jsonResponse(400, { ok: false });
  }

  const submissionId = typeof payload.submissionId === 'string' ? payload.submissionId : '';
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(submissionId)) {
    return jsonResponse(400, { ok: false });
  }

  const turnstileToken = typeof payload.turnstileToken === 'string' ? payload.turnstileToken : '';
  if (!turnstileToken || turnstileToken.length > 2_048) {
    return jsonResponse(400, { ok: false, code: 'security_check_failed' });
  }

  const isLocal = isLocalHostname(requestUrl.hostname);
  const turnstileSecret = env.TURNSTILE_SECRET_KEY;
  if (!turnstileSecret || (!isLocal && turnstileSecret === TEST_TURNSTILE_SECRET)) {
    return jsonResponse(503, { ok: false });
  }

  let turnstilePassed = false;
  try {
    turnstilePassed = await verifyTurnstile({
      token: turnstileToken,
      secret: turnstileSecret,
      remoteIp: request.headers.get('CF-Connecting-IP'),
      hostname: requestUrl.hostname,
      isLocal,
    });
  } catch {
    return jsonResponse(503, { ok: false });
  }

  if (!turnstilePassed) {
    return jsonResponse(400, { ok: false, code: 'security_check_failed' });
  }

  const resendApiKey = env.RESEND_API_KEY;
  const sender = env.RESEND_FROM_EMAIL || 'SSS Website <website@salahuddinss.com.bh>';
  const emailRoute = emailRoutes[fields.interest];
  const routeAddresses = [...emailRoute.to, ...(emailRoute.cc || [])];
  if (
    !resendApiKey
    || !routeAddresses.every(isValidEmail)
    || /[\r\n]/.test(sender)
    || sender.length > 254
  ) {
    return jsonResponse(503, { ok: false });
  }

  const submittedAt = new Date().toISOString();
  const emailContent = buildEmail({ ...fields, submittedAt });

  let resendResponse;
  try {
    resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `contact/${submissionId}`,
      },
      body: JSON.stringify({
        from: sender,
        to: emailRoute.to,
        ...(emailRoute.cc ? { cc: emailRoute.cc } : {}),
        reply_to: fields.email,
        subject: `${fields.purpose === 'quote' ? 'Website Quote Request' : 'Website Enquiry'}: ${fields.interest}`,
        html: emailContent.html,
        text: emailContent.text,
      }),
      signal: timeoutSignal(10_000),
    });
  } catch {
    return jsonResponse(502, { ok: false });
  }

  if (!resendResponse.ok) {
    console.error('Contact email delivery failed.', { status: resendResponse.status });
    return jsonResponse(502, { ok: false });
  }

  return jsonResponse(200, { ok: true });
}

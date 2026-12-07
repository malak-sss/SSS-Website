import assert from 'node:assert/strict';
import { onRequest } from '../functions/api/contact.js';

const localUrl = 'http://localhost:8788/api/contact';
const validPayload = {
  fullName: 'Malak Test',
  email: 'visitor@example.com',
  phone: '+973 1700 0000',
  company: 'Salahuddin Softtech Solutions',
  purpose: 'inquiry',
  interest: 'General Inquiry',
  message: '<script>alert(1)</script>\nA legitimate message.',
  website: '',
  startedAt: Date.now() - 5_000,
  submissionId: '8cbec7c8-6f8f-4ceb-945e-a2dd0205fc40',
  turnstileToken: 'XXXX.DUMMY.TOKEN.XXXX',
};

const env = {
  RESEND_API_KEY: 're_test_only',
  RESEND_FROM_EMAIL: 'SSS Website <website@salahuddinss.com.bh>',
  TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA',
};

function makeRequest(payload = validPayload, { url = localUrl, origin = new URL(url).origin, method = 'POST' } = {}) {
  return new Request(url, {
    method,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Origin: origin,
      'Sec-Fetch-Site': 'same-origin',
    },
    body: method === 'POST' ? JSON.stringify(payload) : undefined,
  });
}

const realFetch = globalThis.fetch;
const externalCalls = [];
globalThis.fetch = async (url, init) => {
  externalCalls.push({ url: String(url), init });

  if (String(url).includes('/turnstile/v0/siteverify')) {
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (String(url) === 'https://api.resend.com/emails') {
    return new Response(JSON.stringify({ id: 'email_test' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  throw new Error(`Unexpected external request: ${url}`);
};

try {
  const methodResponse = await onRequest({ request: makeRequest(null, { method: 'GET' }), env });
  assert.equal(methodResponse.status, 405);

  const originResponse = await onRequest({
    request: makeRequest(validPayload, { origin: 'https://attacker.example' }),
    env,
  });
  assert.equal(originResponse.status, 403);

  const invalidResponse = await onRequest({
    request: makeRequest({ ...validPayload, email: 'not-an-email' }),
    env,
  });
  assert.equal(invalidResponse.status, 400);

  const invalidPhoneResponse = await onRequest({
    request: makeRequest({ ...validPayload, phone: 'call me urgently' }),
    env,
  });
  assert.equal(invalidPhoneResponse.status, 400);

  const shortMessageResponse = await onRequest({
    request: makeRequest({ ...validPayload, message: 'Too short' }),
    env,
  });
  assert.equal(shortMessageResponse.status, 400);

  const unknownInterestResponse = await onRequest({
    request: makeRequest({ ...validPayload, interest: 'User controlled recipient' }),
    env,
  });
  assert.equal(unknownInterestResponse.status, 400);

  const callCountBeforeHoneypot = externalCalls.length;
  const honeypotResponse = await onRequest({
    request: makeRequest({ website: 'https://spam.example' }),
    env,
  });
  assert.equal(honeypotResponse.status, 200);
  assert.equal(externalCalls.length, callCountBeforeHoneypot);

  const successResponse = await onRequest({ request: makeRequest(), env });
  assert.equal(successResponse.status, 200);
  assert.deepEqual(await successResponse.json(), { ok: true });

  const resendCall = externalCalls.find((call) => call.url === 'https://api.resend.com/emails');
  assert.ok(resendCall);
  const resendBody = JSON.parse(resendCall.init.body);
  assert.deepEqual(resendBody.to, ['info@salahuddinss.com.bh']);
  assert.equal(resendBody.cc, undefined);
  assert.equal(resendBody.subject, 'Website Enquiry: General Inquiry');
  assert.equal(resendBody.reply_to, 'visitor@example.com');
  assert.equal(resendBody.from, 'SSS Website <website@salahuddinss.com.bh>');
  assert.equal(resendBody.html.includes('<script>alert(1)</script>'), false);
  assert.equal(resendBody.html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'), true);
  assert.equal(resendBody.html.includes('New website enquiry'), false);
  assert.equal(resendBody.html.includes('>Interest</td>'), false);
  assert.equal(resendBody.html.includes('height:1.6em'), true);
  assert.equal(resendBody.html.includes('height:3.2em'), true);
  assert.equal(
    resendBody.text.includes(
      'Name: Malak Test\nCompany: Salahuddin Softtech Solutions\nEmail: visitor@example.com\nPhone: +973 1700 0000\n\nMessage: <script>alert(1)</script>\nA legitimate message.\n\n\nSubmitted:',
    ),
    true,
  );

  const routingCases = [
    {
      interest: 'AEC Software & Licensing',
      submissionId: '560898b0-bc91-47a7-b716-32ff96769a49',
      to: ['info@salahuddinss.com.bh'],
      cc: ['vishnu@salahuddinss.com.bh', 'jobin@salahuddinss.com.bh'],
    },
    {
      interest: 'IT & Hardware Supply',
      submissionId: '0f04ee12-0ea5-4a27-8f9b-775ca2b85aca',
      to: ['info@salahuddinss.com.bh'],
      cc: ['fairooz@salahuddinss.com.bh'],
    },
    {
      interest: '3D Laser Scanning',
      submissionId: 'a2e9f0d1-5302-4ea6-9ae1-7f8553eb99b1',
      to: ['info@salahuddinss.com.bh'],
      cc: ['vishnusk@salahuddinss.com.bh'],
    },
    {
      interest: 'Ground Penetrating Radar',
      submissionId: 'c767da5a-d010-46ec-8e14-1b348f45c6e3',
      to: ['info@salahuddinss.com.bh'],
      cc: ['vishnusk@salahuddinss.com.bh'],
    },
    {
      interest: 'Cybersecurity & Surveillance',
      submissionId: '0c853a76-a231-4d0a-b922-3a9e840faade',
      to: ['info@salahuddinss.com.bh'],
      cc: ['vishnusk@salahuddinss.com.bh'],
    },
    {
      interest: 'Digital Solutions & AI',
      submissionId: 'ef697d85-8de7-4676-a8b3-1c28293deed5',
      to: ['info@salahuddinss.com.bh'],
      cc: ['jalal@salahuddinss.com.bh', 'malak@salahuddinss.com.bh'],
    },
    {
      interest: 'Adobe',
      submissionId: 'cf8b3790-d17c-49f9-b38f-0886af66f1cf',
      to: ['info@salahuddinss.com.bh'],
    },
    {
      interest: 'Careers',
      submissionId: '9c00e1bd-87fe-4b55-8d31-5f8a6cf9aec0',
      to: ['fahad@salahuddinss.com.bh', 'jobin@salahuddinss.com.bh'],
    },
  ];

  for (const routingCase of routingCases) {
    const routingResponse = await onRequest({
      request: makeRequest({
        ...validPayload,
        interest: routingCase.interest,
        submissionId: routingCase.submissionId,
      }),
      env,
    });
    assert.equal(routingResponse.status, 200, routingCase.interest);

    const resendCalls = externalCalls.filter((call) => call.url === 'https://api.resend.com/emails');
    const routedBody = JSON.parse(resendCalls.at(-1).init.body);
    assert.deepEqual(routedBody.to, routingCase.to, `${routingCase.interest} to`);
    if (routingCase.cc) {
      assert.deepEqual(routedBody.cc, routingCase.cc, `${routingCase.interest} cc`);
    } else {
      assert.equal(routedBody.cc, undefined, `${routingCase.interest} cc`);
    }
    assert.equal(
      routedBody.subject,
      `Website Enquiry: ${routingCase.interest}`,
      `${routingCase.interest} subject`,
    );
  }

  const quoteResponse = await onRequest({
    request: makeRequest({
      ...validPayload,
      purpose: 'quote',
      interest: 'Adobe',
      submissionId: '9817478d-ee82-4f58-8f86-5a7be1984213',
    }),
    env,
  });
  assert.equal(quoteResponse.status, 200);
  const quoteCalls = externalCalls.filter((call) => call.url === 'https://api.resend.com/emails');
  const quoteBody = JSON.parse(quoteCalls.at(-1).init.body);
  assert.deepEqual(quoteBody.to, ['info@salahuddinss.com.bh']);
  assert.equal(quoteBody.cc, undefined);
  assert.equal(quoteBody.subject, 'Website Quote Request: Adobe');

  const productionResponse = await onRequest({
    request: makeRequest(validPayload, {
      url: 'https://sss.pages.dev/api/contact',
      origin: 'https://sss.pages.dev',
    }),
    env,
  });
  assert.equal(productionResponse.status, 503);

  console.log('Contact function security tests passed.');
} finally {
  globalThis.fetch = realFetch;
}

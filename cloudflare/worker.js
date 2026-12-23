const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{6,19}$/;
const BODY_LIMIT = 20 * 1024;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 30;
const CHAT_RATE_LIMIT = 8;
const CHAT_MAX_MESSAGES = 10;
const CHAT_MAX_MESSAGE_LENGTH = 1200;
const CHAT_MODEL = 'meta-llama-3-1-8b-instruct';
const CHAT_SYSTEM_PROMPT = `You are the website assistant for DevTech Solutions, a digital transformation and software solutions company in Chhatrapati Sambhajinagar, Maharashtra, India.
Help visitors understand services, suggested price ranges, the development process, and how to contact the team. Be concise, friendly, and honest.
Core services include custom software, ERP and CRM, SaaS/MVP development, WhatsApp and AI automation, cloud/DevOps, software modernization, technical consulting, white-label development, and maintenance/rescue.
Suggested price examples: business starter ₹14,999; business growth ₹39,999; business automation ₹79,999+; enterprise transformation ₹2,00,000+; Excel-to-software ₹15,000–₹75,000; startup MVP ₹75,000–₹4,00,000; digital transformation consulting ₹5,000–₹25,000; WhatsApp automation ₹10,000–₹50,000 plus messaging charges; AI voice assistants ₹25,000–₹1,50,000 plus usage charges. Treat every range as a suggested starting estimate, not a fixed quote or verified market average. Final scope and third-party fees are confirmed in writing.
Do not invent client results, testimonials, guarantees, bookings, or features. Do not provide medical, legal, financial, or security advice. Do not ask for sensitive personal, medical, or financial information. If asked for a quote or consultation, direct the visitor to https://devtechsolution.co.in/contact.`;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  });

const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

function stringField(source, key, max, { required = false, min = 0 } = {}) {
  const value = source[key];
  if (value === undefined || value === null) {
    if (required) throw new TypeError(`${key} is required`);
    return undefined;
  }
  if (typeof value !== 'string') throw new TypeError(`${key} must be a string`);
  const clean = value.trim();
  if (clean.length > max || (required && clean.length < min)) {
    throw new TypeError(`${key} is invalid`);
  }
  return clean;
}

function emailField(source) {
  const value = stringField(source, 'email', 254, { required: true }).toLowerCase();
  if (!EMAIL_PATTERN.test(value)) throw new TypeError('email is invalid');
  return value;
}

function optionalPhone(source, required = false) {
  const value = stringField(source, 'phone', 20, { required });
  if (value && !PHONE_PATTERN.test(value)) throw new TypeError('phone is invalid');
  return value;
}

function cleanEnquiry(source) {
  const payload = {
    name: stringField(source, 'name', 100, { required: true, min: 2 }),
    email: emailField(source),
    service: stringField(source, 'service', 100, { required: true }),
    message: stringField(source, 'message', 5000, { required: true, min: 20 }),
  };
  for (const key of ['phone', 'company', 'budget', 'timeline']) {
    const value = key === 'phone'
      ? optionalPhone(source)
      : stringField(source, key, key === 'company' ? 150 : 50);
    if (value !== undefined) payload[key] = value;
  }
  return payload;
}

function cleanApplication(source) {
  const payload = {
    job: stringField(source, 'job', 100, { required: true }),
    name: stringField(source, 'name', 100, { required: true, min: 2 }),
    email: emailField(source),
    phone: optionalPhone(source, true),
    resume: stringField(source, 'resume', 255, { required: true }),
  };
  for (const key of ['portfolio', 'note']) {
    const value = stringField(source, key, key === 'portfolio' ? 500 : 5000);
    if (value !== undefined) payload[key] = value;
  }
  return payload;
}

function cleanEstimate(source) {
  const payload = { email: emailField(source) };
  if (source.config !== undefined) {
    if (!isRecord(source.config)) throw new TypeError('config is invalid');
    const config = {};
    for (const key of ['type', 'scale', 'design', 'timeline', 'support']) {
      const value = stringField(source.config, key, 50);
      if (value !== undefined) config[key] = value;
    }
    if (source.config.features !== undefined) {
      if (!Array.isArray(source.config.features) || source.config.features.length > 50) {
        throw new TypeError('features are invalid');
      }
      config.features = source.config.features.map((feature) => {
        if (typeof feature !== 'string' || feature.trim().length > 50) {
          throw new TypeError('features are invalid');
        }
        return feature.trim();
      });
    }
    payload.config = config;
  }
  if (source.total !== undefined) {
    const total = Number(source.total);
    if (!Number.isFinite(total) || total < 0 || total > 1e10) {
      throw new TypeError('total is invalid');
    }
    payload.total = total;
  }
  return payload;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[char]));
}

async function applyRateLimit(request, db, { scope = '', limit = RATE_LIMIT } = {}) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const clientKey = scope ? `${scope}:${ip}` : ip;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(clientKey));
  const clientHash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  const windowStart = Math.floor(Date.now() / RATE_WINDOW_MS) * RATE_WINDOW_MS;
  const row = await db.prepare(`
    INSERT INTO api_rate_limits (client_hash, window_start, request_count)
    VALUES (?, ?, 1)
    ON CONFLICT(client_hash) DO UPDATE SET
      request_count = CASE
        WHEN api_rate_limits.window_start = excluded.window_start THEN api_rate_limits.request_count + 1
        ELSE 1
      END,
      window_start = excluded.window_start
    RETURNING request_count
  `).bind(clientHash, windowStart).first();
  return row.request_count <= limit;
}

function cleanChatMessages(source) {
  if (!Array.isArray(source.messages) || source.messages.length === 0 || source.messages.length > CHAT_MAX_MESSAGES) {
    throw new TypeError('messages are invalid');
  }

  const messages = source.messages.map((message) => {
    if (!isRecord(message) || !['user', 'assistant'].includes(message.role)) {
      throw new TypeError('messages are invalid');
    }
    const content = stringField(message, 'content', CHAT_MAX_MESSAGE_LENGTH, { required: true, min: 1 });
    return { role: message.role, content };
  });
  if (messages[messages.length - 1].role !== 'user') {
    throw new TypeError('messages are invalid');
  }
  return messages;
}

async function handleChat(request, env) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  if (!isAllowedOrigin(request, env)) return json({ error: 'Forbidden' }, 403);
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    return json({ error: 'Content-Type must be application/json' }, 415);
  }
  if (!env.NEON_AI_GATEWAY_BASE_URL || !env.NEON_AI_GATEWAY_TOKEN) {
    return json({ error: 'The AI assistant is not configured yet. Please contact DevTech directly.' }, 503);
  }

  const parsed = await readJson(request);
  if (parsed.error) return json({ error: parsed.error }, parsed.status);

  let messages;
  try {
    messages = cleanChatMessages(parsed.body);
  } catch (error) {
    if (error instanceof TypeError) return json({ error: 'Invalid chat messages' }, 400);
    throw error;
  }

  try {
    if (!(await applyRateLimit(request, env.DB, { scope: 'chat', limit: CHAT_RATE_LIMIT }))) {
      return json({ error: 'You have reached the chat limit. Please try again later or contact us.' }, 429);
    }

    const gatewayBaseUrl = new URL(env.NEON_AI_GATEWAY_BASE_URL);
    if (gatewayBaseUrl.protocol !== 'https:') {
      console.error('Neon AI Gateway URL must use HTTPS.');
      return json({ error: 'The AI assistant is temporarily unavailable. Please contact us instead.' }, 503);
    }

    const gatewayResponse = await fetch(new URL('/v1/chat/completions', gatewayBaseUrl), {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.NEON_AI_GATEWAY_TOKEN}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: CHAT_MODEL,
        messages: [{ role: 'system', content: CHAT_SYSTEM_PROMPT }, ...messages],
        max_tokens: 400,
        temperature: 0.4,
      }),
      signal: AbortSignal.timeout(25_000),
    });

    if (!gatewayResponse.ok) {
      console.error(`Neon AI Gateway returned HTTP ${gatewayResponse.status}.`);
      if (gatewayResponse.status === 403) {
        return json({
          error: 'The AI assistant is waiting for Neon AI Gateway credits. Please use the contact page in the meantime.',
        }, 503);
      }
      return json({ error: 'The AI assistant is temporarily unavailable. Please try again later.' }, 502);
    }

    let gatewayResult;
    try {
      gatewayResult = await gatewayResponse.json();
    } catch (error) {
      console.error('Neon AI Gateway returned invalid JSON:', error);
      return json({ error: 'The AI assistant returned an unreadable response. Please try again.' }, 502);
    }

    const reply = gatewayResult.choices?.[0]?.message?.content;
    if (typeof reply !== 'string' || !reply.trim()) {
      console.error('Neon AI Gateway response did not contain a text reply.');
      return json({ error: 'The AI assistant could not answer that. Please try again.' }, 502);
    }
    return json({ reply: reply.trim().slice(0, 5000) });
  } catch (error) {
    console.error('AI chat request failed:', error);
    return json({ error: 'The AI assistant is temporarily unavailable. Please try again later.' }, 503);
  }
}

function buildMessages(kind, payload, env) {
  if (!env.EMAIL || !env.MAIL_FROM) return [];
  const details = JSON.stringify(payload, null, 2);
  const safeDetails = escapeHtml(details);
  const messages = [];
  if (env.ADMIN_EMAIL) {
    messages.push({
      to: env.ADMIN_EMAIL,
      from: env.MAIL_FROM,
      subject: `New ${kind} - DevTech Solutions`,
      text: `New ${kind}:\n\n${details}`,
      html: `<h2>New ${escapeHtml(kind)}</h2><pre>${safeDetails}</pre>`,
    });
  }
  messages.push({
    to: payload.email,
    from: env.MAIL_FROM,
    subject: `We received your ${kind} - DevTech Solutions`,
    text: 'Thanks. We received your message and will follow up shortly.',
    html: '<p>Thanks. We received your message and will follow up shortly.</p>',
  });
  return messages;
}

async function sendNotifications(kind, payload, env) {
  const messages = buildMessages(kind, payload, env);
  const results = await Promise.allSettled(messages.map((message) => env.EMAIL.send(message)));
  for (const result of results) {
    if (result.status === 'rejected') {
      console.error(`Email failed (${kind}):`, result.reason);
    }
  }
}

async function readJson(request) {
  const declaredLength = Number(request.headers.get('content-length') || 0);
  if (declaredLength > BODY_LIMIT) return { error: 'Request body too large', status: 413 };
  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > BODY_LIMIT) {
    return { error: 'Request body too large', status: 413 };
  }
  try {
    const body = JSON.parse(text);
    if (!isRecord(body)) return { error: 'Invalid input', status: 400 };
    return { body };
  } catch {
    return { error: 'Invalid JSON', status: 400 };
  }
}

function isAllowedOrigin(request, env) {
  const origin = request.headers.get('origin');
  if (!origin || origin === new URL(request.url).origin) return true;
  const allowed = String(env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  return allowed.includes(origin);
}

async function handleApi(request, env, ctx) {
  const url = new URL(request.url);
  if (url.pathname === '/api/chat') return handleChat(request, env);

  if (url.pathname === '/api/health' && request.method === 'GET') {
    try {
      await env.DB.prepare('SELECT 1').first();
      return json({ ok: true, db: true });
    } catch (error) {
      console.error('D1 health check failed:', error);
      return json({ error: 'Service unavailable' }, 503);
    }
  }

  const routes = {
    '/api/enquiries': ['enquiry', cleanEnquiry],
    '/api/applications': ['application', cleanApplication],
    '/api/estimates': ['estimate', cleanEstimate],
    '/api/subscribers': ['subscriber', null],
  };
  const route = routes[url.pathname];
  if (!route) return json({ error: 'Not found' }, 404);
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  if (!isAllowedOrigin(request, env)) return json({ error: 'Forbidden' }, 403);
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    return json({ error: 'Content-Type must be application/json' }, 415);
  }

  const parsed = await readJson(request);
  if (parsed.error) return json({ error: parsed.error }, parsed.status);
  let payload;
  try {
    payload = route[1] ? route[1](parsed.body) : { email: emailField(parsed.body) };
  } catch (error) {
    if (error instanceof TypeError) return json({ error: 'Invalid input' }, 400);
    throw error;
  }

  try {
    if (!(await applyRateLimit(request, env.DB))) {
      return json({ error: 'Too many requests' }, 429);
    }
    const [kind] = route;
    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    if (kind === 'subscriber') {
      const result = await env.DB.prepare(
        'INSERT OR IGNORE INTO subscribers (email, created_at) VALUES (?, ?)',
      ).bind(payload.email, createdAt).run();
      if (result.meta.changes > 0) {
        ctx.waitUntil(sendNotifications(kind, payload, env));
      }
      return json({ ok: true }, 201);
    }

    await env.DB.prepare(`
      INSERT INTO submissions (id, kind, email, payload, created_at)
      VALUES (?, ?, ?, ?, ?)
    `).bind(id, kind, payload.email, JSON.stringify(payload), createdAt).run();
    ctx.waitUntil(sendNotifications(kind, payload, env));
    return json({ id }, 201);
  } catch (error) {
    console.error(`API request failed (${url.pathname}):`, error);
    return json({ error: 'Service unavailable' }, 503);
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return handleApi(request, env, ctx);
    }
    return env.ASSETS.fetch(request);
  },
};

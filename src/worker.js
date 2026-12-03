const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

const clean = (value, max = 500) => String(value ?? "").trim().slice(0, max);
const allowedPackages = {
  essential: { PKR: 999, USD: 9 },
  signature: { PKR: 1999, USD: 19 },
  luxury: { PKR: 3499, USD: 35 }
};
const statuses = new Set(["payment_review", "approved", "in_progress", "delivered", "rejected"]);

function authorized(request, env) {
  const supplied = request.headers.get("authorization") || "";
  const expected = env.ADMIN_TOKEN || "";
  if (!expected || !supplied.startsWith("Bearer ")) return false;
  const a = supplied.slice(7);
  if (a.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

function validMapUrl(value) {
  if (!value) return null;
  try {
    const u = new URL(value);
    return ["https:", "http:"].includes(u.protocol) && ["maps.app.goo.gl", "google.com", "www.google.com"].some(h => u.hostname === h || u.hostname.endsWith("." + h)) ? u.href : null;
  } catch { return null; }
}

async function createOrder(request, env) {
  if (!env.DB) return json({ error: "Orders are not configured yet. Please contact us on WhatsApp." }, 503);
  let data;
  try { data = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }

  const customer = clean(data.customerName, 100);
  const whatsapp = clean(data.whatsapp, 40);
  const country = clean(data.country, 80);
  const currency = data.currency === "USD" ? "USD" : "PKR";
  const packageId = clean(data.packageId, 20).toLowerCase();
  const pkg = allowedPackages[packageId];
  const occasion = clean(data.occasion, 40);
  const templateId = clean(data.templateId, 100);
  const paymentMethod = clean(data.paymentMethod, 40);
  if (!customer || !whatsapp || !country || !pkg || !occasion || !templateId || !paymentMethod) {
    return json({ error: "Please complete all required fields." }, 400);
  }
  const price = pkg[currency];
  const id = crypto.randomUUID();
  const orderNumber = "SM-" + new Date().toISOString().slice(2,10).replace(/-/g,"") + "-" + crypto.randomUUID().slice(0,6).toUpperCase();
  const values = [
    id, orderNumber, customer, clean(data.email, 150) || null, whatsapp, country, currency,
    packageId, price, occasion, templateId, clean(data.brideName,100) || null,
    clean(data.groomName,100) || null, clean(data.eventDate,20) || null,
    clean(data.eventTime,20) || null, clean(data.venue,250) || null,
    validMapUrl(data.mapUrl), clean(data.language,8) || "en",
    clean(data.notes,1000) || null, paymentMethod, clean(data.paymentReference,120) || null
  ];
  await env.DB.prepare(`INSERT INTO orders (
    id, order_number, customer_name, email, whatsapp, country, currency, package_id,
    package_price, occasion, template_id, bride_name, groom_name, event_date, event_time,
    venue, map_url, language, notes, payment_method, payment_reference
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(...values).run();
  return json({ ok: true, orderNumber, message: "Order received. We will verify your payment and contact you shortly." }, 201);
}

async function adminApi(request, env, url) {
  if (!authorized(request, env)) return json({ error: "Unauthorized." }, 401);
  if (!env.DB) return json({ error: "Database is not configured." }, 503);

  if (request.method === "GET" && url.pathname === "/api/admin/orders") {
    const result = await env.DB.prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT 200").all();
    return json({ orders: result.results || [] });
  }
  const match = url.pathname.match(/^\\/api\\/admin\\/orders\\/([A-Za-z0-9-]+)$/);
  if (request.method === "PATCH" && match) {
    let data;
    try { data = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }
    const status = clean(data.orderStatus, 30);
    const paymentStatus = clean(data.paymentStatus, 30);
    if (!statuses.has(status) || !["unverified","verified","refunded"].includes(paymentStatus)) return json({ error: "Invalid status." }, 400);
    if (status === "approved" && paymentStatus !== "verified") return json({ error: "Verify payment before approving an invitation." }, 409);
    if (paymentStatus === "refunded" || status === "rejected") {
      await env.DB.prepare("UPDATE orders SET order_status = ?, payment_status = ?, invite_slug = NULL, admin_notes = ?, updated_at = datetime('now') WHERE id = ?")
        .bind(status, paymentStatus, clean(data.adminNotes,1000) || null, match[1]).run();
      return json({ ok: true, locked: true });
    }
    const existing = await env.DB.prepare("SELECT invite_slug FROM orders WHERE id = ?").bind(match[1]).first();
    if (!existing) return json({ error: "Order not found." }, 404);
    const slug = status === "approved" ? (existing.invite_slug || crypto.randomUUID().replace(/-/g,"").slice(0,20)) : null;
    await env.DB.prepare("UPDATE orders SET order_status = ?, payment_status = ?, invite_slug = ?, admin_notes = ?, updated_at = datetime('now') WHERE id = ?")
      .bind(status, paymentStatus, slug, clean(data.adminNotes,1000) || null, match[1]).run();
    return json({ ok: true, inviteUrl: slug ? new URL("/invite/"+slug, request.url).href : null });
  }
  return json({ error: "Not found." }, 404);
}

async function publicInvite(env, slug) {
  if (!env.DB) return json({ error: "Invitation service unavailable." }, 503);
  const row = await env.DB.prepare("SELECT order_number, template_id, occasion, bride_name, groom_name, event_date, event_time, venue, map_url, language, notes, payment_status, order_status FROM orders WHERE invite_slug = ?").bind(slug).first();
  if (!row || row.payment_status !== "verified" || row.order_status !== "approved") {
    return json({ locked: true, message: "This invitation is not available yet. Please contact the host." }, 423);
  }
  return json({ ok: true, invitation: row });
}

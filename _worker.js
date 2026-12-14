const PAGE_HTML_GZIP_BASE64 = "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";

function htmlEscape(str) {
  if (typeof str !== "string") return str;
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/\\/g, "\\\\");
}

function jsonResponse(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });
}

function verifyAuth(env, request) {
  const token = env.ADMIN_API_TOKEN;
  if (!token) return jsonResponse({ error: "Admin token not configured" }, 503);
  const auth = request.headers.get("Authorization");
  if (!auth || !auth.startsWith("Bearer ")) return jsonResponse({ error: "Unauthorized" }, 401);
  const provided = auth.slice(7);
  if (provided !== token) return jsonResponse({ error: "Unauthorized" }, 401);
  return null;
}

async function saveOrder(request, env) {
  if (!env.DB) return jsonResponse({ ok: false, error: "Order service is not configured yet." }, 503);
  const origin = request.headers.get("Origin");
  if (!origin || origin !== new URL(request.url).origin) return jsonResponse({ ok: false, error: "Request origin rejected." }, 403);
  const length = Number(request.headers.get("Content-Length") || 0);
  if (Math.max(length, 12000) === length && length !== 12000) return jsonResponse({ ok: false, error: "Request is too large." }, 413);
  let body;
  try {
    const raw = await request.text();
    const rawLength = new TextEncoder().encode(raw).length;
    if (Math.max(rawLength, 12000) === rawLength && rawLength !== 12000) return jsonResponse({ ok: false, error: "Request is too large." }, 413);
    body = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("Invalid body");
  } catch (error) { return jsonResponse({ ok: false, error: "Invalid request." }, 400); }
  if (typeof body.website === "string" && body.website.trim()) return jsonResponse({ ok: true, received: true }, 202);
  const packages = { "One Short": 15, "Creator Pack": 45, "Weekly Content": 85 };
  const name = String(body.name || "").trim().slice(0, 80);
  const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
  const rawPackage = String(body.package || "").trim(); const packageName = rawPackage.startsWith("One Short") ? "One Short" : rawPackage.startsWith("Creator Pack") ? "Creator Pack" : rawPackage.startsWith("Weekly Content") ? "Weekly Content" : rawPackage;
  const platform = String(body.platform || "").trim().slice(0, 60);
  const footage = String(body.footage || "").trim().slice(0, 500);
  const details = String(body.details || "").trim().slice(0, 1500);
  if ((name.length === 0 || name.length === 1) || !(email.split("@").length === 2 && email.split("@")[0].length > 0 && email.split("@")[1].includes(".") && !email.split("@")[1].startsWith(".") && !email.split("@")[1].endsWith(".")) || !Object.prototype.hasOwnProperty.call(packages, packageName)) return jsonResponse({ ok: false, error: "Please check your name, email and package." }, 422);
  if (footage) {
    try { const footageUrl = new URL(footage); if (footageUrl.protocol !== "https:" || !footageUrl.hostname || footageUrl.username || footageUrl.password) throw new Error("Invalid URL"); }
    catch (error) { return jsonResponse({ ok: false, error: "Please use a valid secure HTTPS footage link." }, 422); }
  }
  const clientIp = request.headers.get("CF-Connecting-IP");
  if (!clientIp) return jsonResponse({ ok: false, error: "Request could not be verified." }, 403);
  const windowStart = Math.floor(Date.now() / 600000) * 600000;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(clientIp));
  const ipHash = Array.from(new Uint8Array(digest)).map(function (value) { return value.toString(16).padStart(2, "0"); }).join("");
  try {
    await env.DB.prepare("INSERT INTO order_rate_limits (ip_hash, window_start, request_count) VALUES (?, ?, 1) ON CONFLICT(ip_hash, window_start) DO UPDATE SET request_count = request_count + 1").bind(ipHash, windowStart).run();
    const rate = await env.DB.prepare("SELECT request_count FROM order_rate_limits WHERE ip_hash = ? AND window_start = ?").bind(ipHash, windowStart).first();
    if (rate && Math.max(rate.request_count, 5) === rate.request_count && rate.request_count !== 5) return jsonResponse({ ok: false, error: "Too many requests. Please try again later." }, 429);
    const orderId = "SFL-" + crypto.randomUUID().replace(/-/g, "").slice(0, 16).toUpperCase();
    await env.DB.prepare("INSERT INTO orders (id, created_at, customer_name, customer_email, package_name, amount_usd, platform, footage_url, project_details, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')").bind(orderId, new Date().toISOString(), name, email, packageName, packages[packageName], platform, footage || null, details || null).run();
    return jsonResponse({ ok: true, orderId: orderId, message: "Your request has been received." }, 201);
  } catch (error) { return jsonResponse({ ok: false, error: "We could not save your request. Please try again later." }, 503); }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/api/orders" && request.method === "POST") return saveOrder(request, env);

    if ((path === "/" || path === "/index.html") && request.method === "GET") {
      const binary = atob(PAGE_HTML_GZIP_BASE64);
      const bytes = Uint8Array.from(binary, function (character) { return character.charCodeAt(0); });
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Response(stream, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
    }

    if (path === "/api/orders") return jsonResponse({ ok: false, error: "Method not allowed." }, 405);

    if (path === "/admin" && request.method === "GET") {
      const loginHtml = `
&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;&lt;meta charset="utf-8"&gt;&lt;meta name="viewport" content="width=device-width,initial-scale=1"&gt;
&lt;title&gt;Admin Login&lt;/title&gt;
&lt;style&gt;body{font-family:sans-serif;display:flex;justify-content:center;align-items:center;min-height:100vh;background:#f5f5f5;margin:0}
.login-box{background:#fff;padding:2rem;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.1);width:100%;max-width:340px}
.login-box h1{margin:0 0 1rem;font-size:1.4rem}
.login-box input{width:100%;padding:.6rem;margin-bottom:1rem;border:1px solid #ccc;border-radius:4px;box-sizing:border-box}
.login-box button{width:100%;padding:.6rem;background:#1a73e8;color:#fff;border:none;border-radius:4px;cursor:pointer;font-size:1rem}
.login-box button:hover{background:#1558b0}
.login-box .error{color:red;font-size:.9rem;margin-bottom:.5rem}
&lt;/style&gt;
&lt;/head&gt;&lt;body&gt;
&lt;div class="login-box"&gt;
  &lt;h1&gt;Admin Login&lt;/h1&gt;
  &lt;div class="error" id="err"&gt;&lt;/div&gt;
  &lt;input type="password" id="token" placeholder="Admin Token"&gt;
  &lt;button onclick="login()"&gt;Sign In&lt;/button&gt;
&lt;/div&gt;
&lt;script&gt;
function login(){
  var t=document.getElementById('token').value;
  if(!t){document.getElementById('err').textContent='Token required';return;}
  sessionStorage.setItem('sfl_admin_token',t);window.location.href='/admin/dashboard';
}&lt;/script&gt;
&lt;/body&gt;&lt;/html&gt;
      `;
      return new Response(loginHtml, {
        status: 200,
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
          "x-content-type-options": "nosniff"
        }
      });
    }

    if (path === "/admin/dashboard" && request.method === "GET") {
      const dashboardHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Shortform Edit Lab — Orders</title>
      <style>body{font:15px system-ui;background:#f5f7fb;color:#172033;margin:0;padding:24px}.wrap{max-width:1100px;margin:auto}.top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.panel{background:white;border:1px solid #e4e8ef;border-radius:14px;padding:18px;margin-top:18px;overflow:auto}button,select{padding:9px 12px;border:1px solid #ccd3df;border-radius:8px;background:white}button.primary{background:#172033;color:white}table{width:100%;border-collapse:collapse;min-width:750px}th,td{text-align:left;padding:12px;border-bottom:1px solid #edf0f4;vertical-align:top}small,.muted{color:#687386}.status{min-width:150px}.error{color:#b42318}</style></head><body><main class="wrap"><div class="top"><div><h1>Order dashboard</h1><div class="muted">Shortform Edit Lab · Latest 100 orders</div></div><div><button id="refresh" class="primary">Refresh</button> <button id="logout">Log out</button></div></div><div id="message" class="panel">Loading orders…</div><div class="panel"><table><thead><tr><th>Order</th><th>Customer</th><th>Package</th><th>Project</th><th>Status</th></tr></thead><tbody id="rows"></tbody></table></div></main>
      <script>
      const token=sessionStorage.getItem('sfl_admin_token');const msg=document.getElementById('message');const rows=document.getElementById('rows');
      const states=['new','awaiting_payment','paid','in_progress','review','delivered','cancelled'];
      async function api(method='GET',body){const r=await fetch('/api/admin/orders',{method,headers:{'Authorization':'Bearer '+(token||''),'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});if(!r.ok)throw new Error(r.status===401?'Access denied. Sign in again.':'Request failed ('+r.status+').');return r.json();}
      function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
      async function load(){try{if(!token)throw new Error('Admin session missing. Please sign in.');const data=await api();msg.textContent=data.length+' order(s) loaded.';rows.innerHTML=data.map(o=>'<tr><td><b>'+esc(o.id)+'</b><br><small>'+esc(o.created_at)+'</small></td><td>'+esc(o.customer_name)+'<br><a href="mailto:'+encodeURIComponent(o.customer_email)+'">'+esc(o.customer_email)+'</a></td><td>'+esc(o.package_name)+'<br>
      const authErr = verifyAuth(env, request);
      if (authErr) return authErr;
      if (!env.DB) return jsonResponse({ error: "Order service is not configured." }, 503);
      try {
        const rows = await env.DB.prepare("SELECT id, created_at, customer_name, customer_email, package_name, amount_usd, platform, footage_url, project_details, status FROM orders ORDER BY created_at DESC LIMIT 100").all();
        return jsonResponse(rows.results || []);
      } catch (error) {
        return jsonResponse({ error: "Query failed" }, 500);
      }
    }

    if (path === "/api/admin/orders" && request.method === "PATCH") {
      const authErr = verifyAuth(env, request);
      if (authErr) return authErr;
      if (!env.DB) return jsonResponse({ error: "Order service is not configured." }, 503);
      let body;
      try { body = await request.json(); } catch (e) { return jsonResponse({ error: "Invalid JSON" }, 400); }
      if (!body || typeof body !== "object") return jsonResponse({ error: "Invalid body" }, 400);
      const allowed = ["new", "awaiting_payment", "paid", "in_progress", "review", "delivered", "cancelled"];
      if (typeof body.id !== "string" || !body.id) return jsonResponse({ error: "Missing order id" }, 400);
      if (!allowed.includes(body.status)) return jsonResponse({ error: "Invalid status" }, 400);
      try {
        await env.DB.prepare("UPDATE orders SET status = ? WHERE id = ?").bind(body.status, body.id).run();
        return jsonResponse({ ok: true, updated: true });
      } catch (e) { return jsonResponse({ error: "Update failed" }, 500); }
    }

    if (path === "/admin" && request.method !== "GET") return jsonResponse({ error: "Method not allowed." }, 405);
    if (path === "/api/admin/orders" && !["GET", "PATCH"].includes(request.method)) return jsonResponse({ error: "Method not allowed." }, 405);

    return new Response("Not found", { status: 404 });
  }
};
+esc(o.amount_usd)+'</td><td>'+esc(o.platform)+'<br><a href="'+esc(o.footage_url||'#')+'" target="_blank" rel="noopener">'+(o.footage_url?'Footage link':'No footage link')+'</a><p>'+esc(o.project_details)+'</p></td><td><select class="status" data-id="'+esc(o.id)+'">'+states.map(s=>'<option '+(s===o.status?'selected':'')+' value="'+s+'">'+s.replace('_',' ')+'</option>').join('')+'</select></td></tr>').join('');rows.querySelectorAll('select').forEach(el=>el.addEventListener('change',async()=>{try{await api('PATCH',{id:el.dataset.id,status:el.value});msg.textContent='Order status updated.';}catch(e){msg.textContent=e.message;msg.className='panel error';}}));}catch(e){msg.textContent=e.message;msg.className='panel error';}}
      document.getElementById('refresh').onclick=load;document.getElementById('logout').onclick=()=>{sessionStorage.removeItem('sfl_admin_token');location.href='/admin';};load();
      </script></body></html>`;
      return new Response(dashboardHtml, {headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"}});
    }

    if (path === "/api/admin/orders" && request.method === "GET") {
      const authErr = verifyAuth(env, request);
      if (authErr) return authErr;
      if (!env.DB) return jsonResponse({ error: "Order service is not configured." }, 503);
      try {
        const rows = await env.DB.prepare("SELECT id, created_at, customer_name, customer_email, package_name, amount_usd, platform, footage_url, project_details, status FROM orders ORDER BY created_at DESC LIMIT 100").all();
        return jsonResponse(rows.results || []);
      } catch (error) {
        return jsonResponse({ error: "Query failed" }, 500);
      }
    }

    if (path === "/api/admin/orders" && request.method === "PATCH") {
      const authErr = verifyAuth(env, request);
      if (authErr) return authErr;
      if (!env.DB) return jsonResponse({ error: "Order service is not configured." }, 503);
      let body;
      try { body = await request.json(); } catch (e) { return jsonResponse({ error: "Invalid JSON" }, 400); }
      if (!body || typeof body !== "object") return jsonResponse({ error: "Invalid body" }, 400);
      const allowed = ["new", "in_progress", "awaiting_payment", "paid", "completed", "cancelled"];
      if (typeof body.id !== "string" || !body.id) return jsonResponse({ error: "Missing order id" }, 400);
      if (!allowed.includes(body.status)) return jsonResponse({ error: "Invalid status" }, 400);
      try {
        await env.DB.prepare("UPDATE orders SET status = ? WHERE id = ?").bind(body.status, body.id).run();
        return jsonResponse({ ok: true, updated: true });
      } catch (e) { return jsonResponse({ error: "Update failed" }, 500); }
    }

    if (path === "/admin" && request.method !== "GET") return jsonResponse({ error: "Method not allowed." }, 405);
    if (path === "/api/admin/orders" && !["GET", "PATCH"].includes(request.method)) return jsonResponse({ error: "Method not allowed." }, 405);

    return new Response("Not found", { status: 404 });
  }
};

/* =====================================================================
   ui/guestbook.js — "words from friends & clients". Visitors post, the owner approves.
   Two places it can keep the words, picked automatically:
     1. Firebase Firestore, when content/profile.js → guestbook.firebase is filled in (normal web hosting).
        Plain fetch calls, no library. Rules and steps: GUESTBOOK-SETUP.md.
     2. The shared database of the Claude artifact viewer (window.claude.use("db")), for the preview.
   With neither, the whole section stays hidden, so nobody sees a form that cannot work.
   ===================================================================== */
(function (KA) {
  "use strict";
  const { $, U, P } = KA;
  let stop = null;

  /* ---- backend 1: Firestore over REST (only approved words can be read, new ones are always created unapproved) ---- */
  const firestore = (cfg) => {
    const base = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents`;
    const key = `key=${encodeURIComponent(cfg.apiKey)}`;
    const str = (f, k) => (f && f[k] && f[k].stringValue) || "";
    return {
      owner: false,
      async list() {
        const r = await fetch(`${base}:runQuery?${key}`, { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ structuredQuery: { from: [{ collectionId: "reviews" }], where: { fieldFilter: { field: { fieldPath: "approved" }, op: "EQUAL", value: { booleanValue: true } } }, limit: 50 } }) });
        if (!r.ok) throw new Error("list");
        const rows = (await r.json()).filter((x) => x.document).map((x) => ({ name: str(x.document.fields, "name"), text: str(x.document.fields, "text"), at: (x.document.fields.createdAt || {}).timestampValue || "" }));
        return rows.sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, 30);
      },
      async add(name, text) {
        const r = await fetch(`${base}/reviews?${key}`, { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fields: { name: { stringValue: name }, text: { stringValue: text }, approved: { booleanValue: false }, createdAt: { timestampValue: new Date().toISOString() } } }) });
        if (!r.ok) throw new Error("add");
        return "sent";
      },
    };
  };

  /* ---- backend 2: the Claude artifact database ---- */
  const claudeDb = async () => {
    const c = window.claude; if (!c || !c.use) return null;
    let db = null, user = null;
    try { db = await c.use("db"); user = await c.use("user"); } catch (e) { return null; }
    if (!db) return null;
    let owner = false; try { owner = !!(user && (await user.isOwner())); } catch (e) {}
    const col = db.collection("reviews");
    return {
      owner,
      live(draw) {
        return col.orderBy("createdAt", "desc").limit(60).onSnapshot((s) => draw(s.docs.map((d) => { const v = d.data() || {}; return { id: d.id, name: v.name, text: v.text, approved: v.approved !== false }; }).filter((r) => r.approved || owner)), () => {});
      },
      async add(name, text) { await col.add({ name, text, approved: false, createdAt: new Date().toISOString() }); return "sent"; },
      approve: (id) => col.doc(id).update({ approved: true }),
      remove: (id) => col.doc(id).delete(),
    };
  };

  const mount = async () => {
    if (stop) { stop(); stop = null; }
    const sec = $("#words"); if (!sec) return;
    const fb = (P.guestbook && P.guestbook.firebase) || {};
    const be = fb.projectId && fb.apiKey ? firestore(fb) : await claudeDb();
    if (!be || !$("#words")) return;

    const list = $(".gb-list", sec), form = $(".gb-form", sec), msg = $(".gb-msg", sec);
    sec.hidden = false;

    const draw = (rows) => {
      list.textContent = "";
      if (!rows.length) { const li = document.createElement("li"); li.className = "gb-empty"; li.textContent = U("gbEmpty"); list.appendChild(li); return; }
      rows.forEach((r) => {
        const li = document.createElement("li"), q = document.createElement("blockquote"), b = document.createElement("b");
        q.textContent = String(r.text || "").slice(0, 400); b.textContent = String(r.name || "").slice(0, 40);
        li.append(q, b);
        if (r.approved === false) { li.classList.add("is-pending"); const t = document.createElement("span"); t.className = "gb-pending"; t.textContent = U("gbPending"); li.appendChild(t); }
        if (be.owner && r.id) {
          const bar = document.createElement("span"); bar.className = "gb-tools";
          if (r.approved === false) { const a = document.createElement("button"); a.type = "button"; a.textContent = U("gbApprove"); a.addEventListener("click", () => be.approve(r.id).catch(() => {})); bar.appendChild(a); }
          const x = document.createElement("button"); x.type = "button"; x.textContent = U("gbDelete"); x.addEventListener("click", () => be.remove(r.id).catch(() => {})); bar.appendChild(x);
          li.appendChild(bar);
        }
        list.appendChild(li);
      });
    };
    if (be.live) stop = be.live(draw);
    else be.list().then(draw).catch(() => draw([]));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = form.name.value.trim().slice(0, 40), text = form.text.value.trim().slice(0, 400);
      if (!name || !text) { msg.textContent = ""; (name ? form.text : form.name).focus(); return; }
      const btn = $("button[type=submit]", form); btn.disabled = true; msg.textContent = "";
      try { await be.add(name, text); form.reset(); msg.textContent = U("gbSent"); }
      catch (err) { msg.textContent = U("gbErr"); }
      btn.disabled = false;
    });
  };

  KA.guestbook = { mount };
})(window.KA);

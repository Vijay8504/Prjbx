/* KisanBox site behaviour: nav, basket, subscriptions, WhatsApp ordering, pincode, search */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");
  var CFG = window.KB_CONFIG || {}, P = window.KB_PRODUCTS || {}, BASE = window.KB_BASE || "";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ICON = {
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.2c0-.1-.2-.2-.5-.3z"/></svg>'
  };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /* ---------- storage (safe) ---------- */
  var mem = {};
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return mem[k] || d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; } }

  /* ---------- toast ---------- */
  var toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.classList.remove("show"); }, 2600);
  }

  /* ---------- prices ---------- */
  function priceOf(id, opt) { var p = (CFG.prices || {})[id]; return p && typeof p[opt] === "number" ? p[opt] : null; }
  function rupee(n) { return "₹" + n.toLocaleString("en-IN"); }
  function fromPrice(id) {
    var p = (CFG.prices || {})[id] || {}, vals = Object.keys(p).map(function (k) { return p[k]; }).filter(function (v) { return typeof v === "number"; });
    return vals.length ? (vals.length > 1 ? "From " : "") + rupee(Math.min.apply(null, vals)) : "Price on WhatsApp";
  }
  function paintPrices() {
    $$("[data-price-id]").forEach(function (el) {
      var id = el.getAttribute("data-price-id"), opt = el.getAttribute("data-price-opt");
      if (opt) { var v = priceOf(id, opt); el.textContent = v === null ? "Price on WhatsApp" : rupee(v); }
      else el.textContent = fromPrice(id);
    });
  }

  /* ---------- WhatsApp ---------- */
  function waUrl(text) { var n = (CFG.whatsapp || "").replace(/\D/g, ""); return n ? "https://wa.me/" + n + "?text=" + encodeURIComponent(text) : null; }
  function openWA(text) {
    var u = waUrl(text);
    if (u) { window.open(u, "_blank", "noopener"); return true; }
    showNoNumber(text); return false;
  }
  function showNoNumber(text) {
    openModal('<div style="padding:32px"><h2>WhatsApp number not set yet</h2><p class="lead">The site owner needs to add the WhatsApp ordering number in <code>assets/js/config.js</code>. Here is the message that would be sent:</p><pre style="white-space:pre-wrap;background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px;font:14px/1.5 var(--body)">' + esc(text) + '</pre>' + (CFG.email ? '<p>Meanwhile you can email it to <a href="mailto:' + esc(CFG.email) + '?subject=KisanBox%20order&body=' + encodeURIComponent(text) + '">' + esc(CFG.email) + '</a>.</p>' : "") + "</div>");
  }
  $$("[data-wa]").forEach(function (a) {
    var text = a.getAttribute("data-wa") || "Hi KisanBox!";
    var u = waUrl(text); if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener"; }
    else a.addEventListener("click", function (e) { e.preventDefault(); showNoNumber(text); });
  });

  /* ---------- header / nav ---------- */
  var header = $(".site-header");
  window.addEventListener("scroll", function () { if (header) header.classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });
  var menu = $("#menu"), burger = $(".burger"), scrim = $(".scrim");
  function setMenu(open) {
    if (!menu) return; menu.classList.toggle("open", open); if (scrim) scrim.classList.toggle("show", open);
    if (burger) burger.setAttribute("aria-expanded", String(open)); document.body.classList.toggle("lock", open);
    if (open) { var f = menu.querySelector("a,button"); if (f) f.focus(); }
  }
  if (burger) burger.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  if (scrim) scrim.addEventListener("click", function () { setMenu(false); });
  $$(".menu-close").forEach(function (b) { b.addEventListener("click", function () { setMenu(false); burger && burger.focus(); }); });
  $$(".dd-toggle").forEach(function (b) {
    b.addEventListener("click", function () {
      var li = b.parentElement, open = !li.classList.contains("open");
      $$(".has-dd.open").forEach(function (o) { if (o !== li) { o.classList.remove("open"); o.querySelector(".dd-toggle").setAttribute("aria-expanded", "false"); } });
      li.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open));
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-dd")) $$(".has-dd.open").forEach(function (o) { o.classList.remove("open"); o.querySelector(".dd-toggle").setAttribute("aria-expanded", "false"); });
  });

  /* ---------- reveal ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -60px 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else $$(".reveal").forEach(function (el) { el.classList.add("in"); });

  /* ---------- overlay / modal / drawer ---------- */
  var overlay = document.createElement("div"); overlay.className = "overlay"; document.body.appendChild(overlay);
  var modal = document.createElement("div"); modal.className = "modal"; modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true"); modal.setAttribute("aria-label", "Dialog"); document.body.appendChild(modal);
  var lastFocus = null;
  function closeBtn() { return '<button class="icon-btn close" type="button" aria-label="Close" data-close>' + ICON.x + "</button>"; }
  function openModal(html, cls) {
    lastFocus = document.activeElement; modal.className = "modal open " + (cls || ""); modal.innerHTML = closeBtn() + html;
    overlay.classList.add("show"); document.body.classList.add("lock");
    var f = modal.querySelector("input,button:not([data-close]),a") || modal.querySelector("[data-close]"); if (f) f.focus();
  }
  function closeAll() {
    modal.classList.remove("open"); drawer.classList.remove("open"); overlay.classList.remove("show"); document.body.classList.remove("lock"); setMenu(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  overlay.addEventListener("click", closeAll);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeAll(); $$(".has-dd.open").forEach(function (o) { o.classList.remove("open"); }); }
    if (e.key === "Tab") trap(e);
  });
  function trap(e) {
    var box = modal.classList.contains("open") ? modal : drawer.classList.contains("open") ? drawer : (menu && menu.classList.contains("open") ? menu : null);
    if (!box) return;
    var f = $$("a[href],button:not([disabled]),input,select,textarea", box).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) return; var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeAll(); });

  /* product name with Marathi name in brackets */
  function fullName(p) { return p.name + (p.mr ? " (" + p.mr + ")" : ""); }
  function nameHTML(p) { return esc(p.name) + (p.mr ? ' <span class="mr-name" lang="mr">(' + esc(p.mr) + ")</span>" : ""); }

  /* ---------- basket ---------- */
  var KEY = "kb_basket_v1";
  function getCart() { return load(KEY, []).filter(function (x) { return P[x.id]; }); }
  function setCart(c) { save(KEY, c); renderCart(); }
  function add(id, opt, freq, qty) {
    var c = getCart(), hit = c.filter(function (x) { return x.id === id && x.opt === opt && x.freq === freq; })[0];
    if (hit) hit.qty = Math.min(99, hit.qty + qty); else c.push({ id: id, opt: opt, freq: freq, qty: qty });
    setCart(c); toast("Added to basket: " + (P[id] ? fullName(P[id]) : id) + " (" + opt + ")");
  }
  function lineTotal(x) { var p = priceOf(x.id, x.opt); return p === null ? null : p * x.qty; }
  function totals(c) {
    var sum = 0, unknown = false; c.forEach(function (x) { var t = lineTotal(x); if (t === null) unknown = true; else sum += t; });
    return { sum: sum, unknown: unknown, count: c.reduce(function (a, x) { return a + x.qty; }, 0) };
  }
  function freqLabel(f) { return f === "weekly" ? "Every week (subscription)" : "One-time"; }
  function itemsHTML(c) {
    if (!c.length) return '<div class="empty"><p>Your basket is empty.</p><a class="btn btn-primary" href="' + BASE + 'shop.html">Shop KisanBox</a></div>';
    return c.map(function (x, i) {
      var p = P[x.id] || { name: x.id, img: "" }, t = lineTotal(x);
      return '<div class="line-item"><img src="' + BASE + p.img + '" alt="" width="72" height="72" loading="lazy"><div><h3>' + dietMark(x.id) + " " + nameHTML(p) + '</h3><div class="sub">' + esc(x.opt) + " · " + freqLabel(x.freq) + '</div><div class="qty" style="margin-top:8px"><button type="button" aria-label="Decrease quantity" data-q="' + i + '" data-d="-1">−</button><input aria-label="Quantity" value="' + x.qty + '" inputmode="numeric" data-qi="' + i + '"><button type="button" aria-label="Increase quantity" data-q="' + i + '" data-d="1">+</button></div></div><div style="text-align:right"><div style="font-weight:800">' + (t === null ? "—" : rupee(t)) + '</div><button type="button" class="rm" data-rm="' + i + '">Remove</button></div></div>';
    }).join("");
  }
  function hasEggs(c) { return c.some(function (x) { return P[x.id] && !P[x.id].veg; }); }
  function cartNotes(c) {
    if (!c.length) return "";
    if (vegOnly() && hasEggs(c)) return '<p class="pack-note warn">You have Veg-only on, but your basket has eggs. Remove them, or turn Veg-only off.</p>';
    if (hasEggs(c) && c.some(function (x) { return P[x.id] && P[x.id].veg; })) return '<p class="pack-note"><span class="diet diet-egg" aria-hidden="true"></span> Eggs are packed and delivered separately and never touch your vegetables.</p>';
    return "";
  }
  function totalHTML(c) {
    var t = totals(c);
    return cartNotes(c) + '<div class="total-row"><span>Estimated total</span><span>' + (t.unknown ? (t.sum ? rupee(t.sum) + " + items priced on WhatsApp" : "Confirmed on WhatsApp") : rupee(t.sum)) + "</span></div>";
  }
  var drawer = document.createElement("aside"); drawer.className = "drawer"; drawer.setAttribute("aria-label", "Basket"); drawer.setAttribute("role", "dialog");
  drawer.innerHTML = '<header><h2>Your basket</h2><button class="icon-btn" type="button" aria-label="Close basket" data-close>' + ICON.x + '</button></header><div class="items"></div><footer></footer>';
  document.body.appendChild(drawer);
  function renderCart() {
    var c = getCart(), t = totals(c);
    $$(".count").forEach(function (el) { el.textContent = t.count; el.setAttribute("data-n", t.count); });
    $(".items", drawer).innerHTML = itemsHTML(c);
    $("footer", drawer).innerHTML = c.length ? totalHTML(c) + '<p class="hint" style="margin:0">Delivered weekly. Price, delivery day and payment are confirmed on WhatsApp.</p><a class="btn btn-wa btn-block" href="' + BASE + 'cart.html#checkout">' + ICON.wa + ' Checkout on WhatsApp</a><a class="btn btn-ghost btn-block" href="' + BASE + 'cart.html">View basket</a>' : "";
    var page = $("#cart-page"); if (page) { $("#cart-items").innerHTML = itemsHTML(c); $("#cart-total").innerHTML = c.length ? totalHTML(c) : ""; $("#checkout").hidden = !c.length; }
  }
  document.addEventListener("click", function (e) {
    var q = e.target.closest("[data-q]"), rm = e.target.closest("[data-rm]");
    if (q) { var c = getCart(), i = +q.getAttribute("data-q"); c[i].qty = Math.max(1, Math.min(99, c[i].qty + +q.getAttribute("data-d"))); setCart(c); }
    if (rm) { var c2 = getCart(); c2.splice(+rm.getAttribute("data-rm"), 1); setCart(c2); }
    var ob = e.target.closest("[data-open-basket]"); if (ob) { e.preventDefault(); lastFocus = ob; drawer.classList.add("open"); overlay.classList.add("show"); document.body.classList.add("lock"); var f = drawer.querySelector("[data-close]"); f && f.focus(); }
  });
  document.addEventListener("change", function (e) {
    var qi = e.target.closest("[data-qi]"); if (qi) { var c = getCart(), i = +qi.getAttribute("data-qi"); c[i].qty = Math.max(1, Math.min(99, parseInt(qi.value, 10) || 1)); setCart(c); }
  });

  function orderText(items, extra) {
    var lines = ["Hi KisanBox! I'd like to order:", ""];
    items.forEach(function (x, i) { var p = P[x.id] || { name: x.id }, t = lineTotal(x); lines.push((i + 1) + ". " + fullName(p) + " — " + x.opt + " × " + x.qty + " (" + freqLabel(x.freq) + ")" + (t !== null ? " = " + rupee(t) : "")); });
    var tt = totals(items); if (!tt.unknown && tt.sum) lines.push("", "Estimated total: " + rupee(tt.sum));
    if (vegOnly()) lines.push("", "Veg-only customer: please don't add eggs, and send me the veg-only catalogue.");
    else if (hasEggs(items) && items.length > 1) lines.push("", "Please pack the eggs separately from the vegetables.");
    if (extra) lines.push("", extra);
    return lines.join("\n");
  }

  /* ---------- product forms (product page + quick view) ---------- */
  function readForm(f) {
    var id = f.getAttribute("data-product-form"), opt = (f.querySelector("input[name=opt]:checked") || {}).value, freq = (f.querySelector("input[name=freq]:checked") || {}).value || "once";
    var qty = Math.max(1, Math.min(99, parseInt((f.querySelector("input[name=qty]") || {}).value, 10) || 1)); return { id: id, opt: opt, freq: freq, qty: qty };
  }
  function bindForm(f) {
    f.addEventListener("submit", function (e) { e.preventDefault(); var d = readForm(f); add(d.id, d.opt, d.freq, d.qty); if (modal.contains(f)) closeAll(); });
    f.addEventListener("click", function (e) {
      var s = e.target.closest("[data-step]"); if (s) { var inp = f.querySelector("input[name=qty]"); inp.value = Math.max(1, Math.min(99, (parseInt(inp.value, 10) || 1) + +s.getAttribute("data-step"))); }
      if (e.target.closest("[data-buy-now]")) { var d = readForm(f); openWA(orderText([d], "Delivery pincode: ")); }
    });
    var upd = function () { var d = readForm(f), el = f.querySelector("[data-live-price]"); if (el) { var v = priceOf(d.id, d.opt); el.textContent = v === null ? "" : "Total: " + rupee(v * d.qty); } };
    f.addEventListener("change", upd); f.addEventListener("input", upd); upd();
  }
  $$("[data-product-form]").forEach(bindForm);
  function productFormHTML(id) {
    var p = P[id]; if (!p) return "";
    return '<form data-product-form="' + id + '"><fieldset><legend>Choose pack</legend><div class="opts">' + p.options.map(function (o, i) { return '<label class="opt"><input type="radio" name="opt" value="' + esc(o) + '"' + (i === 0 ? " checked" : "") + "><span>" + esc(o) + "</span></label>"; }).join("") + '</div></fieldset><fieldset class="freq"><legend>How often?</legend><div class="opts"><label class="opt"><input type="radio" name="freq" value="once" checked><span>One-time<small>Next weekly run</small></span></label><label class="opt"><input type="radio" name="freq" value="weekly"><span>Every week<small>Subscribe · pause anytime</small></span></label></div></fieldset><div style="display:flex;align-items:center;gap:16px;margin-bottom:16px"><div class="qty"><button type="button" data-step="-1" aria-label="Decrease quantity">−</button><input name="qty" value="1" inputmode="numeric" aria-label="Quantity"><button type="button" data-step="1" aria-label="Increase quantity">+</button></div><strong data-live-price style="color:var(--soil-700)"></strong></div><div class="buy-row"><button class="btn btn-primary" type="submit">Add to basket</button><button class="btn btn-wa" type="button" data-buy-now>' + ICON.wa + " Order on WhatsApp</button></div></form>";
  }
  document.addEventListener("click", function (e) {
    var qv = e.target.closest("[data-quickview]"); if (!qv) return; e.preventDefault();
    var id = qv.getAttribute("data-quickview"), p = P[id]; if (!p) return;
    openModal('<div class="qv"><div class="qv-img"><img src="' + BASE + p.img + '" alt="' + esc(p.name) + '"></div><div class="qv-body">' + dietMark(id) + '<span class="tag">' + esc(p.catName) + '</span><h2 style="margin-top:10px">' + nameHTML(p) + '</h2><p class="lead" style="font-size:1rem">' + esc(p.short) + "</p>" + productFormHTML(id) + '<p style="margin:16px 0 0"><a href="' + BASE + p.url + '">Full details →</a></p></div></div>');
    bindForm(modal.querySelector("form"));
  });

  /* ---------- pincode ---------- */
  function cityFor(pin) {
    var a = (CFG.areas || []).filter(function (ar) { return ar.prefixes.some(function (pr) { return pin.indexOf(pr) === 0; }); }); return a[0] || null;
  }
  $$("[data-pincode]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault(); var inp = f.querySelector("input"), out = f.parentElement.querySelector(".pin-result"), pin = (inp.value || "").replace(/\D/g, "");
      if (!/^\d{6}$/.test(pin)) { out.className = "pin-result no"; out.textContent = "Please enter a valid 6-digit pincode."; inp.focus(); return; }
      var a = cityFor(pin); save("kb_pin", pin);
      if (a) { out.className = "pin-result ok"; out.textContent = "Good news — " + pin + " looks like " + a.city + ". We deliver there weekly" + (a.day ? " (" + a.day + ")" : "") + ". We'll confirm your exact address on WhatsApp."; }
      else { out.className = "pin-result no"; out.textContent = "Sorry, " + pin + " is outside our current areas (Satara, Pune, Navi Mumbai, Mumbai). Message us on WhatsApp — we're growing."; }
    });
  });

  /* ---------- checkout ---------- */
  var co = $("#checkout-form");
  if (co) {
    var savedPin = load("kb_pin", ""); if (savedPin && co.pincode && !co.pincode.value) co.pincode.value = savedPin;
    co.addEventListener("submit", function (e) {
      e.preventDefault(); var c = getCart(); if (!c.length) { toast("Your basket is empty"); return; }
      var bad = $$("[required]", co).filter(function (i) { return !i.value.trim(); });
      var pin = co.pincode.value.replace(/\D/g, "");
      $$("[aria-invalid]", co).forEach(function (i) { i.removeAttribute("aria-invalid"); });
      if (!/^\d{6}$/.test(pin)) bad.push(co.pincode);
      if (bad.length) { bad.forEach(function (i) { i.setAttribute("aria-invalid", "true"); }); bad[0].focus(); $("#co-error").textContent = "Please fill in the highlighted fields (pincode must be 6 digits)."; return; }
      $("#co-error").textContent = "";
      var a = cityFor(pin);
      var extra = ["Name: " + co.name.value.trim(), "Phone: " + co.phone.value.trim(), "Address: " + co.address.value.trim(), "Pincode: " + pin + (a ? " (" + a.city + ")" : " (please confirm if you deliver here)"), co.notes.value.trim() ? "Notes: " + co.notes.value.trim() : ""].filter(Boolean).join("\n");
      openWA(orderText(c, extra));
    });
  }

  /* ---------- contact + updates forms ---------- */
  var cf = $("#contact-form");
  if (cf) cf.addEventListener("submit", function (e) {
    e.preventDefault(); if (!cf.name.value.trim() || !cf.message.value.trim()) { $("#cf-error").textContent = "Please add your name and a message."; return; }
    $("#cf-error").textContent = "";
    var text = "Hi KisanBox! " + cf.message.value.trim() + "\n\n— " + cf.name.value.trim() + (cf.city.value ? ", " + cf.city.value : "") + (cf.phone.value.trim() ? " (" + cf.phone.value.trim() + ")" : "");
    if (e.submitter && e.submitter.hasAttribute("data-email")) { window.location.href = "mailto:" + (CFG.email || "") + "?subject=" + encodeURIComponent("Website enquiry from " + cf.name.value.trim()) + "&body=" + encodeURIComponent(text); }
    else openWA(text);
  });
  $$("[data-updates]").forEach(function (f) {
    f.addEventListener("submit", function (e) { e.preventDefault(); var n = (f.querySelector("input").value || "").trim(); openWA("Hi KisanBox! Please add me to your weekly WhatsApp updates." + (n ? " My name is " + n + "." : "")); });
  });

  /* ---------- shop filters + veg-only ---------- */
  var fl = $(".filters"), curCat = "all";
  function applyView() {
    if (fl) $$("button", fl).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === curCat)); var eggBtn = b.getAttribute("data-filter") === "eggs"; if (eggBtn) b.hidden = vegOnly(); });
    $$("[data-cat]").forEach(function (c) { var cat = c.getAttribute("data-cat"); c.hidden = (vegOnly() && cat === "eggs") || !(curCat === "all" || cat === curCat); });
    // hide a section ("You may also like", shop groups) when every card in it is hidden
    $$(".pcard[data-cat]").forEach(function (c) { var g = c.closest("[data-group]") || c.closest("section"); if (g) g.hidden =!$$(".pcard[data-cat]", g).some(function (x) { return !x.hidden; }); });
  }
  if (fl) {
    fl.addEventListener("click", function (e) { var b = e.target.closest("[data-filter]"); if (b) { curCat = b.getAttribute("data-filter"); applyView(); history.replaceState(null, "", "?cat=" + curCat); } });
    var m = /[?&]cat=([a-z]+)/.exec(location.search); curCat = m ? m[1] : "all";
  }
  // Veg-only: hides eggs everywhere and tells us on WhatsApp. Link a veg society to shop.html?veg=1 to turn it on.
  function vegOnly() { return load("kb_veg_only", false) === true; }
  if (/[?&]veg=1\b/.test(location.search)) save("kb_veg_only", true);
  if (/[?&]veg=0\b/.test(location.search)) save("kb_veg_only", false);
  $$("[data-veg-only]").forEach(function (cb) { cb.checked = vegOnly(); });
  document.addEventListener("change", function (e) {
    var cb = e.target.closest("[data-veg-only]"); if (!cb) return;
    save("kb_veg_only", cb.checked); $$("[data-veg-only]").forEach(function (x) { x.checked = cb.checked; });
    if (cb.checked && curCat === "eggs") curCat = "all";
    applyView(); renderCart(); toast(cb.checked ? "Veg-only on: eggs are hidden" : "Veg-only off: eggs are shown");
  });
  applyView();

  /* ---------- veg / egg marks ---------- */
  function dietMark(id) { var p = P[id]; if (!p) return ""; return p.veg ? '<span class="diet diet-veg" role="img" aria-label="Vegetarian" title="Vegetarian"></span>' : '<span class="diet diet-egg" role="img" aria-label="Contains egg" title="Contains egg"></span>'; }
  function markCards(root) {
    $$(".pcard [data-quickview], [data-product-form]", root).forEach(function (el) {
      var id = el.getAttribute("data-quickview") || el.getAttribute("data-product-form");
      var box = el.closest(".pcard") || el.parentElement, tag = box && $(".tag", box), prev = tag && tag.previousElementSibling;
      if (tag && !(prev && prev.classList.contains("diet"))) tag.insertAdjacentHTML("beforebegin", dietMark(id));
    });
  }
  markCards(document);

  /* ---------- search ---------- */
  var IDX = window.KB_SEARCH || [];
  function find(q) {
    q = q.trim().toLowerCase(); if (!q) return [];
    var words = q.split(/\s+/);
    return IDX.map(function (it) { var h = (it.t + " " + it.k + " " + it.d).toLowerCase(), s = 0; words.forEach(function (w) { if (h.indexOf(w) > -1) s += it.t.toLowerCase().indexOf(w) > -1 ? 3 : 1; }); return { it: it, s: s }; })
      .filter(function (r) { return r.s >= words.length; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 12).map(function (r) { return r.it; });
  }
  function resultsHTML(q) {
    var r = find(q); if (!q.trim()) return "";
    return r.length ? r.map(function (it) { return '<li><a href="' + BASE + it.u + '"><strong>' + esc(it.t) + "</strong><small>" + esc(it.d) + "</small></a></li>"; }).join("") : '<li class="empty" style="padding:16px 0">No results for “' + esc(q) + '”. Try “eggs”, “jowar” or “delivery”.</li>';
  }
  var POPULAR = ["Desi eggs", "Fruits", "Jowar", "Weekly subscription", "Delivery areas"];
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-open-search]"); if (!b) return; e.preventDefault();
    openModal('<form role="search" action="' + BASE + 'search.html" style="padding-right:48px"><label for="sq" class="sr-only">Search KisanBox</label><input id="sq" name="q" type="search" placeholder="Search eggs, fruits, grains, recipes…" autocomplete="off"></form><div class="popular">' + POPULAR.map(function (p) { return '<button type="button" data-pop>' + p + "</button>"; }).join("") + '</div><ul class="search-results" aria-live="polite"></ul>', "search-modal");
    var inp = $("#sq"), ul = $(".search-results", modal);
    inp.addEventListener("input", function () { ul.innerHTML = resultsHTML(inp.value); });
    modal.addEventListener("click", function (ev) { var p = ev.target.closest("[data-pop]"); if (p) { inp.value = p.textContent; ul.innerHTML = resultsHTML(inp.value); inp.focus(); } });
  });
  var sp = $("#search-page");
  if (sp) {
    var q = new URLSearchParams(location.search).get("q") || "", inp2 = $("#sq2"), out2 = $("#search-out");
    inp2.value = q; out2.innerHTML = resultsHTML(q) || '<li class="empty">Type to search products, recipes and pages.</li>';
    inp2.addEventListener("input", function () { out2.innerHTML = resultsHTML(inp2.value); });
  }

  /* ---------- content protection (deterrent only: stops casual saving, not determined copying) ---------- */
  var editable = function (el) { return el && el.closest && el.closest("input,textarea,select,[contenteditable]"); };
  document.addEventListener("contextmenu", function (e) { if (!editable(e.target)) e.preventDefault(); });
  document.addEventListener("dragstart", function (e) { if (e.target.closest && e.target.closest("img,video,svg,picture")) e.preventDefault(); });
  document.addEventListener("keydown", function (e) { var k = (e.key || "").toLowerCase(); if ((e.ctrlKey || e.metaKey) && (k === "s" || k === "u")) e.preventDefault(); });

  /* ---------- videos ---------- */
  var vg = $("#video-grid");
  if (vg) {
    var vids = CFG.videos || [];
    if (vids.length) { vg.innerHTML = vids.map(function (v) { var player = v.src ? '<video controls controlslist="nodownload noremoteplayback noplaybackrate" disablepictureinpicture disableremoteplayback oncontextmenu="return false" playsinline preload="metadata" src="' + esc(BASE + v.src) + '" title="' + esc(v.title || "KisanBox farm video") + '"></video>' : '<iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '" title="' + esc(v.title || "KisanBox farm video") + '" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe>'; return '<figure style="margin:0"><div class="vid">' + player + '</div><figcaption style="margin-top:10px;font-weight:600">' + esc(v.title || "") + "</figcaption></figure>"; }).join(""); $("#video-empty").hidden = true; }
  }

  /* ---------- delivery days + social ---------- */
  $$("[data-city-day]").forEach(function (el) { var a = (CFG.areas || []).filter(function (x) { return x.city === el.getAttribute("data-city-day"); })[0]; el.textContent = a && a.day ? a.day : "Weekly — day confirmed on WhatsApp"; });
  var SOC_ICONS = {
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12a31 31 0 00.5 4.8 3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.7 15V9l5.8 3-5.8 3z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4a20 20 0 00-2.2-.1c-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z"/></svg>'
  };
  var soc = $("#social"); if (soc) { var s = CFG.social || {}, out = Object.keys(s).filter(function (k) { return s[k]; }).map(function (k) { var label = { youtube: "YouTube", instagram: "Instagram", facebook: "Facebook" }[k] || k; return '<li><a class="soc soc-' + k + '" href="' + esc(s[k]) + '" rel="noopener" target="_blank" aria-label="KisanBox on ' + label + '" title="' + label + '">' + (SOC_ICONS[k] || label) + "</a></li>"; }).join(""); if (out) { soc.innerHTML = out; soc.parentElement.hidden = false; } }

  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  paintPrices(); renderCart();
})();

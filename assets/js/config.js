/* ============================================================
   KisanBox site settings — EDIT THIS FILE, no rebuild needed.
   ============================================================ */
window.KB_CONFIG = {
  // WhatsApp ordering number: country code + number, digits only.
  // Example: "919876543210". Leave "" until you add your real number.
  whatsapp: "918928183769",

  email: "info@kisanbox.com",

  // Prices in ₹ per option. Leave null to show "Price on WhatsApp".
  // Example: "desi-eggs": { "6 eggs": 90, "12 eggs": 170, "30 eggs (tray)": 400 }
  prices: {
    "bhindi":             { "Regular pack": null, "Family pack": null },
    "tondli":             { "Regular pack": null, "Family pack": null },
    "french-beans":       { "Regular pack": null, "Family pack": null },
    "gavar":              { "Regular pack": null, "Family pack": null },
    "cauliflower":        { "Regular pack": null, "Family pack": null },
    "pav-bhaji-mix":      { "Regular pack": null, "Family pack": null },
    "sambar-mix":         { "Regular pack": null, "Family pack": null },
    "onion-tomato":       { "Regular pack": null, "Family pack": null },
    "palak-methi":        { "Palak": null, "Methi": null },
    "sabzi-mix":          { "Regular pack": null, "Family pack": null },
    "stir-fry-mix":       { "Regular pack": null, "Family pack": null },
    "desi-eggs":            { "6 eggs": null, "12 eggs": null, "30 eggs (tray)": null },
    "farm-milk":            { "1 litre": null, "2 litres": null },
    "milk-products":        { "Curd": null, "Paneer": null, "Ghee": null },
    "seasonal-vegetables":  { "Small box": null, "Family box": null },
    "jowar":                { "1 kg": null, "5 kg": null },
    "wheat":                { "1 kg": null, "5 kg": null },
    "bajra":                { "1 kg": null, "5 kg": null },
    "rice":                 { "1 kg": null, "5 kg": null },
    "rajma":                { "1 kg": null, "5 kg": null },
    "mango":                { "1 dozen": null, "2 dozen": null },
    "guava":                { "1 kg": null, "2 kg": null },
    "dragon-fruit":         { "2 pieces": null, "4 pieces": null }
  },

  // Delivery areas. Pincode prefixes decide the pincode checker result.
  // "day" is shown on the Delivery Areas page — set it to e.g. "Every Saturday".
  areas: [
    { city: "Satara",      prefixes: ["415"],                  day: "" },
    { city: "Pune",        prefixes: ["411", "412"],           day: "" },
    { city: "Navi Mumbai", prefixes: ["4006", "4007", "4102"], day: "" },
    { city: "Mumbai",      prefixes: ["4000", "4001"],         day: "" }
  ],

  // Farm videos: YouTube IDs ({ id: "dQw4w9WgXcQ", title: "..." }) or video files in the site ({ src: "Farm videos/clip.mp4", title: "..." })
  videos: [
    { src: "Farm videos/Kisanbox.mp4", title: "KisanBox — from the village to your door" },
    { src: "Farm videos/Real Eggs.mp4", title: "Real desi eggs, collected from village households" },
    { src: "Farm videos/Real Milk.mp4", title: "Fresh milk from our village farms" }
  ],

  // Social links — leave "" to hide.
  social: { youtube: "https://www.youtube.com/@kisanboxx", instagram: "https://www.instagram.com/kisan_box", facebook: "" },

  // Visitor analytics. Paste your Google Analytics 4 Measurement ID (looks like "G-ABC123XYZ").
  // Leave "" to turn tracking off. After changing it, bump the ?v= number on the script tags.
  analytics: { ga4: "G-9KZYX06SMC" }
};

/* ---------- Google Analytics loader (uses analytics.ga4 above) ---------- */
(function () {
  var id = ((window.KB_CONFIG || {}).analytics || {}).ga4;
  if (!id || !/^G-[A-Z0-9]+$/.test(id) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || location.protocol === "file:") return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id);
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(s);
  // Count WhatsApp order/contact clicks as an event, so you can see how many visitors try to order.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"], a[href*="whatsapp.com"]');
    if (a) window.gtag("event", "whatsapp_click", { link_url: a.href, page_path: location.pathname });
  }, true);
})();

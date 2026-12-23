/* ============================================================
   COMING SOON SWITCH
   true  = every page sends visitors to coming-soon.html
   false = the full website is live
   Your private preview: open any page with ?preview=on
   (e.g. https://kisanbox.com/?preview=on). That browser then sees
   the full site until you visit ?preview=off.
   ============================================================ */
var KB_COMING_SOON = false;

(function () {
  try {
    var q = location.search;
    if (/[?&]preview=on\b/.test(q)) localStorage.setItem("kb_preview", "1");
    if (/[?&]preview=off\b/.test(q)) localStorage.removeItem("kb_preview");
    if (!KB_COMING_SOON || localStorage.getItem("kb_preview") === "1") return;
  } catch (e) { if (!KB_COMING_SOON) return; }
  var me = document.currentScript && document.currentScript.src;
  var target = me ? me.replace(/site-gate\.js(\?.*)?$/, "coming-soon.html") : "/coming-soon.html";
  document.documentElement.style.visibility = "hidden";
  location.replace(target);
})();

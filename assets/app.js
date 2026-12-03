/* सनातन वंदन — no backend.
   Booking form: composes a WhatsApp message, stores nothing.
   Yatra form: sends name + number to a Google Form (Sheet) owned by the channel.
   Visits and clicks: counted by Google Analytics when CONFIG.ga is set. */

/* ==========================================================
   ⬇⬇⬇  EDIT ONLY THIS BLOCK  ⬇⬇⬇
   Put the real WhatsApp number here, with country code, digits only.
   Example for India: "919876543210"
   ========================================================== */
var CONFIG = {
  phone: "918800334580",              // WhatsApp + call number
  channel: "https://www.youtube.com/@sanatan_vandan",
  ga: "G-6KW6P8WYGP",                           // Google Analytics ID, e.g. "G-ABC123XYZ"; empty = no tracking
  // Yatra interest Google Form: the form's /formResponse URL + entry ids of its 5 questions.
  // Empty = the yatra form opens WhatsApp instead.
  yatraForm: "https://docs.google.com/forms/d/e/1FAIpQLScBJ46_yXScxGSA-vrlu6sSC40EI7ttMcLGQNevvhYVw8K_3A/formResponse",
  yatraFields: { yatra: "entry.543989363", naam: "entry.828306561", phone: "entry.525446398", shahar: "entry.1590346075", log: "entry.848725144" }
};
/* ==========================================================
   ⬆⬆⬆  EDIT ONLY THIS BLOCK  ⬆⬆⬆
   ========================================================== */

var VIDEOS = [
  { id: "MEJNO-d9JGo", t: "हरतालिका तीज की पूरी कथा" },
  { id: "MbTcmbIgC_w", t: "श्रीकृष्ण जन्म की सम्पूर्ण कथा" },
  { id: "BGWc0VByZF8", t: "अजा एकादशी व्रत कथा" },
  { id: "bvPQu5lo_7o", t: "द्वारका की अंतिम कथा" }
];

/* ---------- Google Analytics (only when CONFIG.ga is set) ---------- */
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
function track(name, params) { if (CONFIG.ga) gtag("event", name, params || {}); }
if (CONFIG.ga) {
  var gs = document.createElement("script");
  gs.async = true;
  gs.src = "https://www.googletagmanager.com/gtag/js?id=" + CONFIG.ga;
  document.head.appendChild(gs);
  gtag("js", new Date());
  gtag("config", CONFIG.ga);
}
// every WhatsApp or call click counts as a lead
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest("a[href^='https://wa.me'], a[href^='tel:']");
  if (!a) return;
  track("generate_lead", { method: a.href.indexOf("tel:") === 0 ? "call" : "whatsapp", link_id: a.id || a.getAttribute("data-seva") || "" });
});

function waLink(text) {
  return "https://wa.me/" + CONFIG.phone + "?text=" + encodeURIComponent(text);
}
function telLink() {
  return "tel:+" + CONFIG.phone;
}

/* ---------- wire up every WhatsApp / call entry point ---------- */
(function wireLinks() {
  var greeting = "नमस्ते 🙏 मुझे सनातन वंदन की सेवा के बारे में जानकारी चाहिए।";

  ["heroWa", "stickyWa", "directWa", "footWa"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.href = waLink(greeting);
  });

  ["stickyCall", "directCall", "footCall", "topCall"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.href = telLink();
  });

  // per-service buttons
  document.querySelectorAll(".wa-link").forEach(function (a) {
    var seva = a.getAttribute("data-seva") || "";
    a.href = waLink("नमस्ते 🙏 मुझे " + seva + " बुक करनी है। कृपया विवरण भेजिए।");
  });
})();

/* ---------- tabs ---------- */
(function tabs() {
  var buttons = document.querySelectorAll(".tab");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        var panel = document.getElementById(b.getAttribute("aria-controls"));
        var on = b === btn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
        if (panel) panel.hidden = !on;
      });
    });
  });
})();

/* ---------- video thumbnails (click to load the iframe) ---------- */
(function videos() {
  var host = document.getElementById("vids");
  if (!host) return;

  VIDEOS.forEach(function (v) {
    var btn = document.createElement("button");
    btn.className = "vid";
    btn.type = "button";
    btn.setAttribute("aria-label", v.t + " — वीडियो चलाएँ");
    btn.innerHTML =
      '<img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg">' +
      '<span class="vid-play"><span>▶</span></span>' +
      '<span class="vid-cap">' + v.t + "</span>";

    btn.addEventListener("click", function () {
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + v.id + "?autoplay=1&rel=0";
      frame.title = v.t;
      frame.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
      frame.allowFullscreen = true;
      var box = document.createElement("div");
      box.className = "vid";
      box.appendChild(frame);
      btn.replaceWith(box);
    });

    host.appendChild(btn);
  });
})();

/* ---------- booking form -> WhatsApp ---------- */
(function form() {
  var f = document.getElementById("leadForm");
  if (!f) return;

  f.addEventListener("submit", function (e) {
    e.preventDefault();

    var naam = document.getElementById("fNaam").value.trim();
    var err = document.getElementById("formErr");

    if (!naam) {
      err.hidden = false;
      document.getElementById("fNaam").focus();
      return;
    }
    err.hidden = true;

    var seva = document.getElementById("fSeva").value;
    var shahar = document.getElementById("fShahar").value.trim();
    var avsar = document.getElementById("fAvsar").value.trim();
    var tithi = document.getElementById("fTithi").value;
    var phone = document.getElementById("fPhone").value.trim();

    var lines = ["नमस्ते 🙏", "", "सेवा: " + seva, "नाम: " + naam];
    if (shahar) lines.push("शहर: " + shahar);
    if (avsar) lines.push("अवसर: " + avsar);
    if (tithi) lines.push("तिथि: " + tithi.split("-").reverse().join("/"));
    if (phone) lines.push("WhatsApp: " + phone);
    lines.push("", "कृपया आगे की जानकारी भेजिए।");

    track("generate_lead", { method: "booking_form", seva: seva });
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  });
})();

/* ---------- yatra interest form -> Google Form (or WhatsApp) ---------- */
(function yatra() {
  var f = document.getElementById("yatraForm");
  if (!f) return;

  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var naam = document.getElementById("yNaam").value.trim();
    var phone = document.getElementById("yPhone").value.trim();
    var picked = [].map.call(f.querySelectorAll("input[name=yatra]:checked"), function (c) { return c.value; });
    var err = document.getElementById("yErr");
    if (!naam || phone.replace(/\D/g, "").length < 10 || !picked.length) { err.hidden = false; return; }
    err.hidden = true;

    var val = function (n) { var r = f.querySelector("input[name=" + n + "]:checked"); return r ? r.value : ""; };
    var shahar = val("kahan"), log = val("log");
    track("generate_lead", { method: "yatra_form", yatra: picked.join(", ") });

    if (!CONFIG.yatraForm) {
      window.open(waLink("नमस्ते 🙏 मुझे तीर्थ यात्रा में रुचि है।\n\nयात्रा: " + picked.join(", ") +
        "\nनाम: " + naam + "\nWhatsApp: " + phone + (shahar ? "\nशहर: " + shahar : "") + (log ? "\nलोग: " + log : "")), "_blank", "noopener");
      return;
    }
    var F = CONFIG.yatraFields, body = new URLSearchParams();
    body.append(F.yatra, picked.join(", ")); body.append(F.naam, naam); body.append(F.phone, phone);
    body.append(F.shahar, shahar); body.append(F.log, log);
    // Google Forms sends no CORS headers; the post still lands, we just cannot read the reply.
    fetch(CONFIG.yatraForm, { method: "POST", mode: "no-cors", body: body })
      .catch(function () {})
      .then(function () { f.hidden = true; document.getElementById("yThanks").hidden = false; });
  });
})();

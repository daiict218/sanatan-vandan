/* सनातन वंदन — no backend, no tracking, no stored data.
   The form only composes a WhatsApp message for the visitor. */

/* ==========================================================
   ⬇⬇⬇  EDIT ONLY THIS BLOCK  ⬇⬇⬇
   Put the real WhatsApp number here, with country code, digits only.
   Example for India: "919876543210"
   ========================================================== */
var CONFIG = {
  phone: "918800334580",              // WhatsApp + call number
  channel: "https://www.youtube.com/@sanatan_vandan"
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

    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  });
})();

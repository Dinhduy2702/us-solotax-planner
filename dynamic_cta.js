/**
 * Dynamic Result-Driven CTA Engine (V70 CRO Standard — SP05 SoloTax US)
 * Inline $0 Free Lite CTA + 3 LIVE Firefox AMO Add-ons links + UTM + GoatCounter event:true.
 */
(function () {
  "use strict";
  const UTM = "?utm_source=web&utm_medium=solotax&utm_campaign=v70-result-cta";
  const AMO_LINKS = [
    { slug: "billsnap-1099-timer", label: "BillSnap 1099 Timer", url: "https://addons.mozilla.org/en-US/firefox/addon/billsnap-1099-timer/?utm_source=web&utm_medium=solotax&utm_campaign=v70-amo" },
    { slug: "sheetsnap-csv-yt", label: "SheetSnap CSV", url: "https://addons.mozilla.org/en-US/firefox/addon/sheetsnap-csv-yt/?utm_source=web&utm_medium=solotax&utm_campaign=v70-amo" },
    { slug: "tubepulse-yt-rpm", label: "TubePulse RPM", url: "https://addons.mozilla.org/en-US/firefox/addon/tubepulse-yt-rpm/?utm_source=web&utm_medium=solotax&utm_campaign=v70-amo" }
  ];
  const RULES = [
    {
      slot: "scorp",
      id: "scNetSavings",
      tpl: "Lock in your {val}/yr S-Corp savings & 1040-ES vault",
      sub: "$0 Free Lite (no card needed) · Optional $24 Full 1099 Tax OS · Zero subscriptions — Schedule C, P&L & S-Corp monitor.",
      btn: "Download Free 2026 Sheet ($0) &rarr;",
      url: "https://897833387907.gumroad.com/l/us-freelancer-1099-tax-pnl-os-2026" + UTM
    },
    {
      slot: "solo401k",
      id: "s4MaxSolo",
      tpl: "Track your {val} Solo 401(k) & 1099 write-offs",
      sub: "$0 Free Lite (no card needed) · Optional $24 Full 1099 Tax OS · Zero subscriptions — quarterly tax vault in Google Sheets.",
      btn: "Download Free 2026 Sheet ($0) &rarr;",
      url: "https://897833387907.gumroad.com/l/us-freelancer-1099-tax-pnl-os-2026" + UTM
    },
    {
      slot: "rate",
      id: "rtHourlyOut",
      tpl: "Bill {val} & auto-track your 1099 tax set-aside",
      sub: "$0 Free Lite (no card needed) Google Sheet OS or install BillSnap free on Firefox Add-ons.",
      btn: "Download Free 2026 Sheet ($0) &rarr;",
      url: "https://897833387907.gumroad.com/l/us-freelancer-1099-tax-pnl-os-2026" + UTM
    }
  ];

  function amoStripHtml() {
    return (
      '<div class="amo-mini-row">' +
        '<span class="amo-mini-label">Free Firefox Add-ons:</span>' +
        AMO_LINKS.map(function (a) {
          return '<a class="amo-mini-link" href="' + a.url + '" data-amo-track="' + a.slug + '" target="_blank" rel="noopener noreferrer">' + a.label + ' &nearr;</a>';
        }).join("") +
      '</div>'
    );
  }

  function syncRule(rule) {
    const src = document.getElementById(rule.id);
    const box = document.querySelector('[data-result-cta="' + rule.slot + '"]');
    if (!src || !box) return;
    const raw = (src.textContent || "").trim();
    if (!raw) return;
    const headline = rule.tpl.replace("{val}", raw);
    if (box.dataset.lastDynamicHeadline === headline && box.querySelector('[data-v70-cta]')) return;
    box.dataset.lastDynamicHeadline = headline;
    box.innerHTML =
      '<div class="result-cta-main">' +
        '<div class="result-cta-copy">' +
          '<strong>' + headline + '</strong>' +
          '<span style="display:block;font-size:0.8rem;color:var(--text-secondary);margin-top:0.15rem;">' + rule.sub + '</span>' +
        '</div>' +
        '<div class="result-cta-action" style="flex-shrink:0;">' +
          '<a class="btn btn-primary btn-sm" href="' + rule.url + '" data-v70-cta="' + rule.slot + '" target="_blank" rel="noopener noreferrer">' + rule.btn + '</a>' +
        '</div>' +
      '</div>' +
      amoStripHtml();
  }

  function syncAll() {
    RULES.forEach(syncRule);
  }

  function bindTracking() {
    if (window.__sp05V70TrackBound) return;
    window.__sp05V70TrackBound = true;
    document.addEventListener("click", function (ev) {
      const cta = ev.target && ev.target.closest ? ev.target.closest("a[data-v70-cta]") : null;
      if (cta && window.goatcounter && typeof window.goatcounter.count === "function") {
        const slot = cta.getAttribute("data-v70-cta") || "scorp";
        window.goatcounter.count({
          path: "click/solotax/v70-free-lite-" + slot,
          title: "SP05 V70 Free Lite CTA (" + slot + ")",
          event: true
        });
      }
      const amo = ev.target && ev.target.closest ? ev.target.closest("a[data-amo-track]") : null;
      if (amo && window.goatcounter && typeof window.goatcounter.count === "function") {
        const slug = amo.getAttribute("data-amo-track") || "amo";
        window.goatcounter.count({
          path: "click/solotax/amo-" + slug,
          title: "SP05 Firefox AMO click (" + slug + ")",
          event: true
        });
      }
    }, true);
  }

  function boot() {
    bindTracking();
    syncAll();
    const obs = new MutationObserver(syncAll);
    RULES.forEach(function (r) {
      const el = document.getElementById(r.id);
      if (el) obs.observe(el, { childList: true, characterData: true, subtree: true });
    });
    document.addEventListener("input", function () { setTimeout(syncAll, 20); });
    document.addEventListener("change", function () { setTimeout(syncAll, 20); });
    document.addEventListener("click", function () { setTimeout(syncAll, 40); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 50); });
  } else {
    setTimeout(boot, 50);
  }
})();

/* Heavy Driver ads + consent. After AdSense approval, fill the 3 settings below. */
(function () {
  var PUB_ID = '';      // e.g. 'ca-pub-1234567890123456'  (leave empty = no ads, no banner)
  var SLOT_TOP = '';    // ad unit id for the top slot, e.g. '1234567890'
  var SLOT_MID = '';    // ad unit id for the middle slot
  if (!PUB_ID) return;
  var KEY = 'hd_consent'; // 'all' or 'basic'
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function loadAds(mode) {
    window.adsbygoogle = window.adsbygoogle || [];
    if (mode === 'basic') window.adsbygoogle.requestNonPersonalizedAds = 1;
    var s = document.createElement('script');
    s.async = true; s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + PUB_ID;
    document.head.appendChild(s);
    [['ad-top', SLOT_TOP], ['ad-mid', SLOT_MID]].forEach(function (p) {
      var el = document.getElementById(p[0]); if (!el || !p[1]) return;
      el.innerHTML = '<ins class="adsbygoogle" style="display:block" data-ad-client="' + PUB_ID +
        '" data-ad-slot="' + p[1] + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
    });
  }
  function banner() {
    var b = document.createElement('div');
    b.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#111;color:#eee;padding:14px 16px;font:14px/1.4 system-ui,sans-serif;box-shadow:0 -2px 12px #0008;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center';
    b.innerHTML = '<span style="max-width:640px">We use cookies to show ads. You can allow personalized ads or choose basic ads only. See our <a href="privacy.html" style="color:#ff9d2e">Privacy Policy</a>.</span>';
    function btn(t, bg, fg, v) {
      var x = document.createElement('button'); x.textContent = t;
      x.style.cssText = 'border:0;border-radius:6px;padding:9px 16px;font-weight:700;cursor:pointer;background:' + bg + ';color:' + fg;
      x.onclick = function () { set(v); b.remove(); loadAds(v); }; b.appendChild(x);
    }
    btn('Basic ads only', '#333', '#fff', 'basic');
    btn('Allow personalized ads', '#ff9d2e', '#111', 'all');
    document.body.appendChild(b);
  }
  function go() { var c = get(); if (c) loadAds(c); else banner(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

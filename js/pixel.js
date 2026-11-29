// Meta Pixel + conversão do Google Ads fora do HTML (o CSP do site não aceita script inline).
(function (f, b, e, v, n, t, s) {
  if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
  if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
  t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
})(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
window.fbq('init', '1923414711968714');
window.fbq('track', 'PageView');
window.gtag_report_conversion = function (url) {
  if (typeof window.gtag !== 'function') { if (url) window.location = url; return false; }
  window.gtag('event', 'conversion', {
    send_to: 'AW-16946945855/K8UOCK7uhLwaEL--95A_',
    event_callback: function () { if (url) window.location = url; }
  });
  return false;
};

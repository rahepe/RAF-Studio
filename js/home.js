// Home em espanhol: cabeçalho, barra fixa no celular, eventos de clique e entrada das seções.
// Fica fora do HTML porque o CSP do site não aceita script inline.
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  function ev(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
    if (typeof window.fbq === 'function' && name === 'cta_click') window.fbq('trackCustom', 'CTAClick', params || {});
  }

  var top = document.getElementById('top');
  var sticky = document.getElementById('sticky');
  window.addEventListener('scroll', function () {
    if (top) top.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  document.querySelectorAll('[data-cta]').forEach(function (a) {
    a.addEventListener('click', function () { ev('cta_click', { cta_position: a.getAttribute('data-cta') }); });
  });

  if ('IntersectionObserver' in window) {
    var hero = document.querySelector('.doors');
    var close = document.querySelector('.close');
    var vis = { hero: true, close: false };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { vis[e.target === hero ? 'hero' : 'close'] = e.isIntersecting; });
      if (sticky) sticky.classList.toggle('off', vis.hero || vis.close);
    });
    if (hero) io.observe(hero);
    if (close) io.observe(close);

  }
})();

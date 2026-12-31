document.addEventListener('click', function(e) {
  document.querySelectorAll('.header-cta-wrap[open]').forEach(function(d) {
    if (!d.contains(e.target)) d.removeAttribute('open');
  });
});

// Menú móvil
(function() {
  var btn = document.getElementById('mobileMenuBtn');
  var menu = document.getElementById('mobileNav');
  if (!btn || !menu) return;
  function setOpen(open) {
    btn.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  }
  btn.addEventListener('click', function() { setOpen(!menu.classList.contains('open')); });
  menu.addEventListener('click', function(e) { if (e.target.closest('a')) setOpen(false); });
})();

// Año del pie de página
document.querySelectorAll('[data-year]').forEach(function(el) {
  el.textContent = new Date().getFullYear();
});

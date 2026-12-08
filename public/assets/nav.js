// Main menu: the phone menu button and the arrow beside each menu name. The names themselves are ordinary links.
(function () {
  var btn = document.querySelector('.mobile-menu-btn'), nav = document.querySelector('.nav-links');
  if (!btn || !nav) return;
  var drops = [].slice.call(nav.querySelectorAll('.dropdown'));
  function set(d, open) {
    d.classList.toggle('dropdown-open', open);
    d.querySelector('.dropdown-toggle').setAttribute('aria-expanded', String(open));
  }
  function closeAll(except) { drops.forEach(function (d) { if (d !== except) set(d, false); }); }
  function menu(open) {
    nav.classList.toggle('active', open);
    btn.setAttribute('aria-expanded', String(open));
    if (!open) closeAll();
  }
  btn.addEventListener('click', function () { menu(!nav.classList.contains('active')); });
  drops.forEach(function (d) {
    d.querySelector('.dropdown-toggle').addEventListener('click', function () {
      closeAll(d);
      set(d, !d.classList.contains('dropdown-open'));
    });
    d.addEventListener('focusout', function (e) { if (e.relatedTarget && !d.contains(e.relatedTarget)) set(d, false); });
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.site-header')) menu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = drops.filter(function (d) { return d.classList.contains('dropdown-open'); })[0];
    if (open) { set(open, false); open.querySelector('.dropdown-toggle').focus(); }
    else if (nav.classList.contains('active')) { menu(false); btn.focus(); }
  });
})();

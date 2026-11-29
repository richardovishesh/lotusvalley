// Shared: mobile menu, current page, year
{
  const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  const page = document.body.dataset.page;
  document.querySelectorAll('.site-nav a[data-p]').forEach(a => {
    if (a.dataset.p === page) a.setAttribute('aria-current', 'page');
  });
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
}

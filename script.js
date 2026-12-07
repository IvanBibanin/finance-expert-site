document.querySelectorAll('.menu-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const nav = document.getElementById(button.getAttribute('aria-controls'));
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isOpen));
    nav?.classList.toggle('is-open', !isOpen);
  });
});

const scriptUrl = document.currentScript?.src;
if (scriptUrl) {
  const blogUrl = new URL('blog/', new URL('./', scriptUrl));
  document.querySelectorAll('.main-nav, .site-footer nav').forEach((nav) => {
    const alreadyLinked = [...nav.querySelectorAll('a')].some((link) => new URL(link.href).pathname === blogUrl.pathname);
    if (!alreadyLinked) {
      const link = document.createElement('a');
      link.href = blogUrl.href;
      link.textContent = 'Блог';
      nav.insertBefore(link, nav.children[1] ?? null);
    }
  });
}

document.querySelectorAll('[data-prototype-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const result = form.querySelector('.form-result');
    if (result) result.textContent = 'Это демонстрация: форма пока не отправляет данные.';
  });
});

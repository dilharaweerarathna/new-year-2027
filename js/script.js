document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    menuToggle.textContent = isOpen ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }));

  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 450), {passive:true});
  backToTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  const wishes = [
    'May 2027 bring you good health, happiness and success in everything you do.',
    'May every new day give you a reason to smile and a chance to grow.',
    'Wishing you the courage to chase your dreams and the patience to make them real.',
    'May your year be filled with kind people, bright moments and beautiful surprises.',
    'Here is to fresh starts, brave choices and memories you will treasure forever.',
    'May 2027 open doors to opportunities you have been waiting for. Happy New Year!'
  ];
  const wishText = document.getElementById('wish-text');
  const feedback = document.getElementById('wish-feedback');
  document.getElementById('new-wish').addEventListener('click', () => {
    let next = wishes[Math.floor(Math.random() * wishes.length)];
    if (wishes.length > 1 && next === wishText.textContent) next = wishes[(wishes.indexOf(next) + 1) % wishes.length];
    wishText.textContent = next; feedback.textContent = '';
  });
  document.getElementById('copy-wish').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(wishText.textContent);
      feedback.textContent = 'Greeting copied to clipboard!';
    } catch (error) {
      const area = document.createElement('textarea');
      area.value = wishText.textContent; document.body.appendChild(area); area.select();
      document.execCommand('copy'); area.remove();
      feedback.textContent = 'Greeting copied!';
    }
  });
  document.getElementById('share-wish').addEventListener('click', async () => {
    const shareData = {title:'New Year 2027 Wish', text:wishText.textContent, url:location.href};
    try {
      if (navigator.share) { await navigator.share(shareData); feedback.textContent = 'Thanks for sharing!'; }
      else {
        await navigator.clipboard.writeText(wishText.textContent + ' ' + location.href);
        feedback.textContent = 'Sharing is not available here, so the greeting and link were copied.';
      }
    } catch (error) {
      if (error.name !== 'AbortError') feedback.textContent = 'Sharing is unavailable in this browser.';
    }
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const closeLightbox = () => { lightbox.hidden = true; lightboxImage.src = ''; };
  document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector('img').alt;
    lightbox.hidden = false;
    document.getElementById('lightbox-close').focus();
  }));
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !lightbox.hidden) closeLightbox(); });
});

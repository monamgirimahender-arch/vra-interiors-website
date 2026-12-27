const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('enquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    'Hello VRA Interiors & Furniture, I would like to enquire about a project.',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Location: ${data.get('location') || 'Not provided'}`,
    `Requirement: ${data.get('service')}`,
    `Details: ${data.get('details') || 'Not provided'}`
  ].join('\n');
  window.open(`https://wa.me/919652393004?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

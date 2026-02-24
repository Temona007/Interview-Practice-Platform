// Shared app utilities
document.addEventListener('DOMContentLoaded', () => {
  // Set active nav link based on current page
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === currentPath || (currentPath === '' && href === 'index.html'));
  });
});

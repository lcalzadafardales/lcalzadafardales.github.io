function updateActiveLink(targetId) {
  document.querySelectorAll('nav a').forEach(link => {
    link.classList.remove('active');
  });
  
  const activeLink = document.querySelector(`nav a[href="${targetId}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }
}
document.addEventListener('DOMContentLoaded', function() {
  const currentSection = window.location.hash || '#hero';
  updateActiveLink(currentSection);
});
for (let i = 0; i < sections.length; i++) {
  const section = sections[i];
  const sectionTop = section.offsetTop;
  const sectionBottom = sectionTop + section.offsetHeight;
  
  if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
    const sectionId = section.getAttribute('id');
    updateActiveLink(`#${sectionId}`);
    return;
  }
}
/* Sticky Navbar Effect */
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar-area');
  if (window.scrollY > 50) {
    navbar.style.background = '#0e2314';
  } else {
    navbar.style.background = 'transparent';
  }
});

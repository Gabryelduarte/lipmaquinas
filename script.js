const menuToggle = document.getElementById('mobile-menu');
const navList = document.querySelector('.nav-list');

menuToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  navList.classList.toggle('show');
});

// Fecha o menu ao clicar fora
document.addEventListener('click', (e) => {
  if(navList.classList.contains('show') && !navList.contains(e.target) && e.target !== menuToggle) {
    navList.classList.remove('show');
  }
});

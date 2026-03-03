/*HAMBURGER_ICON*/

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  // nav_menu mutatása / rejtése
  navMenu.classList.toggle("active");

  // ikonváltás
  hamburger.classList.toggle("active");
});
/*HAMBURGER_ICON*/

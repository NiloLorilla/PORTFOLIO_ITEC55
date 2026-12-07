const menuI = document.getElementById("menu-icon");
const navMenu = document.getElementById("nav-menu");

menuI.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuI.innerHTML = "&#9776;";
  });
});
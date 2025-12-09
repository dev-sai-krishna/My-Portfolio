const toggle_bar = document.querySelector(".bars")
const menu_bar = document.querySelector(".navbar-menu .menu-bar")

toggle_bar.addEventListener("click", () => {
    menu_bar.classList.toggle("show")
    })
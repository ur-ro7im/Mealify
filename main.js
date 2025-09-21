const icon_btn = document.getElementById("icon-togle");
const close_btn = document.getElementById("close-btn");
const menu = document.getElementById("menu");

icon_btn.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");

  if (icon_btn.classList.contains("fa-sun")) {
    icon_btn.classList.replace("fa-sun", "fa-moon");
  } else {
    icon_btn.classList.replace("fa-moon", "fa-sun");
  }
});

close_btn.addEventListener("click", () => {
  document.getElementsByClassName("links")[0].style.display = "none";
});
menu.addEventListener("click", () => {
  document.getElementsByClassName("links")[0].style.display = "block";
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 850) {
    document.getElementsByClassName("links")[0].style.display = "block";
  } else {
    document.getElementsByClassName("links")[0].style.display = "none";
  }
});

let burger=document.querySelector(".burger");
burger.addEventListener("click",start);
let menu  = document.querySelector("ul");
function start(){
    burger.classList.toggle("active");
menu.classList.toggle("show")
}
window.onscroll = function () {
  const btn = document.getElementById("toTopBtn");
  if (
    document.body.scrollTop > 200 ||
    document.documentElement.scrollTop > 200
  ) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

// Прокрутка наверх при клике
document.getElementById("toTopBtn").addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});




















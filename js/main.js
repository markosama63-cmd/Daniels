// AOS Animation
if (window.innerWidth >= "768") {
  AOS.init({
    once: true,
    duration: 800,
    offset: 200,
    easing: "ease-in-out",
  });
} else {
  AOS.init({
    once: true,
    duration: 800,
    offset: 50,
    easing: "ease-in-out",
  });
}

// ! variables --------------------------------

var aboutSec = document.getElementById("about");
var navbar = document.getElementById("main-navBar");
var progressBars = document.querySelectorAll(".progress-bar"); //
var scrollToTop = document.querySelector(".top");
// ! Events ----------------------------
window.addEventListener("scroll", function () {
  if (window.scrollY > aboutSec.offsetTop) {
    navbar.classList.add("nav-top");
  } else {
    navbar.classList.remove("nav-top");
  }
  // console.log(window.scrollY);
});

window.addEventListener("scroll", function () {
  var isDesktop = window.innerWidth > 992;
  var myOffset = isDesktop ? -200 : 200;
  if (window.scrollY > aboutSec.offsetTop + myOffset) {
    for (let i = 0; i < progressBars.length; i++) {
      progressBars[i].style.width = progressBars[i].dataset.width;
    }
  }
});

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollToTop.classList.add("show");
  } else {
    scrollToTop.classList.remove("show");
  }
});

scrollToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
// ! functions ----------------------------

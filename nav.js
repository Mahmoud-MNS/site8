// nav.js
(function () {
  const nav = document.querySelector(".topbar");
  if (!nav) return;

  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;

    // إظهر لما تطلع لفوق أو كنت قريب من أعلى الصفحة
    const goingDown = y > lastY;
    const nearTop = y < 40;

    if (nearTop) {
      nav.classList.remove("nav--hide");
      nav.classList.add("nav--show");
    } else if (goingDown && y > 120) {
      nav.classList.add("nav--hide");
      nav.classList.remove("nav--show");
    } else {
      nav.classList.remove("nav--hide");
      nav.classList.add("nav--show");
    }

    // ظلّ بس لما يكون ظاهر
    if (y > 10) nav.classList.add("nav--shadow");
    else nav.classList.remove("nav--shadow");

    lastY = y;
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onScroll);
  });

  // تشغيل أول مرة
  onScroll();
})();
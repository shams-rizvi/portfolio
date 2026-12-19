// Mobile menu toggle. The menu itself is plain HTML, so the site works without JS.
(function () {
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", function () {
    btn.setAttribute("aria-expanded", nav.classList.toggle("open"));
  });
})();

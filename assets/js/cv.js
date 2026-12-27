/* CV page: close the "Jump to section" menu after a choice, a click elsewhere, or Escape. */
(function () {
  var menu = document.querySelector(".cv-menu");
  if (!menu) return;
  document.addEventListener("click", function (e) {
    if (!menu.contains(e.target) || e.target.closest(".cv-menu a")) menu.open = false;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
  });
})();

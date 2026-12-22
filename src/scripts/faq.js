// Apertura y cierre suaves de las preguntas frecuentes. Sin JS, <details> funciona igual.
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".faq details").forEach(function (d) {
    var s = d.querySelector("summary"), anim = null;
    if (!s || !d.animate) return;
    s.addEventListener("click", function (e) {
      e.preventDefault();
      var from = d.offsetHeight;
      var abrir = !d.open || d.classList.contains("closing");
      if (anim) anim.cancel();
      d.classList.toggle("closing", !abrir);
      if (abrir) d.open = true;
      var to = abrir ? d.offsetHeight : s.offsetHeight + d.offsetHeight - d.clientHeight;
      anim = d.animate({ height: [from + "px", to + "px"] }, { duration: 250, easing: "ease-out" });
      anim.onfinish = function () {
        if (!abrir) d.open = false;
        d.classList.remove("closing");
      };
    });
  });
})();

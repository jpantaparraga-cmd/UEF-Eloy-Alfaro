document.addEventListener("DOMContentLoaded", function () {
  const btn = document.querySelector(".navbar-toggler");
  const menu = document.querySelector(".navbar-collapse");

  if (btn && menu) {
    btn.addEventListener("click", function () {
      const isOpen = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Abrir menú");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        menu.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Abrir menú");
        btn.focus();
      }
    });
  }

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const msg = document.getElementById("msg");
      if (msg) {
        msg.textContent = "Mensaje registrado como demostración. En una versión con servidor se enviaría al correo institucional.";
      }
      form.reset();
    });
  }
});

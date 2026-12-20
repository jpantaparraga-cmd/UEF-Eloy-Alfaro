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
    form.addEventListener("submit", async function (event) {
      event.preventDefault();

      const msg = document.getElementById("msg");
      const submitButton = form.querySelector('button[type="submit"]');
      const payload = {
        nombre: document.getElementById("nombre").value.trim(),
        correo: document.getElementById("correo").value.trim(),
        asunto: document.getElementById("asunto").value.trim(),
        mensaje: document.getElementById("mensaje").value.trim()
      };

      if (msg) {
        msg.textContent = "Enviando mensaje...";
        msg.className = "mt-3 text-secondary";
      }
      if (submitButton) submitButton.disabled = true;

      try {
        const response = await fetch("https://contactos-eloy-alfaro.jpantaparraga.workers.dev/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || "No se pudo enviar el mensaje.");
        }

        if (msg) {
          msg.textContent = "¡Mensaje enviado correctamente! La institución lo recibirá por Telegram.";
          msg.className = "mt-3 text-success fw-bold";
        }
        form.reset();
      } catch (error) {
        if (msg) {
          msg.textContent = "No se pudo enviar el mensaje. Inténtalo nuevamente más tarde.";
          msg.className = "mt-3 text-danger fw-bold";
        }
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  // Búsqueda y filtros de la página de noticias
  const newsGrid = document.getElementById("newsGrid");
  if (newsGrid) {
    const cards = Array.from(newsGrid.querySelectorAll(".news-card"));
    const search = document.getElementById("newsSearch");
    const filters = Array.from(document.querySelectorAll(".news-filter"));
    let activeFilter = "all";
    function filterNews() {
      const term = (search ? search.value : "").trim().toLocaleLowerCase("es");
      let visible = 0;
      cards.forEach(function (card) {
        const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
        const text = (card.dataset.search + " " + card.textContent).toLocaleLowerCase("es");
        const searchMatch = !term || text.includes(term);
        const show = categoryMatch && searchMatch;
        card.hidden = !show;
        if (show) visible++;
      });
      const empty = document.getElementById("newsEmpty");
      if (empty) empty.hidden = visible !== 0;
    }
    filters.forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.dataset.filter;
        filters.forEach(function (item) {
          const selected = item === button;
          item.classList.toggle("active", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
        filterNews();
      });
    });
    if (search) search.addEventListener("input", filterNews);
    filters.forEach(function (item) {
      item.setAttribute("aria-pressed", String(item.classList.contains("active")));
    });
  }

});
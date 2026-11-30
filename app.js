document.addEventListener("DOMContentLoaded", () => {
  // 1. Modo Claro / Oscuro (Negro) persistente
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("ecomarket-theme") || "light";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const isDark = theme === "dark";
      themeToggle.textContent = isDark ? "Cambiar a Modo Claro" : "Cambiar a Modo Negro";
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }
  }

  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("ecomarket-theme", nextTheme);
      applyTheme(nextTheme);
    });
  }

  // 2. Filtro interactivo en Catálogo (catalogo.html)
  const filterButtons = document.querySelectorAll("[data-filter]");
  const productItems = document.querySelectorAll("[data-category]");
  const filterStatus = document.getElementById("filterStatus");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-filter");
      let visibleCount = 0;

      filterButtons.forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");

      productItems.forEach((item) => {
        const match = category === "todos" || item.getAttribute("data-category") === category;
        item.classList.toggle("d-none", !match);
        if (match) visibleCount++;
      });

      if (filterStatus) {
        filterStatus.textContent = `Mostrando ${visibleCount} productos en la categoría ${category}.`;
      }
    });
  });

  // 3. Validación accesible de formulario (contacto.html)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombre = document.getElementById("nombre");
      const correo = document.getElementById("correo");
      const tema = document.getElementById("tema");
      const mensaje = document.getElementById("mensaje");
      const formFeedback = document.getElementById("formFeedback");

      let firstInvalid = null;

      function validateField(input, errorId, condition, errorMessage) {
        const errorEl = document.getElementById(errorId);
        if (!condition) {
          input.setAttribute("aria-invalid", "true");
          input.classList.add("is-invalid");
          errorEl.textContent = errorMessage;
          if (!firstInvalid) firstInvalid = input;
          return false;
        } else {
          input.removeAttribute("aria-invalid");
          input.classList.remove("is-invalid");
          errorEl.textContent = "";
          return true;
        }
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      const v1 = validateField(
        nombre,
        "error-nombre",
        nombre.value.trim().length >= 3,
        "Ingresa tu nombre completo (mínimo 3 caracteres)."
      );
      const v2 = validateField(
        correo,
        "error-correo",
        emailRegex.test(correo.value.trim()),
        "Ingresa un correo electrónico válido, por ejemplo: ana@correo.com."
      );
      const v3 = validateField(
        tema,
        "error-tema",
        tema.value !== "",
        "Selecciona un motivo de consulta de la lista."
      );
      const v4 = validateField(
        mensaje,
        "error-mensaje",
        mensaje.value.trim().length >= 10,
        "Escribe un mensaje de al menos 10 caracteres."
      );

      if (v1 && v2 && v3 && v4) {
        formFeedback.className = "alert alert-success mt-3";
        formFeedback.textContent = `¡Gracias, ${nombre.value.trim()}! Tu solicitud fue enviada correctamente.`;
        contactForm.reset();
      } else {
        formFeedback.className = "alert alert-danger mt-3";
        formFeedback.textContent = "Revisa los campos marcados con error antes de enviar.";
        if (firstInvalid) firstInvalid.focus();
      }
    });
  }
});

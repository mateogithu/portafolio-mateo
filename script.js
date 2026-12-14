/**
 * ==========================================================================
 * PORTAFOLIO PROFESIONAL — MATEO STORTINI
 * Lógica limpia en JavaScript Vanilla (ES6+) para GitHub Pages
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
   * 1. AÑO DINÁMICO EN EL FOOTER
   * ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
   * 2. MENÚ DE NAVEGACIÓN MÓVIL
   * ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 3. SCROLL REVEAL (INTERSECTION OBSERVER)
   * ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
   * 4. PRESELECCIÓN DE SERVICIO / PLAN DESDE BOTONES CTA
   * ------------------------------------------------------------------------ */
  const serviceTriggers = document.querySelectorAll('.js-select-service');
  const typeSelect = document.getElementById('type');
  const messageInput = document.getElementById('message');

  if (serviceTriggers.length && typeSelect) {
    serviceTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const selectedValue = trigger.getAttribute('data-service');
        if (!selectedValue) return;

        const matchingOption = Array.from(typeSelect.options).find(
          (opt) => opt.value === selectedValue
        );

        if (matchingOption) {
          typeSelect.value = selectedValue;
        } else {
          typeSelect.value = 'Consulta general / Proyecto a medida';
          if (messageInput && !messageInput.value.trim()) {
            messageInput.value = `Hola Mateo, quisiera consultar sobre: ${selectedValue}.`;
          }
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 5. COPIADO RÁPIDO DE CORREO ELECTRÓNICO
   * ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailAddressEl = document.getElementById('emailAddress');

  if (copyEmailBtn && emailAddressEl) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = emailAddressEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        const originalText = copyEmailBtn.textContent;
        copyEmailBtn.textContent = '¡Copiado!';
        setTimeout(() => {
          copyEmailBtn.textContent = originalText;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* ------------------------------------------------------------------------
   * 6. FORMULARIO DE CONTACTO (COMPATIBLE CON GITHUB PAGES)
   * ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const type = document.getElementById('type').value.trim();
      const message = document.getElementById('message').value.trim();

      const targetEmail = emailAddressEl
        ? emailAddressEl.textContent.trim()
        : 'mateostortini6@gmail.com';

      const subject = encodeURIComponent(`[Portafolio] ${type} — ${name}`);
      const body = encodeURIComponent(
        `Hola Mateo,\n\n` +
          `Nombre / Empresa: ${name}\n` +
          `Correo de contacto: ${email}\n` +
          `Motivo: ${type}\n\n` +
          `Detalle:\n${message}\n\n` +
          `---\nEnviado desde tu portafolio web.`
      );

      if (formStatus) {
        formStatus.textContent =
          '[OK] Abriendo tu cliente de correo con la consulta preparada...';
      }

      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    });
  }
});

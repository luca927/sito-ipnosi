/* ============================================
   MAIN.JS — Ipnosi Regressiva
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------
     1. NAVBAR — highlight pagina attiva
  ------------------------------------------ */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) link.classList.add('active');
  });

  /* ------------------------------------------
     2. HAMBURGER MENU (mobile)
  ------------------------------------------ */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('mobile-open');
    });

    // Su mobile: click su voci con dropdown apre/chiude il sottomenu
    document.querySelectorAll('.has-dropdown > a').forEach(link => {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 700) {
          e.preventDefault();
          link.parentElement.classList.toggle('mobile-open-sub');
        }
      });
    });

    // Chiudi menu se si clicca fuori
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#navbar')) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('mobile-open');
        document.querySelectorAll('.has-dropdown').forEach(li => li.classList.remove('mobile-open-sub'));
      }
    });
  }

  /* ------------------------------------------
     3. ACCORDION FAQ
  ------------------------------------------ */
  document.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const isOpen  = btn.classList.contains('open');
      const body    = btn.nextElementSibling;

      // Chiudi tutti
      document.querySelectorAll('.accordion-btn').forEach(b => {
        b.classList.remove('open');
        b.nextElementSibling.classList.remove('open');
      });

      // Apri quello cliccato (se era chiuso)
      if (!isOpen) {
        btn.classList.add('open');
        body.classList.add('open');
      }
    });
  });

  /* ------------------------------------------
     4. FORM QUESTIONARIO
     Usa EmailJS — configura le chiavi qui sotto
  ------------------------------------------ */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('[type="submit"]');
      const original  = submitBtn.textContent;
      submitBtn.textContent = 'Invio in corso...';
      submitBtn.disabled = true;

      /* --- OPZIONE A: EmailJS (consigliato, gratuito fino a 200 email/mese)
         1. Registrati su https://www.emailjs.com
         2. Crea un Service e un Template
         3. Sostituisci i valori qui sotto

      const SERVICE_ID  = 'service_XXXXXXX';
      const TEMPLATE_ID = 'template_XXXXXXX';
      const PUBLIC_KEY  = 'XXXXXXXXXXXXXXXXX';

      const data = {
        nome:         form.nome.value,
        cognome:      form.cognome.value,
        email:        form.email.value,
        telefono:     form.telefono.value,
        motivazione:  form.motivazione.value,
        esperienze:   form.esperienze.value,
        blocchi:      form.blocchi.value,
        aspettative:  form.aspettative.value,
      };

      try {
        await emailjs.send(SERVICE_ID, TEMPLATE_ID, data, PUBLIC_KEY);
        showSuccess();
      } catch (err) {
        alert('Errore nell\'invio. Riprova o scrivimi direttamente via email.');
        submitBtn.textContent = original;
        submitBtn.disabled = false;
      }
      */

      /* --- OPZIONE B: Formspree (alternativa, basta cambiare l'endpoint)
         1. Registrati su https://formspree.io
         2. Crea un nuovo form e copia l'endpoint

      const FORMSPREE_ENDPOINT = 'https://formspree.io/f/XXXXXXXX';

      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(form)
        });
        if (res.ok) {
          showSuccess();
        } else {
          throw new Error('Errore server');
        }
      } catch (err) {
        alert('Errore nell\'invio. Riprova o scrivimi direttamente via email.');
        submitBtn.textContent = original;
        submitBtn.disabled = false;
      }
      */

      // --- PLACEHOLDER (rimuovi quando configuri EmailJS o Formspree)
      setTimeout(() => {
        showSuccess();
      }, 1000);
    });
  }

  function showSuccess() {
    const form    = document.getElementById('contact-form');
    const success = document.getElementById('form-success');
    if (form && success) {
      form.style.display = 'none';
      success.classList.add('show');
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /* ------------------------------------------
     5. SCROLL — navbar shadow on scroll
  ------------------------------------------ */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.style.boxShadow = window.scrollY > 10
        ? '0 2px 20px rgba(0,0,0,0.3)'
        : 'none';
    }, { passive: true });
  }

  /* ------------------------------------------
     6. ANIMAZIONI scroll-in (opzionale)
     Aggiunge la classe .visible agli elementi
     con data-animate quando entrano nel viewport
  ------------------------------------------ */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

});

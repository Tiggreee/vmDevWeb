const API_TIMEOUT_MS = 8000;

// Language: English is the markup; Spanish sits next to it in data-es attributes.
const translatable = [...document.querySelectorAll('[data-es]')].map((element) => ({
  element,
  en: element.innerHTML,
  es: element.dataset.es,
}));
const images = [...document.querySelectorAll('[data-es-alt]')].map((element) => ({
  element,
  en: element.alt,
  es: element.dataset.esAlt,
}));
const labels = [...document.querySelectorAll('[data-es-label]')].map((element) => ({
  element,
  en: element.getAttribute('aria-label'),
  es: element.dataset.esLabel,
}));
const langToggle = document.querySelector('[data-lang-toggle]');

const t = (en, es) => (document.documentElement.lang === 'es' ? es : en);

const setLanguage = (lang) => {
  document.documentElement.lang = lang;
  translatable.forEach(({ element, ...text }) => { element.innerHTML = text[lang]; });
  images.forEach(({ element, ...text }) => { element.alt = text[lang]; });
  labels.forEach(({ element, ...text }) => { element.setAttribute('aria-label', text[lang]); });

  if (langToggle) {
    // The button is written in the language it switches to.
    langToggle.textContent = t('ES', 'EN');
    langToggle.lang = t('es', 'en');
    langToggle.setAttribute('aria-label', t('Ver en español', 'View in English'));
  }

  document.dispatchEvent(new Event('languagechanged'));
};

if (langToggle) {
  langToggle.addEventListener('click', () => {
    const lang = t('es', 'en');
    // Cross-fade where the browser supports it; the swap works the same without it.
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(() => setLanguage(lang));
    } else {
      setLanguage(lang);
    }
  });
}

// The stock rule: a browser sketch of the StockReserv invariant, reserved <= on_hand.
const ON_HAND = 8;

const ruleForm = document.querySelector('[data-rule-form]');
const reservedOutput = document.querySelector('[data-reserved]');
const ruleReply = document.querySelector('[data-rule-reply]');

if (ruleForm && reservedOutput && ruleReply) {
  let reserved = 0;
  // The last reply is kept as a function so a language change can say it again.
  let reply = () => t('Request a quantity that exceeds the available stock.', 'Solicite una cantidad superior a la existencia disponible.');
  const initialReply = reply;

  const show = (next, rejected = false) => {
    reply = next;
    reservedOutput.textContent = String(reserved);
    ruleReply.textContent = reply();
    ruleReply.classList.toggle('is-rejected', rejected);
  };

  ruleForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const quantity = Math.trunc(Number(ruleForm.elements.quantity.value));
    const available = ON_HAND - reserved;

    if (quantity > available) {
      show(() => t(
        `409 INSUFFICIENT_STOCK: requested ${quantity}, available ${available}. State unchanged.`,
        `409 INSUFFICIENT_STOCK: solicitadas ${quantity}, disponibles ${available}. Estado sin cambios.`,
      ), true);
      return;
    }

    reserved += quantity;
    const left = ON_HAND - reserved;
    show(() => t(
      `201 Created: reserved ${quantity}, available ${left}. Invariant preserved.`,
      `201 Created: reservadas ${quantity}, disponibles ${left}. Invariante conservada.`,
    ));
  });

  ruleForm.addEventListener('reset', () => {
    reserved = 0;
    show(initialReply);
  });

  document.addEventListener('languagechanged', () => { ruleReply.textContent = reply(); });
}

// The SAML sketch: a session exists only if every check on the assertion passes.
const samlForm = document.querySelector('[data-saml]');
const samlReply = document.querySelector('[data-saml-reply]');

if (samlForm && samlReply) {
  const render = () => {
    const failed = samlForm.querySelector('input:not(:checked)');
    samlReply.classList.toggle('is-rejected', Boolean(failed));

    if (!failed) {
      samlReply.textContent = t('Session created: all four validations satisfied.', 'Sesión creada: se cumplen las cuatro validaciones.');
      return;
    }

    const check = failed.nextElementSibling.textContent;
    samlReply.textContent = t(`401 Rejected: validation failed (${check}). No session issued.`, `401 Rechazada: falló la validación (${check}). No se emite sesión.`);
  };

  samlForm.addEventListener('change', render);
  document.addEventListener('languagechanged', render);
  render();
}

// Lately on GitHub: asked only when the visitor gets near it; stays hidden if GitHub does not answer.
const lately = document.querySelector('[data-lately]');
const REPOS_URL = 'https://api.github.com/users/Tiggreee/repos?sort=pushed&per_page=12';

if (lately) {
  let repos = [];

  const render = () => {
    const format = new Intl.DateTimeFormat(t('en-US', 'es-MX'), { month: 'short', day: 'numeric', year: 'numeric' });

    lately.querySelector('ul').replaceChildren(...repos.map((repo) => {
      const link = Object.assign(document.createElement('a'), { href: repo.html_url, textContent: repo.name });
      const date = Object.assign(document.createElement('time'), {
        dateTime: repo.pushed_at,
        textContent: format.format(new Date(repo.pushed_at)),
      });
      const item = document.createElement('li');
      item.append(link, date);
      return item;
    }));
    lately.hidden = repos.length === 0;
  };

  const load = async () => {
    try {
      const response = await fetch(REPOS_URL, { signal: AbortSignal.timeout(API_TIMEOUT_MS) });
      if (!response.ok) {
        return;
      }
      const all = await response.json();
      repos = all.filter((repo) => !repo.fork && repo.name !== 'Tiggreee').slice(0, 4);
      render();
    } catch {
      // Optional block: the page is complete without it.
    }
  };

  // The block is hidden until it has data, so watch the section that holds it.
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      observer.disconnect();
      load();
    }
  }, { rootMargin: '200px' });

  observer.observe(lately.closest('section'));
  document.addEventListener('languagechanged', render);
}

// Contact: the site is static, so the form drafts the message in the visitor's mail app.
const EMAIL = 'tiggreee@vmdev.lat';

const contactForm = document.querySelector('[data-contact]');
const contactStatus = document.querySelector('[data-contact-status]');

const openMailApp = ({ nombre, email, idea }) => {
  const subject = encodeURIComponent(`New portfolio contact: ${nombre}`);
  const body = encodeURIComponent(`Name: ${nombre}\nEmail: ${email}\n\n${idea}`);
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
};

const sendMessage = async ({ nombre, email, idea, _honey }) => {
  const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ name: nombre, email, message: idea, _honey, _subject: `New portfolio contact: ${nombre}` }),
    signal: AbortSignal.timeout(API_TIMEOUT_MS),
  });
  const result = await response.json();
  // The service answers 200 even when it did not deliver, so the flag is what counts.
  if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);
};

if (contactForm && contactStatus) {
  const button = contactForm.querySelector('[type="submit"]');

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(contactForm));
    button.disabled = true;
    contactStatus.textContent = t('Sending…', 'Enviando…');

    try {
      await sendMessage(data);
      contactForm.reset();
      contactStatus.textContent = t('Message sent. Thank you.', 'Mensaje enviado. Gracias.');
    } catch {
      // Nothing is lost: the text stays in the form and goes to the visitor's mail app instead.
      openMailApp(data);
      contactStatus.textContent = t(
        `The message could not be sent from the page. Opening your mail client; you can also write to ${EMAIL}.`,
        `No se pudo enviar desde la página. Abriendo su cliente de correo; también puede escribir a ${EMAIL}.`,
      );
    } finally {
      button.disabled = false;
    }
  });
}

// Depth: the blurred mark follows a mouse. Skipped on touch and reduced motion.
if (window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  const root = document.documentElement.style;

  window.addEventListener('pointermove', ({ clientX, clientY }) => {
    root.setProperty('--drift-x', `${(window.innerWidth / 2 - clientX) / 30}px`);
    root.setProperty('--drift-y', `${(window.innerHeight / 2 - clientY) / 30}px`);
  }, { passive: true });
}

// Side index: mark the section that is crossing the middle of the screen.
const indexLinks = document.querySelectorAll('.index a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
    indexLinks.forEach((link) => {
      if (link.hash === `#${target.id}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

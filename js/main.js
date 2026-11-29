/* =====================================================================
   REVISTA DIGITAL · INTERACTIVIDAD
   ---------------------------------------------------------------------
   No necesitas tocar este archivo para cambiar textos ni fotos.
   El ID del video de YouTube se pone en index.html (sección 06,
   atributo data-video-id).

   1. Placeholders de imágenes
   2. Menú móvil (hamburguesa)
   3. Barra de progreso + botón "volver arriba"
   4. Resaltar la sección activa en el menú
   5. Animaciones al hacer scroll
   6. Tarjetas que se voltean (secciones 03 y 08)
   7. Acordeones (secciones 09 y 10)
   8. Video de YouTube (sección 06)
   9. Lightbox de la galería (sección 07)
   ===================================================================== */

// Avisa al CSS que JavaScript está activo (activa las animaciones)
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. PLACEHOLDERS DE IMÁGENES ----------
     Si una imagen no existe todavía, se oculta y queda visible
     el recuadro de color "Foto aquí" definido en el CSS. */
  function markMissing(img) { img.classList.add('is-missing'); }

  document.querySelectorAll('.media img').forEach(function (img) {
    var src = img.getAttribute('src');
    if (!src) { markMissing(img); return; }
    img.addEventListener('error', function () { markMissing(img); });
    img.addEventListener('load', function () { img.classList.remove('is-missing'); });
    // Por si la imagen ya falló antes de que este script se ejecutara
    if (img.complete && img.naturalWidth === 0) markMissing(img);
  });

  /* ---------- 2. MENÚ MÓVIL ---------- */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('nav-menu');

  function closeMenu() {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
  }

  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });

  // Cerrar el menú al elegir una sección o al presionar Esc
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) { closeMenu(); toggle.focus(); }
  });

  /* ---------- 3. PROGRESO DE LECTURA + VOLVER ARRIBA ---------- */
  var bar = document.querySelector('.progress__bar');
  var toTop = document.querySelector('.to-top');
  var ticking = false;

  function onScroll() {
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    bar.style.transform = 'scaleX(' + Math.min(Math.max(ratio, 0), 1) + ')';
    toTop.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.8);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- 4. SECCIÓN ACTIVA EN EL MENÚ ---------- */
  var navLinks = {};
  menu.querySelectorAll('a[href^="#"]').forEach(function (a) {
    navLinks[a.getAttribute('href').slice(1)] = a;
  });

  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Object.keys(navLinks).forEach(function (id) {
          navLinks[id].classList.toggle('is-active', id === entry.target.id);
          if (id === entry.target.id) navLinks[id].setAttribute('aria-current', 'true');
          else navLinks[id].removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    document.querySelectorAll('main > section[id]').forEach(function (s) { sectionObserver.observe(s); });
  }

  /* ---------- 5. ANIMACIONES AL HACER SCROLL ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- 6. TARJETAS QUE SE VOLTEAN ----------
     Escritorio: se voltean con el cursor (CSS :hover).
     Celular y teclado: se voltean con tap, Enter o Espacio. */
  document.querySelectorAll('.flip').forEach(function (card) {
    function flip() {
      var flipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', String(flipped));
    }
    card.addEventListener('click', function (e) {
      if (e.target.closest('a')) return; // no voltear si se hizo clic en un enlace
      flip();
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
    });
  });

  /* ---------- 7. ACORDEONES ---------- */
  document.querySelectorAll('.acc__btn').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      panel.classList.toggle('is-open', !open);
    });
  });

  /* ---------- 8. VIDEO DE YOUTUBE ----------
     Lee el ID desde data-video-id (index.html, sección 06).
     Si está vacío, se queda el recuadro de relleno. */
  var video = document.querySelector('.video');
  var ytLink = document.querySelector('.js-youtube-link');
  if (video) {
    var id = (video.getAttribute('data-video-id') || '').trim();

    // Por si alguien pega el enlace completo en vez del ID
    var match = id.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
    if (match) id = match[1];

    if (/^[\w-]{11}$/.test(id)) {
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0';
      iframe.title = 'Cortometraje del equipo';
      iframe.loading = 'lazy';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      video.innerHTML = '';
      video.appendChild(iframe);

      if (ytLink) {
        ytLink.href = 'https://www.youtube.com/watch?v=' + id;
        ytLink.hidden = false;
      }
    }
  }

  /* ---------- 9. LIGHTBOX DE LA GALERÍA ---------- */
  var lightbox = document.querySelector('.lightbox');
  var lbMedia = lightbox.querySelector('.lightbox__media');
  var lbCaption = lightbox.querySelector('.lightbox__caption');
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery__item'));
  var current = 0;
  var lastFocus = null;

  function showItem(index) {
    current = (index + items.length) % items.length;
    var item = items[current];
    var img = item.querySelector('img');
    var caption = item.querySelector('figcaption');

    lbMedia.innerHTML = '';
    if (img && !img.classList.contains('is-missing') && img.naturalWidth > 0) {
      var big = document.createElement('img');
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      lbMedia.appendChild(big);
    } else {
      // La foto aún no existe: mostrar el placeholder ampliado
      var ph = document.createElement('div');
      ph.className = 'media';
      ph.setAttribute('data-label', 'Foto ' + (current + 1) + ' aquí');
      lbMedia.appendChild(ph);
    }
    lbCaption.innerHTML = caption ? caption.innerHTML : '';
  }

  function openLightbox(index) {
    lastFocus = document.activeElement;
    showItem(index);
    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    lightbox.querySelector('.lightbox__close').focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus();
  }

  items.forEach(function (item, i) {
    item.querySelector('.gallery__open').addEventListener('click', function () { openLightbox(i); });
  });

  lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.lightbox__nav--prev').addEventListener('click', function () { showItem(current - 1); });
  lightbox.querySelector('.lightbox__nav--next').addEventListener('click', function () { showItem(current + 1); });

  // Cerrar al hacer clic fuera de la foto
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox || e.target.classList.contains('lightbox__figure') || e.target.classList.contains('lightbox__media')) closeLightbox();
  });

  // Teclado: Esc cierra, flechas cambian de foto, Tab se queda dentro
  document.addEventListener('keydown', function (e) {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showItem(current - 1);
    else if (e.key === 'ArrowRight') showItem(current + 1);
    else if (e.key === 'Tab') {
      var focusables = lightbox.querySelectorAll('button');
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
});

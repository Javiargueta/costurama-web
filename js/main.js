/* ==========================================================================
   Costurama — interacciones del sitio
   JavaScript básico, sin librerías ni dependencias.

   Secciones:
     1. Ajustes (aquí se configura el número de WhatsApp)
     2. Íconos
     3. Ventanas (modal)
     4. Menú: submenús y menú del celular
     5. Ventana "¿Qué necesitas cotizar?"
     6. Ventana "Tu mensaje está listo" (WhatsApp)
     7. Formularios
     8. Galería de referencias
     9. Comparador antes / después
    10. Filtros del catálogo de máquinas
    11. Miniaturas de la máquina
    12. Año del pie de página
    13. Clics de toda la página
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. AJUSTES
     Cuando tengas el número real, escríbelo aquí con código de país y sin
     signos. Ejemplo: '50499999999'. Mientras esté vacío, el sitio muestra
     la vista previa del mensaje (igual que el diseño original).
     ------------------------------------------------------------------------ */
  var WHATSAPP_NUMBER = '50492898429';

  /* ------------------------------------------------------------------------
     2. ÍCONOS (los mismos que usa el HTML, para las ventanas que crea el JS)
     ------------------------------------------------------------------------ */
  var ICONS = {
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'menu': '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'message-circle': '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'shirt': '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    'layers': '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
    'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>'
  };

  function icon(name, size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true">' + ICONS[name] + '</svg>';
  }

  // Escribe un texto en varios nodos de texto seguidos (así se dibuja idéntico al diseño original).
  function setTextParts(element, parts) {
    element.textContent = '';
    for (var i = 0; i < parts.length; i++) {
      element.appendChild(document.createTextNode(parts[i]));
    }
  }

  /* ------------------------------------------------------------------------
     3. VENTANAS (MODAL)
     Una sola ventana a la vez. Se cierra con la X, con Esc o haciendo clic
     fuera. Bloquea el scroll del fondo y devuelve el foco al cerrar.
     ------------------------------------------------------------------------ */
  var currentModal = null;

  function openModal(title, insertAfter, onClose) {
    closeModal();

    var state = {
      previousFocus: document.activeElement,
      previousOverflow: document.body.style.overflow,
      onClose: onClose
    };
    document.body.style.overflow = 'hidden';

    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';

    var modal = document.createElement('div');
    modal.className = 'modal';
    modal.tabIndex = -1;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', title);
    modal.innerHTML =
      '<button class="close" aria-label="Cerrar ventana">' + icon('x', 24) + '</button>' +
      '<span class="eyebrow">COSTURAMA · HABLEMOS</span>' +
      '<h2></h2>';
    modal.querySelector('h2').textContent = title;
    backdrop.appendChild(modal);

    if (insertAfter) {
      insertAfter.insertAdjacentElement('afterend', backdrop);
    } else {
      document.body.appendChild(backdrop);
    }

    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) { closeModal(); }
    });
    modal.querySelector('.close').addEventListener('click', closeModal);

    state.onKeydown = function (event) {
      if (event.key === 'Escape') { closeModal(); }
      if (event.key === 'Tab') { keepFocusInside(event, modal); }
    };
    document.addEventListener('keydown', state.onKeydown);

    state.backdrop = backdrop;
    currentModal = state;
    modal.focus();
    return modal;
  }

  // Evita que Tab saque el foco fuera de la ventana abierta.
  function keepFocusInside(event, modal) {
    var items = modal.querySelectorAll('a[href], button, input, select, textarea, [tabindex="0"]');
    if (!items.length) { return; }
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === modal)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function closeModal() {
    if (!currentModal) { return; }
    var state = currentModal;
    currentModal = null;
    state.backdrop.remove();
    document.removeEventListener('keydown', state.onKeydown);
    document.body.style.overflow = state.previousOverflow;
    if (state.previousFocus && state.previousFocus.focus) { state.previousFocus.focus(); }
    if (state.onClose) { state.onClose(); }
  }

  /* ------------------------------------------------------------------------
     4. MENÚ: submenús y menú del celular
     ------------------------------------------------------------------------ */
  var openDrop = '';
  var mobileToggle = document.querySelector('.mobile-toggle');

  // Muestra solo el submenú abierto (en el menú de escritorio y en el del celular).
  function renderDrops() {
    var drops = document.querySelectorAll('.nav-drop');
    for (var i = 0; i < drops.length; i++) {
      var isOpen = drops[i].getAttribute('data-drop') === openDrop;
      drops[i].querySelector('button').setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      drops[i].querySelector('.dropdown').hidden = !isOpen;
    }
  }

  function toggleDrop(name) {
    openDrop = (openDrop === name) ? '' : name;
    renderDrops();
  }

  function setToggleState(isOpen) {
    mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    mobileToggle.innerHTML = icon(isOpen ? 'x' : 'menu', 24);
  }

  function openMobileMenu() {
    var modal = openModal('¿Qué necesitas?', document.querySelector('.navbar'), function () {
      setToggleState(false);
    });
    var nav = document.createElement('nav');
    nav.className = 'mobile-nav';
    nav.setAttribute('aria-label', 'Navegación móvil');
    nav.innerHTML = document.querySelector('.desktop-nav').innerHTML;
    modal.appendChild(nav);
    setToggleState(true);
    renderDrops();
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', function () {
      if (currentModal) { closeModal(); } else { openMobileMenu(); }
    });
  }

  /* ------------------------------------------------------------------------
     5. VENTANA "¿QUÉ NECESITAS COTIZAR?"
     ------------------------------------------------------------------------ */
  var QUOTE_OPTIONS = [
    { label: 'Prenda o uniforme', icon: 'shirt', link: 'servicio-uniformes-escolares.html#cotizacion' },
    { label: 'Máquina de coser', icon: 'layers', link: 'maquinas.html' },
    { label: 'Reparación de máquina', icon: 'wrench', link: 'servicio-tecnico.html' }
  ];
  var quoteChoice = 0;

  function openQuote() {
    var modal = openModal('¿Qué necesitas cotizar?');

    var choices = '';
    for (var i = 0; i < QUOTE_OPTIONS.length; i++) {
      var selected = (i === quoteChoice);
      choices += '<button class="' + (selected ? 'selected' : '') + '" aria-pressed="' + selected + '">' +
        icon(QUOTE_OPTIONS[i].icon, 24) + QUOTE_OPTIONS[i].label +
        (selected ? icon('check', 19) : '') + '</button>';
    }

    modal.insertAdjacentHTML('beforeend',
      '<p>Elige una opción. Te ayudamos con los siguientes pasos.</p>' +
      '<div class="quote-choices">' + choices + '</div>' +
      '<button class="button whatsapp" type="button">' + icon('message-circle', 18) +
        ' Continuar a WhatsApp ' + icon('arrow-up-right', 17) + '</button>' +
      '<a class="modal-form-link" href="' + QUOTE_OPTIONS[quoteChoice].link + '">' +
        'Prefiero completar un formulario ' + icon('arrow-right', 16) + '</a>');

    var buttons = modal.querySelectorAll('.quote-choices button');
    var formLink = modal.querySelector('.modal-form-link');

    function select(index) {
      quoteChoice = index;
      for (var j = 0; j < buttons.length; j++) {
        var isSelected = (j === index);
        buttons[j].className = isSelected ? 'selected' : '';
        buttons[j].setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        var oldCheck = buttons[j].querySelector('svg:last-child');
        var hasCheck = buttons[j].querySelectorAll('svg').length > 1;
        if (isSelected && !hasCheck) { buttons[j].insertAdjacentHTML('beforeend', icon('check', 19)); }
        if (!isSelected && hasCheck && oldCheck) { oldCheck.remove(); }
      }
      formLink.setAttribute('href', QUOTE_OPTIONS[index].link);
    }

    for (var k = 0; k < buttons.length; k++) {
      (function (index) {
        buttons[index].addEventListener('click', function () { select(index); });
      })(k);
    }

    modal.querySelector('.whatsapp').addEventListener('click', function () {
      closeModal();
      openMessage('Hola, Costurama. Necesito cotizar: ' + QUOTE_OPTIONS[quoteChoice].label.toLowerCase() + '.');
    });
    formLink.addEventListener('click', closeModal);
  }

  /* ------------------------------------------------------------------------
     6. VENTANA "TU MENSAJE ESTÁ LISTO" (WhatsApp)
     ------------------------------------------------------------------------ */
  function openMessage(message) {
    // Si ya se configuró el número, se abre WhatsApp directamente.
    if (WHATSAPP_NUMBER) {
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank');
      return;
    }

    var modal = openModal('Tu mensaje está listo');
    modal.insertAdjacentHTML('beforeend',
      '<p>Vista previa de tu consulta por WhatsApp.</p>' +
      '<pre class="message-preview"></pre>' +
      '<div class="prototype-note">' + icon('message-circle', 20) +
        '<p>Falta configurar [número de WhatsApp de Costurama]. ' +
        'Este prototipo no enviará el mensaje a un número desconocido.</p></div>' +
      '<button class="button primary" type="button">Copiar mensaje</button>' +
      '<p class="gallery-disclaimer">Al configurar el número, este paso abrirá WhatsApp con tu mensaje.</p>');

    var preview = modal.querySelector('.message-preview');
    preview.textContent = message;

    modal.querySelector('.button').addEventListener('click', function () {
      function show(note) { preview.textContent = message + '\n\n' + note; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(message).then(
          function () { show('[Mensaje copiado al portapapeles]'); },
          function () { show('[Selecciona y copia el mensaje manualmente]'); }
        );
      } else {
        show('[Selecciona y copia el mensaje manualmente]');
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. FORMULARIOS
     "Enviar por WhatsApp" arma el mensaje y abre la ventana de vista previa.
     "Enviar por formulario" muestra un aviso (aún no hay servicio de envío).
     ------------------------------------------------------------------------ */
  document.addEventListener('submit', function (event) {
    var form = event.target.closest('.quote-form');
    if (!form) { return; }
    event.preventDefault();

    var submitter = event.submitter;
    if (submitter && submitter.value === 'form') {
      var feedback = form.querySelector('.form-feedback');
      if (!feedback) {
        feedback = document.createElement('p');
        feedback.className = 'form-feedback';
        feedback.setAttribute('role', 'status');
        form.appendChild(feedback);
      }
      feedback.textContent = 'Tu solicitud está preparada. Este prototipo no envía formularios. ' +
        'Conecta el servicio de recepción para enviarla.';
      return;
    }

    var lines = [];
    new FormData(form).forEach(function (value, name) {
      if (name !== 'Foto') { lines.push(name + ': ' + value); }
    });
    var intro = (form.getAttribute('data-form') === 'technical')
      ? 'Necesito servicio técnico.'
      : 'Me gustaría cotizar.';
    openMessage('Hola, Costurama. ' + intro + '\n' + lines.join('\n'));
  });

  /* ------------------------------------------------------------------------
     8. GALERÍA DE REFERENCIAS (ampliar, anterior, siguiente)
     ------------------------------------------------------------------------ */
  function openGallery(gallery, startIndex) {
    var images = gallery.querySelectorAll('.gallery-item img');
    var total = images.length;
    var category = gallery.getAttribute('data-category') || 'Nuestro oficio';
    var index = startIndex;

    function titleFor(i) { return 'Referencia ' + (i + 1) + ' · ' + category; }

    var modal = openModal(titleFor(index));
    modal.insertAdjacentHTML('beforeend',
      '<div class="photo"><img alt="Referencia visual: trabajo de referencia" loading="lazy"></div>' +
      '<p>[Fotografía real y descripción del trabajo por agregar]</p>' +
      '<div class="button-row">' +
        '<button class="button secondary" type="button">Anterior</button>' +
        '<button class="button primary" type="button">Siguiente ' + icon('arrow-right', 16) + '</button>' +
      '</div>');

    var photo = modal.querySelector('.photo img');
    var heading = modal.querySelector('h2');

    function show(i) {
      index = (i + total) % total;
      photo.setAttribute('src', images[index].getAttribute('src'));
      heading.textContent = titleFor(index);
      modal.setAttribute('aria-label', titleFor(index));
    }
    show(index);

    modal.querySelector('.button.secondary').addEventListener('click', function () { show(index - 1); });
    modal.querySelector('.button.primary').addEventListener('click', function () { show(index + 1); });
  }

  /* ------------------------------------------------------------------------
     9. COMPARADOR ANTES / DESPUÉS
     ------------------------------------------------------------------------ */
  var slider = document.querySelector('.before-section input[type="range"]');
  if (slider) {
    var overlay = document.querySelector('.before-overlay');
    slider.addEventListener('input', function () {
      overlay.style.width = slider.value + '%';
    });
  }

  /* ------------------------------------------------------------------------
     10. FILTROS DEL CATÁLOGO DE MÁQUINAS
     ------------------------------------------------------------------------ */
  var filterSelects = document.querySelectorAll('.filters select[data-filter]');

  function applyFilters() {
    var cards = document.querySelectorAll('.machines-grid .machine-card');
    var visible = 0;
    for (var i = 0; i < cards.length; i++) {
      var matches = true;
      for (var j = 0; j < filterSelects.length; j++) {
        var key = filterSelects[j].getAttribute('data-filter');
        var wanted = filterSelects[j].value;
        if (wanted && cards[i].getAttribute('data-' + key) !== wanted) { matches = false; }
      }
      cards[i].hidden = !matches;
      if (matches) { visible++; }
    }
    setTextParts(document.querySelector('.result-count'), [String(visible), ' máquinas · Catálogo de ejemplo']);
    document.querySelector('.empty').hidden = visible > 0;
  }

  function clearFilters() {
    for (var i = 0; i < filterSelects.length; i++) { filterSelects[i].value = ''; }
    applyFilters();
  }

  for (var f = 0; f < filterSelects.length; f++) {
    filterSelects[f].addEventListener('change', applyFilters);
  }

  /* ------------------------------------------------------------------------
     11. MINIATURAS DE LA MÁQUINA (cambian el ángulo de la foto grande)
     ------------------------------------------------------------------------ */
  var thumbs = document.querySelectorAll('.thumbnails button');
  var largePhoto = document.querySelector('.machine-large');
  for (var t = 0; t < thumbs.length; t++) {
    (function (index) {
      thumbs[index].addEventListener('click', function () {
        largePhoto.className = 'machine-large angle-' + index;
        for (var u = 0; u < thumbs.length; u++) {
          thumbs[u].setAttribute('aria-pressed', u === index ? 'true' : 'false');
        }
      });
    })(t);
  }

  /* ------------------------------------------------------------------------
     12. AÑO DEL PIE DE PÁGINA
     ------------------------------------------------------------------------ */
  var yearLine = document.querySelector('[data-year]');
  if (yearLine) {
    setTextParts(yearLine, ['© ', String(new Date().getFullYear()), ' Costurama. Hecho con oficio.']);
  }

  /* ------------------------------------------------------------------------
     13. CLICS DE TODA LA PÁGINA
     Un solo "escuchador" que reconoce a qué botón se le hizo clic.
       data-quote    → abre "¿Qué necesitas cotizar?"
       data-consult  → abre el mensaje de WhatsApp con ese texto
     ------------------------------------------------------------------------ */
  document.addEventListener('click', function (event) {
    var target = event.target;
    var el;

    el = target.closest('.nav-drop > button');
    if (el) { toggleDrop(el.parentNode.getAttribute('data-drop')); return; }

    el = target.closest('[data-quote]');
    if (el) { openQuote(); return; }

    el = target.closest('[data-consult]');
    if (el) {
      if (el.hasAttribute('data-close-menu')) { openDrop = ''; renderDrops(); }
      openMessage(el.getAttribute('data-consult'));
      return;
    }

    el = target.closest('.gallery-item');
    if (el) {
      var gallery = el.parentNode;
      var items = gallery.querySelectorAll('.gallery-item');
      openGallery(gallery, Array.prototype.indexOf.call(items, el));
      return;
    }

    if (target.closest('.filters .text-link') || target.closest('.empty .button')) { clearFilters(); }
  });
})();

/* ==========================================================================
   Costurama, interacciones del sitio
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
    'message-circle': '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>',
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'shirt': '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    'layers': '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'scissors': '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
    'machine': '<path d="M2 20h20"/><path d="M18 20V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4h14"/><path d="M5.5 10v3h3v-3"/><path d="M7 13v3.5"/><path d="M14 20v-3h4"/>',
    'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>'
  };

  function icon(name, size) {
    if (name === 'message-circle') {
      return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="currentColor" ' +
        'aria-hidden="true">' + ICONS[name] + '</svg>';
    }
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
  var reduceMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function setThemeColor(color) {
    if (themeMeta) { themeMeta.setAttribute('content', color); }
  }

  function openModal(title, insertAfter, onClose) {
    closeModal(true);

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

  function closeModal(immediate) {
    if (!currentModal) { return; }
    var state = currentModal;
    currentModal = null;
    document.removeEventListener('keydown', state.onKeydown);
    document.body.style.overflow = state.previousOverflow;
    if (state.previousFocus && state.previousFocus.focus) { state.previousFocus.focus(); }
    if (state.onClose) { state.onClose(); }
    if (immediate === true || reduceMotion) {
      state.backdrop.remove();
    } else {
      state.backdrop.classList.add('is-closing');
      window.setTimeout(function () {
        if (state.backdrop && state.backdrop.parentNode) {
          state.backdrop.remove();
        }
      }, 240);
    }
  }

  /* ------------------------------------------------------------------------
     4. MENÚ: submenús y menú del celular (apertura y contracción fluidas)
     ------------------------------------------------------------------------ */
  var openDrop = '';
  var mobileToggle = document.querySelector('.mobile-toggle');

  function animateMobileSubmenu(dropEl, isOpen) {
    if (Boolean(dropEl._wantOpen) === isOpen) { return; }
    dropEl._wantOpen = isOpen;
    window.clearTimeout(dropEl._closeTimer);

    if (reduceMotion) {
      dropEl.hidden = !isOpen;
      dropEl.style.cssText = '';
      return;
    }

    if (isOpen) {
      var startH = dropEl.hidden ? 0 : dropEl.offsetHeight;
      dropEl.hidden = false;
      dropEl.style.transition = 'none';
      dropEl.style.height = 'auto';
      dropEl.style.paddingTop = '';
      dropEl.style.paddingBottom = '';
      dropEl.style.marginTop = '';
      dropEl.style.borderColor = '';
      var targetH = dropEl.offsetHeight;

      dropEl.style.overflow = 'hidden';
      dropEl.style.height = startH + 'px';
      if (startH === 0) {
        dropEl.style.opacity = '0';
        dropEl.style.paddingTop = '0px';
        dropEl.style.paddingBottom = '0px';
        dropEl.style.marginTop = '0px';
        dropEl.style.borderColor = 'transparent';
      }
      void dropEl.offsetHeight;

      dropEl.style.transition =
        'height 0.26s cubic-bezier(0.22, 1, 0.36, 1), ' +
        'opacity 0.22s cubic-bezier(0.22, 1, 0.36, 1), ' +
        'padding 0.26s cubic-bezier(0.22, 1, 0.36, 1), ' +
        'margin-top 0.26s cubic-bezier(0.22, 1, 0.36, 1), ' +
        'border-color 0.22s ease';
      dropEl.style.height = targetH + 'px';
      dropEl.style.opacity = '1';
      dropEl.style.paddingTop = '';
      dropEl.style.paddingBottom = '';
      dropEl.style.marginTop = '';
      dropEl.style.borderColor = '';

      dropEl._closeTimer = window.setTimeout(function () {
        dropEl.style.height = '';
        dropEl.style.overflow = '';
        dropEl.style.transition = '';
      }, 270);
    } else {
      if (dropEl.hidden) { return; }
      var currentH = dropEl.offsetHeight;
      dropEl.style.transition = 'none';
      dropEl.style.overflow = 'hidden';
      dropEl.style.height = currentH + 'px';
      void dropEl.offsetHeight;

      dropEl.style.transition =
        'height 0.23s cubic-bezier(0.22, 1, 0.36, 1), ' +
        'opacity 0.19s cubic-bezier(0.22, 1, 0.36, 1), ' +
        'padding 0.23s cubic-bezier(0.22, 1, 0.36, 1), ' +
        'margin-top 0.23s cubic-bezier(0.22, 1, 0.36, 1), ' +
        'border-color 0.19s ease';
      dropEl.style.height = '0px';
      dropEl.style.opacity = '0';
      dropEl.style.paddingTop = '0px';
      dropEl.style.paddingBottom = '0px';
      dropEl.style.marginTop = '0px';
      dropEl.style.borderColor = 'transparent';

      dropEl._closeTimer = window.setTimeout(function () {
        dropEl.hidden = true;
        dropEl.style.cssText = '';
      }, 240);
    }
  }

  function animateDesktopSubmenu(dropEl, isOpen) {
    window.clearTimeout(dropEl._closeTimer);
    if (reduceMotion) {
      dropEl.classList.toggle('is-open', isOpen);
      dropEl.hidden = !isOpen;
      return;
    }

    if (isOpen) {
      if (dropEl.hidden) {
        dropEl.hidden = false;
        dropEl.classList.remove('is-open');
        void dropEl.offsetWidth;
      }
      dropEl.classList.add('is-open');
    } else if (!dropEl.hidden) {
      dropEl.classList.remove('is-open');
      dropEl._closeTimer = window.setTimeout(function () {
        if (!dropEl.classList.contains('is-open')) {
          dropEl.hidden = true;
        }
      }, 245);
    }
  }

  // Muestra o contrae con fluidez los submenús (en escritorio y en celular).
  function renderDrops() {
    var drops = document.querySelectorAll('.nav-drop');
    for (var i = 0; i < drops.length; i++) {
      var isOpen = drops[i].getAttribute('data-drop') === openDrop;
      var btn = drops[i].querySelector('button');
      var dropEl = drops[i].querySelector('.dropdown');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (drops[i].closest('.mobile-nav')) {
        animateMobileSubmenu(dropEl, isOpen);
      } else {
        animateDesktopSubmenu(dropEl, isOpen);
      }
    }
  }

  function toggleDrop(name) {
    openDrop = (openDrop === name) ? '' : name;
    renderDrops();
  }

  function setToggleState(isOpen) {
    if (!mobileToggle) { return; }
    mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    mobileToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  }

  function openMobileMenu() {
    openDrop = '';
    var modal = openModal('¿Qué necesitas?', document.querySelector('.navbar'), function () {
      openDrop = '';
      setToggleState(false);
    });
    var nav = document.createElement('nav');
    nav.className = 'mobile-nav';
    nav.setAttribute('aria-label', 'Navegación móvil');
    nav.innerHTML = document.querySelector('.desktop-nav').innerHTML;
    var mobileDrops = nav.querySelectorAll('.dropdown');
    for (var m = 0; m < mobileDrops.length; m++) {
      mobileDrops[m].hidden = true;
      mobileDrops[m].classList.remove('is-open');
      mobileDrops[m].style.cssText = '';
      mobileDrops[m]._wantOpen = false;
    }
    modal.appendChild(nav);
    setToggleState(true);
    renderDrops();
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && openDrop && !currentModal) {
      openDrop = '';
      renderDrops();
    }
  });

  if (mobileToggle) {
    mobileToggle.addEventListener('click', function () {
      if (currentModal) { closeModal(); } else { openMobileMenu(); }
    });
  }

  /* ------------------------------------------------------------------------
     5. COTIZACIÓN PASO A PASO (una pregunta por pantalla)
     Se usa en la ventana "Cotizar" y dentro de cada página de servicio.
     ------------------------------------------------------------------------ */
  var QUOTE_SERVICES = {
    empresariales: {
      label: 'Uniformes empresariales',
      steps: [
        { key: 'Prendas', q: '¿Qué prendas necesitas?', options: ['Camisas', 'Camisas y pantalones', 'Uniforme completo', 'Aún por definir'] },
        { key: 'Cantidad', q: '¿Cuántos uniformes, más o menos?', options: ['Menos de 10', 'De 10 a 50', 'Más de 50', 'Aún no sé'] },
        { key: 'Logo', q: '¿Llevan logo bordado?', options: ['Sí, con logo bordado', 'No', 'Por definir'] },
        { key: 'Fecha', q: '¿Para cuándo los necesitas?', type: 'date', label: 'Fecha de entrega' }
      ]
    },
    escolares: {
      label: 'Uniformes escolares',
      steps: [
        { key: 'Para', q: '¿Para quién son?', options: ['Un estudiante', 'Varios estudiantes', 'Un centro educativo'] },
        { key: 'Prendas', q: '¿Qué prendas necesitas?', options: ['Camisa o blusa', 'Pantalón o falda', 'Uniforme completo'] },
        { key: 'Fecha', q: '¿Para cuándo los necesitas?', type: 'date', label: 'Fecha de entrega' }
      ]
    },
    medica: {
      label: 'Ropa médica',
      steps: [
        { key: 'Prenda', q: '¿Qué prenda necesitas?', options: ['Scrubs (conjunto)', 'Filipina', 'Gabacha', 'Varias prendas'] },
        { key: 'Cantidad', q: '¿Para cuántas personas?', options: ['Solo para mí', 'De 2 a 10', 'Más de 10'] },
        { key: 'Logo', q: '¿Llevan logo bordado?', options: ['Sí, con logo bordado', 'No', 'Por definir'] }
      ]
    },
    medida: {
      label: 'Prenda a la medida',
      steps: [
        { key: 'Prenda', q: '¿Qué prenda tienes en mente?', options: ['Camisa', 'Pantalón', 'Vestido o falda', 'Otra prenda'] },
        { key: 'Fecha', q: '¿Para cuándo la necesitas?', type: 'date', label: 'Fecha de entrega' }
      ]
    },
    arreglo: {
      label: 'Arreglo de ropa',
      notes: 'Ej.: subir 3 cm el ruedo de un pantalón',
      steps: [
        { key: 'Arreglo', q: '¿Qué arreglo necesitas?', options: ['Ruedo o basta', 'Cambio de zíper', 'Entalle o ajuste', 'Botones o remiendo', 'Otro arreglo'] },
        { key: 'Prendas', q: '¿Cuántas prendas son?', options: ['Una prenda', 'De 2 a 5', 'Más de 5'] }
      ]
    },
    tecnico: {
      label: 'Reparación de máquina',
      notes: 'Marca y modelo, lo que notas al coser…',
      steps: [
        { key: 'Máquina', q: '¿Qué tipo de máquina es?', options: ['Doméstica', 'Industrial recta', 'Overlock', 'Otra'] },
        { key: 'Falla', q: '¿Qué le pasa?', options: ['Salta puntadas o rompe el hilo', 'Hace ruido o se traba', 'No enciende o no avanza', 'Solo necesita mantenimiento'] }
      ]
    },
    restauracion: {
      label: 'Restauración de máquina',
      notes: 'Marca, modelo, si tiene óxido o le faltan piezas…',
      steps: [
        { key: 'Máquina', q: '¿Qué máquina quieres restaurar?', options: ['Antigua o de pedal', 'Doméstica', 'Industrial'] },
        { key: 'Estado', q: '¿En qué estado está?', options: ['Funciona, pero necesita ajuste', 'No funciona', 'Oxidada o con piezas faltantes', 'No estoy seguro'] }
      ]
    }
  };
  var QUOTE_ORDER = ['empresariales', 'escolares', 'medica', 'medida', 'arreglo', 'tecnico', 'restauracion'];

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function formatDate(value) {
    var parts = String(value).split('-');
    return parts.length === 3 ? parts[2] + '/' + parts[1] + '/' + parts[0] : value;
  }

  /* Dibuja el asistente dentro de "root".
     options.service   → servicio fijo (en páginas de servicio se omite la primera pregunta)
     options.titleEl   → elemento donde va la pregunta (el título de la ventana)
     options.onSubmit  → recibe el mensaje armado */
  function mountQuoteWizard(root, options) {
    var fixedService = options.service && QUOTE_SERVICES[options.service] ? options.service : '';
    var state = { service: fixedService, answers: {}, step: 0, name: '', notes: '' };
    var uid = 'qw' + Math.random().toString(36).slice(2, 8);

    root.classList.add('qw');
    root.innerHTML =
      (options.titleEl ? '' : '<h3 class="qw-question" id="' + uid + '-q"></h3>') +
      '<div class="qw-progress"><span></span><p class="qw-sr" aria-live="polite"></p></div>' +
      '<div class="qw-body"></div>' +
      '<div class="qw-summary" hidden><p class="eyebrow">Tu cotización</p><dl></dl></div>' +
      '<button class="qw-back" type="button" hidden>' + icon('arrow-right', 15) + ' Atrás</button>';

    var titleEl = options.titleEl || root.querySelector('.qw-question');
    var bar = root.querySelector('.qw-progress > span');
    var srStep = root.querySelector('.qw-sr');
    var body = root.querySelector('.qw-body');
    var summary = root.querySelector('.qw-summary');
    var summaryList = summary.querySelector('dl');
    var backBtn = root.querySelector('.qw-back');

    // Lista de pasos según el servicio elegido
    function stepList() {
      var list = [];
      if (!fixedService) { list.push({ kind: 'service' }); }
      if (state.service) {
        var steps = QUOTE_SERVICES[state.service].steps;
        for (var i = 0; i < steps.length; i++) { list.push({ kind: 'question', def: steps[i] }); }
        list.push({ kind: 'final' });
      }
      return list;
    }

    function renderSummary() {
      var rows = '';
      if (state.service && !fixedService) {
        rows += '<div><dt>Servicio</dt><dd>' + escapeHtml(QUOTE_SERVICES[state.service].label) + '</dd></div>';
      }
      if (state.service) {
        var steps = QUOTE_SERVICES[state.service].steps;
        for (var i = 0; i < steps.length; i++) {
          var value = state.answers[steps[i].key];
          if (value) {
            rows += '<div><dt>' + escapeHtml(steps[i].label || steps[i].key) + '</dt><dd>' + escapeHtml(value) + '</dd></div>';
          }
        }
      }
      summaryList.innerHTML = rows;
      summary.hidden = rows === '';
    }

    function optionList(values, selected) {
      var html = '<ul class="qw-options">';
      for (var i = 0; i < values.length; i++) {
        var isSel = values[i] === selected;
        html += '<li><button type="button" aria-pressed="' + isSel + '" data-value="' + escapeHtml(values[i]) + '">' +
          '<span>' + escapeHtml(values[i]) + '</span>' + (isSel ? icon('check', 18) : '') + '</button></li>';
      }
      return html + '</ul>';
    }

    function go(step) {
      state.step = step;
      render();
    }

    function next() { go(state.step + 1); }

    function render() {
      var list = stepList();
      var current = list[state.step];
      var totalSteps = fixedService || state.service ? list.length : QUOTE_SERVICES.empresariales.steps.length + 2;

      bar.style.width = Math.round(((state.step + 1) / totalSteps) * 100) + '%';
      srStep.textContent = 'Paso ' + (state.step + 1) + ' de ' + totalSteps;
      backBtn.hidden = state.step === 0;
      renderSummary();

      var html = '';
      if (current.kind === 'service') {
        titleEl.textContent = '¿Qué necesitas cotizar?';
        var labels = [];
        for (var i = 0; i < QUOTE_ORDER.length; i++) { labels.push(QUOTE_SERVICES[QUOTE_ORDER[i]].label); }
        html = optionList(labels, state.service ? QUOTE_SERVICES[state.service].label : '');
      } else if (current.kind === 'question' && current.def.type === 'date') {
        titleEl.textContent = current.def.q;
        var saved = state.answers[current.def.key + '__raw'] || '';
        html = '<form class="qw-form" novalidate>' +
          '<label class="qw-field"><span>' + escapeHtml(current.def.label) + ' <em>(opcional)</em></span>' +
          '<input type="date" name="fecha" value="' + escapeHtml(saved) + '"></label>' +
          '<button class="button primary qw-submit" type="submit">Continuar</button>' +
          '<button class="qw-skip" type="button">Aún no tengo fecha</button></form>';
      } else if (current.kind === 'question') {
        titleEl.textContent = current.def.q;
        html = optionList(current.def.options, state.answers[current.def.key] || '');
      } else {
        titleEl.textContent = '¿A nombre de quién?';
        var notesHint = QUOTE_SERVICES[state.service].notes || 'Colores, telas, tallas, una idea que tengas…';
        html = '<form class="qw-form">' +
          '<label class="qw-field"><span>Nombre</span>' +
          '<input name="nombre" autocomplete="name" required placeholder="Tu nombre" value="' + escapeHtml(state.name) + '"></label>' +
          '<label class="qw-field"><span>¿Algo más que debamos saber? <em>(opcional)</em></span>' +
          '<textarea name="notas" rows="2" placeholder="' + escapeHtml(notesHint) + '">' + escapeHtml(state.notes) + '</textarea></label>' +
          '<button class="button whatsapp qw-submit" type="submit">' + icon('message-circle', 18) + ' Enviar por WhatsApp</button>' +
          '<p class="qw-note">Te respondemos con el precio y el tiempo de entrega. Si tienes fotos, puedes enviarlas en el chat.</p></form>';
      }

      body.innerHTML = '<div class="qw-step">' + html + '</div>';
      bindStep(current);
    }

    function bindStep(current) {
      var buttons = body.querySelectorAll('.qw-options button');
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener('click', function () {
          var value = this.getAttribute('data-value');
          if (current.kind === 'service') {
            var key = '';
            for (var k = 0; k < QUOTE_ORDER.length; k++) {
              if (QUOTE_SERVICES[QUOTE_ORDER[k]].label === value) { key = QUOTE_ORDER[k]; }
            }
            if (key !== state.service) { state.answers = {}; }
            state.service = key;
          } else {
            state.answers[current.def.key] = value;
          }
          next();
        });
      }

      var form = body.querySelector('.qw-form');
      if (!form) { return; }

      if (current.kind === 'question') {
        var dateInput = form.querySelector('input[type="date"]');
        form.addEventListener('submit', function (ev) {
          ev.preventDefault();
          state.answers[current.def.key + '__raw'] = dateInput.value;
          state.answers[current.def.key] = dateInput.value ? formatDate(dateInput.value) : 'Por definir';
          next();
        });
        form.querySelector('.qw-skip').addEventListener('click', function () {
          state.answers[current.def.key + '__raw'] = '';
          state.answers[current.def.key] = 'Por definir';
          next();
        });
        return;
      }

      var nameInput = form.querySelector('[name="nombre"]');
      var notesInput = form.querySelector('[name="notas"]');
      nameInput.addEventListener('input', function () { state.name = nameInput.value; });
      notesInput.addEventListener('input', function () { state.notes = notesInput.value; });
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        if (!nameInput.value.trim()) {
          nameInput.classList.add('is-invalid');
          nameInput.focus();
          return;
        }
        var service = QUOTE_SERVICES[state.service];
        var lines = ['Hola, Costurama. Me gustaría cotizar: ' + service.label.toLowerCase() + '.'];
        for (var i = 0; i < service.steps.length; i++) {
          var value = state.answers[service.steps[i].key];
          if (value) { lines.push((service.steps[i].label || service.steps[i].key) + ': ' + value); }
        }
        lines.push('Nombre: ' + nameInput.value.trim());
        if (notesInput.value.trim()) { lines.push('Detalles: ' + notesInput.value.trim()); }
        options.onSubmit(lines.join('\n'));
      });
      nameInput.addEventListener('input', function () { nameInput.classList.remove('is-invalid'); });
    }

    backBtn.addEventListener('click', function () {
      if (state.step > 0) { go(state.step - 1); }
    });

    render();
  }

  function openQuote() {
    var modal = openModal('¿Qué necesitas cotizar?');
    modal.classList.add('quote-sheet');
    modal.parentNode.classList.add('is-sheet');
    modal.insertAdjacentHTML('afterbegin', '<span class="sheet-handle" aria-hidden="true"></span>');
    var holder = document.createElement('div');
    modal.appendChild(holder);
    mountQuoteWizard(holder, {
      titleEl: modal.querySelector('h2'),
      onSubmit: function (message) {
        closeModal(!WHATSAPP_NUMBER);
        openMessage(message);
      }
    });
  }

  // Formularios de cotización de cada página → asistente paso a paso
  var pageQuoteForms = document.querySelectorAll('form.quote-form[data-service]');
  for (var qf = 0; qf < pageQuoteForms.length; qf++) {
    (function (form) {
      var holder = document.createElement('div');
      holder.className = 'qw-inline';
      form.parentNode.replaceChild(holder, form);
      mountQuoteWizard(holder, {
        service: form.getAttribute('data-service'),
        onSubmit: function (message) { openMessage(message); }
      });
    })(pageQuoteForms[qf]);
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
     Arma el mensaje estructurado y abre la conversación directa en WhatsApp.
     ------------------------------------------------------------------------ */
  document.addEventListener('submit', function (event) {
    var form = event.target.closest('.quote-form');
    if (!form) { return; }
    event.preventDefault();

    var lines = [];
    new FormData(form).forEach(function (value, name) {
      if (name !== 'Foto' && String(value).trim() !== '') {
        lines.push(name + ': ' + String(value).trim());
      }
    });
    var INTROS = {
      technical: 'Necesito servicio técnico para mi máquina.',
      restoration: 'Me interesa restaurar una máquina de coser.',
      repair: 'Necesito una reparación o ajuste de ropa.'
    };
    var intro = INTROS[form.getAttribute('data-form')] || 'Me gustaría cotizar.';
    openMessage('Hola, Costurama. ' + intro + '\n' + lines.join('\n'));
  });

  /* ------------------------------------------------------------------------
     8. GALERÍA DE REFERENCIAS (deslizamiento fluido en celular y escritorio)
     ------------------------------------------------------------------------ */
  function openGallery(gallery, startIndex) {
    var items = gallery.querySelectorAll('.gallery-item');
    var total = items.length;
    var index = startIndex;
    var onKey = null;
    var currentMedia = null;

    var modal = openModal(gallery.getAttribute('data-category') || 'Galería de trabajos', null, function () {
      if (onKey) { document.removeEventListener('keydown', onKey); }
      var playing = modal.querySelectorAll('video');
      for (var v = 0; v < playing.length; v++) { playing[v].pause(); }
      setThemeColor('#fcfbf9');
      window.setTimeout(function () {
        if (!document.querySelector('.modal-backdrop.is-lightbox:not(.is-closing)')) {
          document.documentElement.classList.remove('has-lightbox');
        }
      }, reduceMotion ? 0 : 190);
    });
    modal.classList.add('lightbox');
    modal.parentNode.classList.add('is-lightbox');
    document.documentElement.classList.add('has-lightbox');
    setThemeColor('#141413');
    modal.insertAdjacentHTML('beforeend',
      '<figure class="lightbox-figure"></figure>' +
      (total > 1
        ? '<button class="lightbox-nav prev" type="button" aria-label="Foto anterior">' + icon('chevron-left', 24) + '</button>' +
          '<button class="lightbox-nav next" type="button" aria-label="Foto siguiente">' + icon('chevron-right', 24) + '</button>'
        : ''));

    var figure = modal.querySelector('.lightbox-figure');

    function preloadNeighbor(i) {
      var neighbor = items[(i + total) % total];
      if (!neighbor || neighbor.hasAttribute('data-video')) { return; }
      var img = neighbor.querySelector('img');
      if (img && img.getAttribute('src')) {
        var pre = new Image();
        pre.src = img.getAttribute('src');
      }
    }

    function createMediaNode(item) {
      var thumb = item.querySelector('img');
      var videoSrc = item.getAttribute('data-video');
      var media;
      if (videoSrc) {
        media = document.createElement('video');
        media.src = videoSrc;
        media.controls = true;
        media.playsInline = true;
        media.autoplay = true;
        media.preload = 'metadata';
        if (thumb) { media.poster = thumb.getAttribute('src'); }
        media.setAttribute('aria-label', thumb ? thumb.getAttribute('alt') : 'Video del taller');
      } else {
        media = document.createElement('img');
        media.decoding = 'async';
        media.src = thumb.getAttribute('src');
        media.alt = thumb.getAttribute('alt') || 'Trabajo hecho en Costurama';
      }
      media.className = 'lightbox-media';
      return media;
    }

    function show(i, direction) {
      index = (i + total) % total;
      var nextMedia = createMediaNode(items[index]);
      var oldLeaving = figure.querySelectorAll('.is-leaving');
      for (var k = 0; k < oldLeaving.length; k++) { oldLeaving[k].remove(); }

      if (direction && !reduceMotion && currentMedia) {
        var outgoing = currentMedia;
        if (outgoing.tagName === 'VIDEO') { outgoing.pause(); }
        outgoing.classList.remove('is-dragging');
        outgoing.classList.add('is-leaving');
        void outgoing.offsetWidth;
        outgoing.style.opacity = '0';
        outgoing.style.transform = 'translate3d(' + (-direction * 56) + 'px, 0, 0) scale(0.985)';
        window.setTimeout(function () {
          if (outgoing.parentNode) { outgoing.remove(); }
        }, 290);

        nextMedia.style.transition = 'none';
        nextMedia.style.opacity = '0';
        nextMedia.style.transform = 'translate3d(' + (direction * 56) + 'px, 0, 0) scale(0.985)';
        figure.appendChild(nextMedia);
        void nextMedia.offsetWidth;
        nextMedia.style.transition = '';
        nextMedia.style.opacity = '1';
        nextMedia.style.transform = 'translate3d(0, 0, 0) scale(1)';
      } else {
        figure.textContent = '';
        figure.appendChild(nextMedia);
      }

      currentMedia = nextMedia;
      if (total > 1) {
        preloadNeighbor(index + 1);
        preloadNeighbor(index - 1);
      }
    }
    show(index, 0);

    if (total > 1) {
      modal.querySelector('.lightbox-nav.prev').addEventListener('click', function (event) {
        event.stopPropagation();
        show(index - 1, -1);
      });
      modal.querySelector('.lightbox-nav.next').addEventListener('click', function (event) {
        event.stopPropagation();
        show(index + 1, 1);
      });

      onKey = function (event) {
        if (event.key === 'ArrowLeft') { show(index - 1, -1); }
        if (event.key === 'ArrowRight') { show(index + 1, 1); }
      };
      document.addEventListener('keydown', onKey);

      // Deslizar con seguimiento sutil del dedo en celular.
      var startX = null;
      var startY = null;
      var axis = null;
      var lastDx = 0;

      modal.addEventListener('touchstart', function (event) {
        if (event.target.tagName === 'VIDEO' || event.touches.length !== 1) {
          startX = null;
          return;
        }
        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
        axis = null;
        lastDx = 0;
      }, { passive: true });

      modal.addEventListener('touchmove', function (event) {
        if (startX === null || !currentMedia || reduceMotion) { return; }
        var dx = event.touches[0].clientX - startX;
        var dy = event.touches[0].clientY - startY;
        if (!axis) {
          if (Math.abs(dx) < 6 && Math.abs(dy) < 6) { return; }
          axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
        }
        if (axis !== 'x') { return; }
        lastDx = dx;
        currentMedia.classList.add('is-dragging');
        var shift = dx * 0.44;
        var fade = Math.max(0.72, 1 - Math.abs(dx) / 520);
        currentMedia.style.transform = 'translate3d(' + shift.toFixed(1) + 'px, 0, 0)';
        currentMedia.style.opacity = String(fade);
      }, { passive: true });

      function finishTouch() {
        if (startX === null) { return; }
        startX = null;
        if (axis === 'x' && currentMedia) {
          if (Math.abs(lastDx) > 42) {
            show(index + (lastDx < 0 ? 1 : -1), lastDx < 0 ? 1 : -1);
          } else {
            currentMedia.classList.remove('is-dragging');
            currentMedia.style.transform = 'translate3d(0, 0, 0)';
            currentMedia.style.opacity = '1';
          }
        }
        axis = null;
        lastDx = 0;
      }

      modal.addEventListener('touchend', finishTouch, { passive: true });
      modal.addEventListener('touchcancel', finishTouch, { passive: true });
    }

    // Clic en el espacio vacío alrededor de la foto: cierra el visor.
    modal.addEventListener('click', function (event) {
      if (event.target === modal || event.target.classList.contains('lightbox-figure')) { closeModal(); }
    });
  }

  /* ------------------------------------------------------------------------
     9. COMPARADOR ANTES / DESPUÉS
     ------------------------------------------------------------------------ */
  var compares = document.querySelectorAll('.compare');
  for (var cmp = 0; cmp < compares.length; cmp++) {
    (function (box) {
      var range = box.querySelector('input[type="range"]');
      if (!range) { return; }
      function update() { box.style.setProperty('--pos', range.value + '%'); }
      range.addEventListener('input', update);
      update();
    })(compares[cmp]);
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
     12B. CARRUSEL MÓVIL FLUIDO ("¿Qué necesitas hoy?")
     Sincroniza la tarjeta activa y los indicadores al deslizar en celular.
     ------------------------------------------------------------------------ */
  var pathGrid = document.querySelector('.path-grid');
  var pathDots = document.querySelectorAll('.path-dot');
  if (pathGrid && pathDots.length) {
    // Carrusel en bucle: copias de las tarjetas a cada lado. Al terminar de
    // deslizar sobre una copia, se salta sin animación a la tarjeta real
    // equivalente, así después de la última sigue la primera (y viceversa).
    var realCards = Array.prototype.slice.call(pathGrid.children);
    var total = realCards.length;

    function makeClone(card) {
      var clone = card.cloneNode(true);
      clone.classList.add('path-clone');
      clone.setAttribute('aria-hidden', 'true');
      clone.setAttribute('tabindex', '-1');
      return clone;
    }

    var before = document.createDocumentFragment();
    var after = document.createDocumentFragment();
    for (var k = 0; k < total; k++) {
      before.appendChild(makeClone(realCards[k]));
      after.appendChild(makeClone(realCards[k]));
    }
    pathGrid.insertBefore(before, pathGrid.firstChild);
    pathGrid.appendChild(after);

    var pathCards = pathGrid.children; // copias + reales + copias
    var activeIndex = total;
    var rafPending = false;
    var settleTimer = null;

    pathGrid.classList.add('is-carousel');

    function isMobileCarousel() {
      return window.innerWidth <= 760;
    }

    function snapTargetFor(index) {
      var card = pathCards[index];
      if (!card) { return 0; }
      return Math.max(0, card.offsetLeft - (pathGrid.clientWidth - card.offsetWidth) / 2);
    }

    function applySlideState(index) {
      activeIndex = index;
      var real = ((index % total) + total) % total;
      for (var i = 0; i < pathCards.length; i++) {
        pathCards[i].classList.toggle('is-active', i === index);
      }
      for (var j = 0; j < pathDots.length; j++) {
        var current = (j === real);
        pathDots[j].classList.toggle('is-active', current);
        pathDots[j].setAttribute('aria-selected', current ? 'true' : 'false');
      }
    }

    function nearestIndex() {
      var currentLeft = pathGrid.scrollLeft;
      var best = activeIndex;
      var bestDist = Infinity;
      for (var i = 0; i < pathCards.length; i++) {
        var dist = Math.abs(currentLeft - snapTargetFor(i));
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      }
      return best;
    }

    function jumpTo(index) {
      // Salto instantáneo, sin animación ni snap intermedio
      pathGrid.style.scrollSnapType = 'none';
      pathGrid.style.scrollBehavior = 'auto';
      pathGrid.scrollLeft = snapTargetFor(index);
      applySlideState(index);
      void pathGrid.offsetWidth;
      pathGrid.style.scrollSnapType = '';
      pathGrid.style.scrollBehavior = '';
    }

    function syncCarouselState() {
      if (!isMobileCarousel()) { return; }
      var best = nearestIndex();
      if (best !== activeIndex) { applySlideState(best); }
    }

    function settleLoop() {
      endProgrammatic();
      if (!isMobileCarousel()) { return; }
      var best = nearestIndex();
      if (best < total) {
        jumpTo(best + total);
      } else if (best >= total * 2) {
        jumpTo(best - total);
      } else if (best !== activeIndex) {
        applySlideState(best);
      }
    }

    // Durante un desplazamiento programado (puntos o toque en tarjeta lateral)
    // se pausa el snap: algunos navegadores lo cancelan a medio camino.
    var programmatic = false;
    function scrollToSlide(index) {
      programmatic = true;
      pathGrid.style.scrollSnapType = 'none';
      pathGrid.scrollTo({ left: snapTargetFor(index), behavior: 'smooth' });
    }

    function endProgrammatic() {
      if (!programmatic) { return; }
      programmatic = false;
      pathGrid.style.scrollSnapType = '';
    }

    function resetToReal() {
      if (isMobileCarousel()) {
        jumpTo(total + (((activeIndex % total) + total) % total));
      } else {
        applySlideState(total);
      }
    }

    applySlideState(total);
    resetToReal();
    window.addEventListener('load', resetToReal);

    var lastMobile = isMobileCarousel();
    window.addEventListener('resize', function () {
      var nowMobile = isMobileCarousel();
      if (nowMobile !== lastMobile || nowMobile) {
        lastMobile = nowMobile;
        resetToReal();
      }
    });

    pathGrid.addEventListener('scroll', function () {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(function () {
          rafPending = false;
          syncCarouselState();
        });
      }
      // Respaldo para navegadores sin evento scrollend
      if (settleTimer) { window.clearTimeout(settleTimer); }
      settleTimer = window.setTimeout(settleLoop, 160);
    }, { passive: true });
    pathGrid.addEventListener('scrollend', function () {
      if (settleTimer) { window.clearTimeout(settleTimer); }
      settleLoop();
    }, { passive: true });

    for (var d = 0; d < pathDots.length; d++) {
      pathDots[d].addEventListener('click', function () {
        var target = total + (Number(this.getAttribute('data-slide')) || 0);
        scrollToSlide(target);
      });
    }

    for (var c = 0; c < pathCards.length; c++) {
      (function (idx) {
        pathCards[idx].addEventListener('click', function (ev) {
          if (isMobileCarousel() && idx !== activeIndex) {
            ev.preventDefault();
            scrollToSlide(idx);
          }
        });
      })(c);
    }
  }

  /* ------------------------------------------------------------------------
     12C. RESPUESTA TÁCTIL FLUIDA EN BOTONES E INTERACCIONES
     Garantiza una compresión sutil y perceptible incluso en toques rápidos,
     cancelándose de inmediato si el usuario desliza la pantalla.
     ------------------------------------------------------------------------ */
  var PRESS_SELECTOR = '.button, .floating-whatsapp, .text-link, a.bento-card, a.path-card, ' +
    '.service-card, .machine-card, .gallery-item, .quote-choices button, .faq summary, ' +
    '.nav-drop > button, .dropdown a, .dropdown > button, .desktop-nav > a:not(.button), ' +
    '.mobile-nav > a:not(.button), .mobile-toggle, .close, .lightbox-nav, .thumbnails button, ' +
    '.path-dot, .modal-form-link';
  var activePress = null;

  function clearPressed(immediate) {
    if (!activePress) { return; }
    var item = activePress;
    activePress = null;
    if (immediate) {
      window.clearTimeout(item.timer);
      item.el.classList.remove('is-pressed');
      return;
    }
    var elapsed = Date.now() - item.start;
    var wait = Math.max(0, 140 - elapsed);
    item.timer = window.setTimeout(function () {
      item.el.classList.remove('is-pressed');
    }, wait);
  }

  if (!reduceMotion && window.PointerEvent) {
    document.addEventListener('pointerdown', function (ev) {
      if (ev.button && ev.button !== 0) { return; }
      var el = ev.target && ev.target.closest ? ev.target.closest(PRESS_SELECTOR) : null;
      if (!el || el.disabled) { return; }
      if (activePress && activePress.el !== el) { clearPressed(true); }
      el.classList.add('is-pressed');
      activePress = { el: el, x: ev.clientX, y: ev.clientY, start: Date.now(), timer: 0 };
    }, { passive: true });

    document.addEventListener('pointermove', function (ev) {
      if (!activePress) { return; }
      if (Math.abs(ev.clientX - activePress.x) > 8 || Math.abs(ev.clientY - activePress.y) > 8) {
        clearPressed(true);
      }
    }, { passive: true });

    document.addEventListener('pointerup', function () { clearPressed(false); }, { passive: true });
    document.addEventListener('pointercancel', function () { clearPressed(true); }, { passive: true });
    window.addEventListener('pageshow', function () {
      var stuck = document.querySelectorAll('.is-pressed');
      for (var s = 0; s < stuck.length; s++) { stuck[s].classList.remove('is-pressed'); }
    });
  }

  /* ------------------------------------------------------------------------
     12D. ACORDEONES FAQ FLUIDOS + SCROLL SUTIL Y APARICIONES DE SECCIÓN
     ------------------------------------------------------------------------ */
  var faqItems = document.querySelectorAll('.faq details');
  for (var q = 0; q < faqItems.length; q++) {
    (function (details) {
      var summary = details.querySelector('summary');
      if (!summary) { return; }
      summary.addEventListener('click', function (ev) {
        if (reduceMotion) { return; }
        ev.preventDefault();
        window.clearTimeout(details._faqTimer);

        if (details.open && !details.classList.contains('is-closing')) {
          var startCloseH = details.offsetHeight;
          var endCloseH = summary.offsetHeight;
          details.classList.remove('is-opening');
          details.style.transition = 'none';
          details.style.overflow = 'hidden';
          details.style.height = startCloseH + 'px';
          void details.offsetHeight;

          details.classList.add('is-closing');
          details.style.transition = 'height 0.24s cubic-bezier(0.22, 1, 0.36, 1)';
          details.style.height = endCloseH + 'px';

          details._faqTimer = window.setTimeout(function () {
            details.open = false;
            details.classList.remove('is-closing');
            details.style.cssText = '';
          }, 250);
        } else {
          var startOpenH = details.offsetHeight || summary.offsetHeight;
          details.classList.remove('is-closing');
          details.classList.add('is-opening');
          details.open = true;
          details.style.transition = 'none';
          details.style.height = 'auto';
          var endOpenH = details.offsetHeight;

          details.style.overflow = 'hidden';
          details.style.height = startOpenH + 'px';
          void details.offsetHeight;

          details.classList.remove('is-opening');
          details.style.transition = 'height 0.26s cubic-bezier(0.22, 1, 0.36, 1)';
          details.style.height = endOpenH + 'px';

          details._faqTimer = window.setTimeout(function () {
            details.style.cssText = '';
          }, 270);
        }
      });
    })(faqItems[q]);
  }

  // Sombra sutil en la barra superior al desplazarse
  var navbarEl = document.querySelector('.navbar');
  function syncNavbarScroll() {
    if (!navbarEl) { return; }
    navbarEl.classList.toggle('is-scrolled', window.scrollY > 10);
  }
  syncNavbarScroll();
  window.addEventListener('scroll', syncNavbarScroll, { passive: true });

  // Scroll sutil y sedoso: suavizado ligero en rueda de ratón y anclas internas
  var wheelRaf = 0;
  var anchorRaf = 0;
  var wheelTargetY = 0;
  var wheelCurrentY = 0;
  var wheelLastTime = 0;

  function cancelSmoothScroll() {
    if (wheelRaf) {
      window.cancelAnimationFrame(wheelRaf);
      wheelRaf = 0;
    }
    if (anchorRaf) {
      window.cancelAnimationFrame(anchorRaf);
      anchorRaf = 0;
    }
  }

  function hasScrollableParent(node) {
    var cur = node && node.nodeType === 1 ? node : (node ? node.parentElement : null);
    while (cur && cur !== document.body && cur !== document.documentElement) {
      if (cur.tagName === 'TEXTAREA' || cur.tagName === 'SELECT') { return true; }
      var style = window.getComputedStyle(cur);
      var oy = style.overflowY;
      if ((oy === 'auto' || oy === 'scroll') && cur.scrollHeight > cur.clientHeight + 1) {
        return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  if (!reduceMotion) {
    document.documentElement.style.scrollBehavior = 'auto';
    var isCoarsePointer = Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

    if (!isCoarsePointer) {
      window.addEventListener('wheel', function (ev) {
        if (ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) { return; }
        if (currentModal || document.body.style.overflow === 'hidden') { return; }
        if (hasScrollableParent(ev.target)) { return; }

        // No interceptar trackpads (tienen deltaX o pasos finos continuos)
        if (Math.abs(ev.deltaX) > 0) {
          cancelSmoothScroll();
          return;
        }
        var deltaPx = ev.deltaY;
        if (ev.deltaMode === 1) {
          deltaPx = ev.deltaY * 36;
        } else if (ev.deltaMode === 2) {
          deltaPx = ev.deltaY * window.innerHeight * 0.85;
        } else if (Math.abs(deltaPx) < 42) {
          cancelSmoothScroll();
          return;
        }

        ev.preventDefault();
        if (anchorRaf) {
          window.cancelAnimationFrame(anchorRaf);
          anchorRaf = 0;
        }

        var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (!wheelRaf) {
          wheelCurrentY = window.scrollY;
          wheelTargetY = window.scrollY;
          wheelLastTime = performance.now();
        } else if (Math.abs(window.scrollY - wheelCurrentY) > 6) {
          wheelCurrentY = window.scrollY;
          wheelTargetY = window.scrollY;
        }

        wheelTargetY = Math.max(0, Math.min(maxScroll, wheelTargetY + deltaPx * 0.92));

        if (!wheelRaf) {
          wheelRaf = window.requestAnimationFrame(function stepWheel(now) {
            var dt = Math.min(0.05, Math.max(0.004, (now - wheelLastTime) / 1000));
            wheelLastTime = now;
            var factor = 1 - Math.pow(0.0005, dt);
            wheelCurrentY += (wheelTargetY - wheelCurrentY) * factor;

            if (Math.abs(wheelTargetY - wheelCurrentY) < 0.45) {
              window.scrollTo(0, Math.round(wheelTargetY));
              wheelRaf = 0;
              return;
            }
            window.scrollTo(0, wheelCurrentY);
            wheelRaf = window.requestAnimationFrame(stepWheel);
          });
        }
      }, { passive: false });

      window.addEventListener('keydown', function (ev) {
        if (/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(ev.key)) {
          cancelSmoothScroll();
        }
      }, { passive: true });
      window.addEventListener('mousedown', cancelSmoothScroll, { passive: true });
      window.addEventListener('touchstart', cancelSmoothScroll, { passive: true });
    }
  }

  function resolveSamePageTarget(link) {
    if (!link) { return null; }
    var rawHref = link.getAttribute('href') || '';
    if (!rawHref || rawHref === '#') { return null; }
    var hashIndex = rawHref.indexOf('#');
    if (hashIndex === -1) { return null; }
    var pathPart = rawHref.slice(0, hashIndex);
    var hash = rawHref.slice(hashIndex);
    if (hash.length < 2) { return null; }

    if (pathPart) {
      try {
        var targetUrl = new URL(rawHref, window.location.href);
        var currentPath = window.location.pathname.replace(/\/index\.html$/i, '/');
        var linkPath = targetUrl.pathname.replace(/\/index\.html$/i, '/');
        if (currentPath !== linkPath || targetUrl.origin !== window.location.origin) {
          return null;
        }
      } catch (e) {
        return null;
      }
    }
    var id = decodeURIComponent(hash.slice(1));
    return { element: document.getElementById(id), hash: hash };
  }

  var revealObserver = null;

  function triggerReveal(el) {
    if (!el || !el.classList.contains('will-reveal') || el.classList.contains('is-revealed')) { return; }
    if (revealObserver) { revealObserver.unobserve(el); }
    el.classList.add('is-revealed');
    var delayMs = parseFloat(el.style.transitionDelay || '0') * 1000;
    window.setTimeout(function () {
      el.classList.remove('will-reveal', 'is-revealed');
      el.style.transitionDelay = '';
    }, 460 + delayMs);
  }

  function smoothScrollToElement(targetEl, hash) {
    if (!targetEl) { return false; }
    cancelSmoothScroll();
    var margin = parseFloat(window.getComputedStyle(targetEl).scrollMarginTop) ||
      ((navbarEl ? navbarEl.offsetHeight : 84) + 8);
    var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    var startY = window.scrollY;
    var destY = Math.max(0, Math.min(maxScroll, targetEl.getBoundingClientRect().top + startY - margin));

    // Revela de inmediato los elementos de la sección destino al navegar por ancla
    var pendingReveals = document.querySelectorAll('.will-reveal');
    for (var p = 0; p < pendingReveals.length; p++) {
      var itemTop = pendingReveals[p].getBoundingClientRect().top + startY;
      if (itemTop <= destY + window.innerHeight) {
        triggerReveal(pendingReveals[p]);
      }
    }

    if (history.pushState && hash) {
      try { history.pushState(null, '', hash); } catch (e) {}
    }

    if (reduceMotion || Math.abs(destY - startY) < 2) {
      window.scrollTo(0, destY);
      return true;
    }

    var duration = Math.min(540, Math.max(300, Math.abs(destY - startY) * 0.25));
    var startTime = performance.now();

    anchorRaf = window.requestAnimationFrame(function stepAnchor(now) {
      var elapsed = Math.max(0, now - startTime);
      var t = Math.min(1, elapsed / duration);
      var eased = 1 - Math.pow(1 - t, 4);
      window.scrollTo(0, startY + (destY - startY) * eased);
      if (t < 1) {
        anchorRaf = window.requestAnimationFrame(stepAnchor);
      } else {
        anchorRaf = 0;
      }
    });
    return true;
  }

  // Aparición sutil tipo modal en bloques situados debajo de la vista inicial
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var revealSelector = '.section-heading, .bento-card, .business-photo, .business-copy, ' +
      '.gallery-title, .gallery-item, .trust > div, .closing, .includes > div, .process > div, ' +
      '.technical-grid article, .machine-card, .faq > details, .form-section > div, ' +
      '.form-section > form, .contact-whatsapp, .contact-details, .about-photos > *, ' +
      '.availability-notice, .path-header' +
      (window.innerWidth > 760 ? ', .path-grid > *' : '');

    var candidates = document.querySelectorAll(revealSelector);
    var viewportCutoff = window.innerHeight * 0.96;
    revealObserver = new IntersectionObserver(function (entries) {
      for (var r = 0; r < entries.length; r++) {
        if (entries[r].isIntersecting) {
          triggerReveal(entries[r].target);
        }
      }
    }, { rootMargin: '0px 0px 32px 0px', threshold: 0.04 });

    var lastParent = null;
    var siblingIdx = 0;
    for (var idx = 0; idx < candidates.length; idx++) {
      var item = candidates[idx];
      var rect = item.getBoundingClientRect();
      if (rect.top <= viewportCutoff) { continue; }
      if (item.parentNode !== lastParent) {
        lastParent = item.parentNode;
        siblingIdx = 0;
      } else {
        siblingIdx++;
      }
      var delay = Math.min(siblingIdx * 0.045, 0.18);
      if (delay > 0) {
        item.style.transitionDelay = delay.toFixed(3) + 's';
      }
      item.classList.add('will-reveal');
      revealObserver.observe(item);
    }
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

    el = target.closest('.dropdown a, .mobile-nav a');
    if (el) {
      openDrop = '';
      renderDrops();
      if (currentModal) { closeModal(); }
      var navAnchor = resolveSamePageTarget(el);
      if (navAnchor && navAnchor.element) {
        event.preventDefault();
        smoothScrollToElement(navAnchor.element, navAnchor.hash);
      }
      return;
    }

    if (openDrop && !target.closest('.nav-drop')) {
      openDrop = '';
      renderDrops();
    }

    el = target.closest('a[href*="#"]');
    if (el) {
      var pageAnchor = resolveSamePageTarget(el);
      if (pageAnchor && pageAnchor.element) {
        event.preventDefault();
        smoothScrollToElement(pageAnchor.element, pageAnchor.hash);
        return;
      }
    }

    el = target.closest('[data-quote]');
    if (el) { openQuote(); return; }

    el = target.closest('[data-consult]');
    if (el) {
      if (el.hasAttribute('data-close-menu')) { openDrop = ''; renderDrops(); }
      if (currentModal && WHATSAPP_NUMBER) { closeModal(); }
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

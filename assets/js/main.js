/**
 * Persianas Mateo · Reparaciones Valencia
 * Interactive Diagnostic & WhatsApp Message Builder (+34 602 03 80 41)
 */

(function () {
  const PHONE_NUMBER = '34602038041';

  const faultChips = document.querySelectorAll('.fault-chip');
  const barrioSelect = document.getElementById('barrio-select');
  const urgencyCheck = document.getElementById('urgency-check');
  const previewText = document.getElementById('wa-preview-text');
  const diagnosticLink = document.getElementById('diagnostic-wa-link');

  let currentFault = 'La cinta se ha roto o está deshilachada y el recogedor no enrolla';

  function buildWhatsAppMessage() {
    const barrio = barrioSelect ? barrioSelect.value : 'Valencia Capital';
    const isUrgent = urgencyCheck && urgencyCheck.checked;

    const urgencyPrefix = isUrgent ? '[URGENTE] ' : '';
    const message = `${urgencyPrefix}Hola Mateo, estoy en ${barrio}. ${currentFault}. Te mando foto para ver si puedes orientarme.`;

    if (previewText) {
      previewText.textContent = `"${message}"`;
    }

    if (diagnosticLink) {
      const encoded = encodeURIComponent(message);
      diagnosticLink.href = `https://wa.me/${PHONE_NUMBER}?text=${encoded}`;
    }
  }

  faultChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      faultChips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');

      const faultAttr = chip.getAttribute('data-fault');
      if (faultAttr) {
        currentFault = faultAttr;
        buildWhatsAppMessage();
      }
    });
  });

  if (barrioSelect) {
    barrioSelect.addEventListener('change', buildWhatsAppMessage);
  }

  if (urgencyCheck) {
    urgencyCheck.addEventListener('change', buildWhatsAppMessage);
  }

  // Smoothly update FAQ plus/minus indicator
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const icon = item.querySelector('.faq-item__icon');
    const updateIcon = () => {
      if (icon) {
        icon.textContent = item.open ? '−' : '+';
      }
    };
    updateIcon();
    item.addEventListener('toggle', updateIcon);
  });

  buildWhatsAppMessage();
})();

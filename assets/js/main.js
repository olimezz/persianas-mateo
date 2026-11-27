/**
 * Persianas Mateo · Reparaciones Valencia
 * 1. Interactive Realistic Shutter Simulator (Antes: Rota / Después: Reparada)
 * 2. Quick Diagnostic & WhatsApp Message Builder (+34 602 03 80 41)
 */

(function () {
  const PHONE_NUMBER = '34602038041';

  /* ==========================================================================
     1. INTERACTIVE REALISTIC ROLLER SHUTTER SIMULATOR (ANTES / DESPUÉS)
     ========================================================================== */
  const valenciaWindow = document.getElementById('valencia-window');
  const shutterCurtain = document.getElementById('shutter-curtain');
  const roomDarkness = document.getElementById('room-darkness');
  const tabBroken = document.getElementById('tab-broken');
  const tabRepaired = document.getElementById('tab-repaired');
  const statusBox = document.getElementById('sim-status-box');
  const statusBadge = document.getElementById('sim-status-badge');
  const statusTitle = document.getElementById('sim-status-title');
  const statusDesc = document.getElementById('sim-status-desc');
  const cajonLabel = document.getElementById('cajon-label');
  const recogedorLabel = document.getElementById('recogedor-label');
  const sillHint = document.getElementById('window-sill-hint');

  const btnTryBroken = document.getElementById('btn-try-broken');
  const btnFixNow = document.getElementById('btn-fix-now');
  const shutterSlider = document.getElementById('shutter-slider');
  const shutterPctLabel = document.getElementById('shutter-pct-label');
  const presetBtns = document.querySelectorAll('.sim-preset-btn');
  const strapRibbon = document.getElementById('strap-ribbon');
  const strapRecogedor = document.getElementById('strap-recogedor');

  let simulatorMode = 'broken'; // 'broken' | 'repaired'

  function updateShutterPosition(closePercentage) {
    const clamped = Math.max(0, Math.min(100, Number(closePercentage)));
    if (shutterCurtain) {
      shutterCurtain.style.setProperty('--shutter-close', `${clamped}%`);
    }
    if (roomDarkness) {
      const darkFactor = (clamped / 100) * 0.65;
      roomDarkness.style.setProperty('--darkness-opacity', darkFactor.toFixed(2));
    }
    if (shutterSlider) {
      shutterSlider.value = String(clamped);
    }
    if (shutterPctLabel) {
      const openPct = 100 - clamped;
      if (openPct >= 85) {
        shutterPctLabel.textContent = `Abierta al ${openPct}% · Sol de Valencia`;
      } else if (openPct >= 40) {
        shutterPctLabel.textContent = `Abierta al ${openPct}% · Media luz`;
      } else if (openPct > 5) {
        shutterPctLabel.textContent = `Ranura de ventilación (${openPct}%)`;
      } else {
        shutterPctLabel.textContent = `Cerrada completa (Aislamiento total)`;
      }
    }
  }

  function setSimulatorMode(mode) {
    simulatorMode = mode;

    if (mode === 'broken') {
      if (valenciaWindow) {
        valenciaWindow.classList.remove('is-repaired');
        valenciaWindow.classList.add('is-broken');
      }
      if (tabBroken && tabRepaired) {
        tabBroken.classList.add('is-active');
        tabBroken.setAttribute('aria-selected', 'true');
        tabRepaired.classList.remove('is-active');
        tabRepaired.setAttribute('aria-selected', 'false');
      }
      if (statusBox) statusBox.setAttribute('data-mode', 'broken');
      if (statusBadge) statusBadge.textContent = 'AVERÍA DETECTADA · SALÓN A OSCURAS';
      if (statusTitle) {
        statusTitle.textContent = 'La persiana se ha descolgado de un lado y la cinta se ha partido';
      }
      if (statusDesc) {
        statusDesc.textContent =
          'Un tirante del eje superior ha cedido y las lamas se han cruzado en la guía. Si tiras fuerte, el paño se traba y el salón se queda sin luz.';
      }
      if (cajonLabel) cajonLabel.textContent = 'ESTADO: BLOQUEADA EN GUÍA DERECHA';
      if (recogedorLabel) recogedorLabel.textContent = 'CINTA ROTA';
      if (sillHint) {
        sillHint.textContent = '👆 Toca "Reparar persiana con Mateo" para alinearla y subirla';
      }
      updateShutterPosition(78);
    } else {
      if (valenciaWindow) {
        valenciaWindow.classList.remove('is-broken', 'is-jam-shaking');
        valenciaWindow.classList.add('is-repaired');
      }
      if (tabBroken && tabRepaired) {
        tabRepaired.classList.add('is-active');
        tabRepaired.setAttribute('aria-selected', 'true');
        tabBroken.classList.remove('is-active');
        tabBroken.setAttribute('aria-selected', 'false');
      }
      if (statusBox) statusBox.setAttribute('data-mode', 'repaired');
      if (statusBadge) statusBadge.textContent = 'REPARACIÓN COMPLETADA · EN LA MISMA VISITA';
      if (statusTitle) {
        statusTitle.textContent = '¡Listo! Lamas alineadas, tirantes nuevos y cinta sustituida';
      }
      if (statusDesc) {
        statusDesc.textContent =
          'Ahora la persiana sube y baja suave con un dedo. Usa el control deslizante o los botones de abajo para abrirla y cerrarla a tu gusto:';
      }
      if (cajonLabel) cajonLabel.textContent = 'ESTADO: MECANISMO AJUSTADO Y SUAVE';
      if (recogedorLabel) recogedorLabel.textContent = 'CINTA NUEVA';
      if (sillHint) {
        sillHint.textContent = '✨ Mueve el control o toca la cinta para subir y bajar la persiana';
      }
      // Smoothly open the shutter to reveal the sunny Valencian street
      updateShutterPosition(14);
    }
  }

  function triggerBrokenJamShake() {
    if (!valenciaWindow) return;
    valenciaWindow.classList.remove('is-jam-shaking');
    void valenciaWindow.offsetWidth; // Force reflow
    valenciaWindow.classList.add('is-jam-shaking');

    if (statusTitle) {
      statusTitle.textContent = '¡Cuidado! Al tirar con la persiana cruzada se traba más en la guía';
    }
    if (statusDesc) {
      statusDesc.textContent =
        'No la fuerces para no doblar más lamas. Pulsa "Reparar persiana con Mateo" para ver cómo queda una vez cambiada la cinta y recolocado el eje.';
    }
  }

  if (tabBroken) {
    tabBroken.addEventListener('click', () => setSimulatorMode('broken'));
  }
  if (tabRepaired) {
    tabRepaired.addEventListener('click', () => setSimulatorMode('repaired'));
  }
  if (btnTryBroken) {
    btnTryBroken.addEventListener('click', triggerBrokenJamShake);
  }
  if (btnFixNow) {
    btnFixNow.addEventListener('click', () => setSimulatorMode('repaired'));
  }

  if (shutterSlider) {
    shutterSlider.addEventListener('input', (e) => {
      if (simulatorMode !== 'repaired') {
        setSimulatorMode('repaired');
      }
      updateShutterPosition(e.target.value);
    });
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const level = btn.getAttribute('data-level');
      if (simulatorMode !== 'repaired') {
        setSimulatorMode('repaired');
      }
      updateShutterPosition(level);
    });
  });

  // Clicking the belt strap or recogedor interacts with the shutter
  function handleStrapClick() {
    if (simulatorMode === 'broken') {
      triggerBrokenJamShake();
    } else {
      const currentVal = shutterSlider ? Number(shutterSlider.value) : 14;
      const nextVal = currentVal > 50 ? 12 : 95;
      updateShutterPosition(nextVal);
    }
  }

  if (strapRibbon) strapRibbon.addEventListener('click', handleStrapClick);
  if (strapRecogedor) strapRecogedor.addEventListener('click', handleStrapClick);

  /* ==========================================================================
     2. QUICK DIAGNOSTIC & WHATSAPP MESSAGE BUILDER
     ========================================================================== */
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

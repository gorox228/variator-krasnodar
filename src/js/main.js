// Data for the interactive symptom diagnostic workbench
const SYMPTOMS = {
  jerks: {
    code: 'SYM-01',
    title: 'Пинки, рывки и пробуксовка',
    driveStatus: 'ОГРАНИЧЕННО — ЛУЧШЕ НА ДИАГНОСТИКУ БЕЗ РЕЗКИХ РАЗГОНОВ',
    driveTone: 'warn',
    cause:
      'Чаще всего причина в падении рабочего давления масла: заедание клапана редукции в насосе, загрязнение соленоидов гидроблока продуктами износа фрикционов или проскальзывание стального ремня по конусам на горячую.',
    checks: [
      'Считывание адаптаций и фактического давления в первичном/вторичном контурах сканером',
      'Оценка состояния и запаха трансмиссионной жидкости, проверка на наличие металлической пыли',
      'Короткая тестовая поездка с записью графиков оборотов и давления на прогретой коробке',
    ],
    prefill: 'Пинки и рывки при движении (на горячую / при разгоне)',
  },
  noise: {
    code: 'SYM-02',
    title: 'Гул, вой или троллейбусный звук',
    driveStatus: 'НЕ ЗАТЯГИВАЙТЕ — ИЗНОС ПОДШИПНИКОВ ПРОГРЕССИРУЕТ БЫСТРО',
    driveTone: 'warn',
    cause:
      'В вариаторах (например, Jatco JF011E / JF015E на Nissan, Mitsubishi, Renault) чаще всего гудят подшипники конусов или первичного вала. При появлении стружки страдают рабочие поверхности шкивов и гидроблок.',
    checks: [
      'Прослушивание стетоскопом на подъёмнике, чтобы точно отделить коробку от ступичных подшипников',
      'Проверка магнитов в поддоне на крупную стружку и фрагменты сепараторов',
      'Дефектовка конусов и ремня при клиенте, если подтвердится износ внутри агрегата',
    ],
    prefill: 'Появился гул или вой со стороны вариатора / АКПП',
  },
  p0868: {
    code: 'SYM-03',
    title: 'Ошибка Check Engine, код P0868, аварийный режим',
    driveStatus: 'НЕ РЕКОМЕНДУЕТСЯ ДАЛЬНЯЯ ПОЕЗДКА — РИСК ЗАДИРОВ КОНУСОВ',
    driveTone: 'stop',
    cause:
      'Ошибка P0868 фиксирует критически низкое вторичное давление масла. Причина — износ клапана масляного насоса, неисправность гидроблока, забитый фильтр тонкой очистки или потеря герметичности тефлоновых колец.',
    checks: [
      'Компьютерная диагностика с расшифровкой активных и сохранённых кодов (P0868, P0746, P0776 и др.)',
      'Снятие поддона, осмотр фильтров и магнитов, проверка гидроблока на заедание клапанов',
      'Проверка контура охлаждения — перегретое масло быстрее теряет вязкость и роняет давление',
    ],
    prefill: 'Загорелся Check / ошибка P0868 (низкое давление масла), аварийный режим',
  },
  overheat: {
    code: 'SYM-04',
    title: 'Перегрев в краснодарских пробках и потеря тяги',
    driveStatus: 'МОЖНО ДОЕХАТЬ ПОСЛЕ ОСТЫВАНИЯ — НУЖНА ПРОВЕРКА ОХЛАЖДЕНИЯ',
    driveTone: 'warn',
    cause:
      'Летом в +38 °C и плотных пробках Краснодара штатный теплообменник перестаёт справляться, особенно если радиаторы забиты пухом и грязью. Масло нагревается выше 110–120 °C, электроника ограничивает тягу.',
    checks: [
      'Замер реальной температуры жидкости CVT/АКПП по датчику и тепловизором в движении',
      'Проверка пропускной способности штатного теплообменника и состояния радиаторов',
      'Подбор и установка дополнительного выносного радиатора охлаждения под вашу модель авто',
    ],
    prefill: 'Перегрев вариатора / АКПП в жару, интересует диагностика и доп. радиатор',
  },
  oil: {
    code: 'SYM-05',
    title: 'Плановая замена масла и фильтров (40–50 тыс. км)',
    driveStatus: 'ШТАТНЫЙ ВИЗИТ — РАБОТА ЗАНИМАЕТ ОКОЛО 1–1,5 ЧАСА',
    driveTone: 'ok',
    cause:
      'Регламент «на весь срок службы» в южном климате с пробками не работает. Продукты износа фрикционов и перегретое масло постепенно забивают фильтр тонкой очистки и каналы гидроблока.',
    checks: [
      'Снятие поддона, чистка магнитов от налёта и оценка состояния агрегата по осадку',
      'Замена фильтра тонкой очистки (картриджа), прокладки поддона и при необходимости фильтра грубой очистки',
      'Выставление точного уровня жидкости по температуре и сброс счётчика старения масла',
    ],
    prefill: 'Плановая замена масла и фильтров в вариаторе / АКПП',
  },
};

const TONE_STYLES = {
  stop: {
    badge: 'bg-[#D94B16] text-[#FAF9F6]',
    dot: 'bg-[#FAF9F6]',
  },
  warn: {
    badge: 'bg-[#F7C600] text-[#141517]',
    dot: 'bg-[#141517]',
  },
  ok: {
    badge: 'bg-[#141517] text-[#FAF9F6]',
    dot: 'bg-[#F7C600]',
  },
};

// Phone formatting: +7 (XXX) XXX-XX-XX
function formatRuPhone(rawValue) {
  let digits = rawValue.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('8')) {
    digits = '7' + digits.slice(1);
  } else if (!digits.startsWith('7')) {
    digits = '7' + digits;
  }
  digits = digits.slice(0, 11);

  let out = '+7';
  if (digits.length > 1) out += ' (' + digits.slice(1, 4);
  if (digits.length >= 4) out += ')';
  if (digits.length > 4) out += ' ' + digits.slice(4, 7);
  if (digits.length > 7) out += '-' + digits.slice(7, 9);
  if (digits.length > 9) out += '-' + digits.slice(9, 11);
  return out;
}

function isPhoneValid(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length === 11 && digits.startsWith('7');
}

function attachPhoneMask(input) {
  if (!input) return;
  input.addEventListener('focus', () => {
    if (!input.value.trim()) {
      input.value = '+7 (';
    }
  });
  input.addEventListener('input', (e) => {
    const formatted = formatRuPhone(e.target.value);
    e.target.value = formatted;
  });
  input.addEventListener('blur', () => {
    if (input.value === '+7 (' || input.value === '+7') {
      input.value = '';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Symptom switcher
  const symptomButtons = document.querySelectorAll('[data-symptom]');
  const elCode = document.getElementById('sym-code');
  const elTitle = document.getElementById('sym-title');
  const elCause = document.getElementById('sym-cause');
  const elChecks = document.getElementById('sym-checks');
  const elStatus = document.getElementById('sym-status');
  const elStatusDot = document.getElementById('sym-status-dot');
  const elStatusText = document.getElementById('sym-status-text');
  const elBookBtn = document.getElementById('sym-book-btn');

  let activeSymptomKey = 'jerks';

  function renderSymptom(key) {
    const item = SYMPTOMS[key];
    if (!item) return;
    activeSymptomKey = key;

    symptomButtons.forEach((btn) => {
      const isSelected = btn.getAttribute('data-symptom') === key;
      btn.setAttribute('aria-selected', String(isSelected));
    });

    if (elCode) elCode.textContent = item.code;
    if (elTitle) elTitle.textContent = item.title;
    if (elCause) elCause.textContent = item.cause;

    if (elChecks) {
      elChecks.innerHTML = '';
      item.checks.forEach((step, idx) => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-3 text-sm leading-relaxed text-[#2C2E33]';
        li.innerHTML = `<span class="font-mono text-xs text-[#D94B16] pt-0.5 shrink-0">0${idx + 1}</span><span>${step}</span>`;
        elChecks.appendChild(li);
      });
    }

    if (elStatus && elStatusDot && elStatusText) {
      const tone = TONE_STYLES[item.driveTone] || TONE_STYLES.warn;
      elStatus.className = `inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] font-mono text-[11px] font-medium tracking-wider uppercase ${tone.badge}`;
      elStatusDot.className = `w-2 h-2 rounded-none shrink-0 ${tone.dot}`;
      elStatusText.textContent = item.driveStatus;
    }

    if (elBookBtn) {
      elBookBtn.setAttribute('data-prefill', item.prefill);
    }
  }

  symptomButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      renderSymptom(btn.getAttribute('data-symptom'));
    });
  });

  renderSymptom('jerks');

  // 2. Mobile navigation drawer
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.classList.toggle('hidden');
    });
    mobileMenu.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Quick-booking modal
  const bookingModal = document.getElementById('booking-modal');
  const modalIssue = document.getElementById('modal-issue');
  const modalCar = document.getElementById('modal-car');
  const modalPhone = document.getElementById('modal-phone');
  const modalForm = document.getElementById('modal-booking-form');
  const modalSuccess = document.getElementById('modal-booking-success');

  function openBookingModal(prefillText = '') {
    if (!bookingModal) return;
    bookingModal.classList.remove('hidden');
    bookingModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    if (modalForm && modalSuccess) {
      modalForm.classList.remove('hidden');
      modalSuccess.classList.add('hidden');
    }
    if (modalIssue && prefillText) {
      modalIssue.value = prefillText;
    }
    if (modalCar) {
      setTimeout(() => modalCar.focus(), 50);
    }
  }

  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.add('hidden');
    bookingModal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-booking]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const prefill = trigger.getAttribute('data-prefill') || '';
      openBookingModal(prefill);
    });
  });

  if (elBookBtn) {
    elBookBtn.addEventListener('click', () => {
      const prefill = elBookBtn.getAttribute('data-prefill') || '';
      const contactIssue = document.getElementById('contact-issue');
      const contactSection = document.getElementById('contacts');
      if (contactIssue && contactSection) {
        contactIssue.value = prefill;
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const contactCar = document.getElementById('contact-car');
        if (contactCar) setTimeout(() => contactCar.focus(), 450);
      } else {
        openBookingModal(prefill);
      }
    });
  }

  document.querySelectorAll('[data-close-booking]').forEach((btn) => {
    btn.addEventListener('click', closeBookingModal);
  });

  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) closeBookingModal();
    });
  }

  // 4. Phone masks & form validation
  const contactPhone = document.getElementById('contact-phone');
  attachPhoneMask(contactPhone);
  attachPhoneMask(modalPhone);

  function bindBookingForm(formEl, successEl, waLinkEl, summaryEl, errorEl) {
    if (!formEl) return;
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const carInput = formEl.querySelector('[name="car"]');
      const phoneInput = formEl.querySelector('[name="phone"]');
      const issueInput = formEl.querySelector('[name="issue"]');

      const car = (carInput?.value || '').trim();
      const phone = (phoneInput?.value || '').trim();
      const issue = (issueInput?.value || '').trim();

      if (!car || car.length < 2) {
        if (errorEl) {
          errorEl.textContent = 'Укажите марку и модель автомобиля (например, Nissan Qashqai).';
          errorEl.classList.remove('hidden');
        }
        carInput?.focus();
        return;
      }

      if (!isPhoneValid(phone)) {
        if (errorEl) {
          errorEl.textContent = 'Введите корректный номер телефона в формате +7 (9XX) XXX-XX-XX.';
          errorEl.classList.remove('hidden');
        }
        phoneInput?.focus();
        return;
      }

      if (errorEl) errorEl.classList.add('hidden');

      const waText = [
        'Здравствуйте! Заявка с сайта «Вариатор Краснодар».',
        `Автомобиль: ${car}`,
        `Телефон: ${phone}`,
        issue ? `Симптом / задача: ${issue}` : 'Нужна диагностика КПП.',
      ].join('\n');

      if (waLinkEl) {
        waLinkEl.href = `https://wa.me/79183131912?text=${encodeURIComponent(waText)}`;
      }
      if (summaryEl) {
        summaryEl.textContent = `${car} · ${phone}`;
      }

      formEl.classList.add('hidden');
      if (successEl) successEl.classList.remove('hidden');
    });
  }

  bindBookingForm(
    document.getElementById('contact-booking-form'),
    document.getElementById('contact-booking-success'),
    document.getElementById('contact-wa-handoff'),
    document.getElementById('contact-summary-line'),
    document.getElementById('contact-form-error')
  );

  bindBookingForm(
    modalForm,
    modalSuccess,
    document.getElementById('modal-wa-handoff'),
    document.getElementById('modal-summary-line'),
    document.getElementById('modal-form-error')
  );

  const resetContactBtn = document.getElementById('contact-reset-btn');
  if (resetContactBtn) {
    resetContactBtn.addEventListener('click', () => {
      const f = document.getElementById('contact-booking-form');
      const s = document.getElementById('contact-booking-success');
      if (f && s) {
        f.reset();
        s.classList.add('hidden');
        f.classList.remove('hidden');
      }
    });
  }

  // 5. Copy coordinates utility
  const copyCoordsBtn = document.getElementById('copy-coords-btn');
  if (copyCoordsBtn) {
    copyCoordsBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('45.034738, 39.130524');
        const original = copyCoordsBtn.textContent;
        copyCoordsBtn.textContent = 'СКОПИРОВАНО';
        setTimeout(() => {
          copyCoordsBtn.textContent = original;
        }, 1800);
      } catch {
        // Fallback ignored cleanly
      }
    });
  }

  // 6. Photo Lightbox for real workshop gallery
  const lightbox = document.getElementById('photo-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    el.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = el.getAttribute('data-lightbox-src') || '';
      lightboxImg.alt = el.getAttribute('data-lightbox-caption') || '';
      lightboxCaption.textContent = el.getAttribute('data-lightbox-caption') || '';
      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBookingModal();
      closeLightbox();
    }
  });
});

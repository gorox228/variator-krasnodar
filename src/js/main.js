// Symptom inspection dossier data paired with real Krasnodar workshop photographs
const SYMPTOMS = {
  jerks: {
    code: '01 / SYM-01',
    title: 'Пинки, рывки и пробуксовка',
    driveStatus: 'ОГРАНИЧЕННО · БЕЗ РЕЗКИХ РАЗГОНОВ ДО ДИАГНОСТИКИ',
    driveTone: 'warn',
    photo: './images/real/hero-workshop.webp',
    photoCaption: 'ФОТО ИЗ БОКСА · ПРОВЕРКА ГИДРОБЛОКА CVT',
    cause:
      'Чаще всего причина в падении рабочего давления масла: заедание редукционного клапана насоса, загрязнение соленоидов гидроблока продуктами износа фрикционов или проскальзывание стального ремня по конусам на прогретой коробке.',
    checks: [
      'Считывание адаптаций и фактического давления в первичном и вторичном контурах',
      'Оценка состояния, запаха и прозрачности жидкости на наличие металлической пыли',
      'Короткая тестовая поездка с записью графиков оборотов и давления на горячую',
    ],
    prefill: 'Пинки и рывки при движении (на горячую / при разгоне)',
  },
  noise: {
    code: '02 / SYM-02',
    title: 'Гул, вой или «троллейбусный» звук',
    driveStatus: 'НЕ ЗАТЯГИВАЙТЕ · ИЗНОС ПОДШИПНИКОВ ПРОГРЕССИРУЕТ',
    driveTone: 'warn',
    photo: './images/real/process-belt-cones.webp',
    photoCaption: 'ФОТО ИЗ БОКСА · КОНУСЫ И СТАЛЬНОЙ РЕМЕНЬ CVT',
    cause:
      'В вариаторах (например, Jatco JF011E / JF015E на Nissan, Mitsubishi, Renault) чаще всего гудят подшипники конусов или первичного вала. Появившаяся металлическая стружка быстро повреждает шкивы и клапаны гидроблока.',
    checks: [
      'Прослушивание стетоскопом на подъёмнике — отделяем коробку от ступичных подшипников',
      'Осмотр магнитов в поддоне на крупную стружку и фрагменты сепараторов',
      'Дефектовка конусов, ремня и подшипников при клиенте с точным замером выработки',
    ],
    prefill: 'Появился гул или вой со стороны вариатора / АКПП',
  },
  p0868: {
    code: '03 / SYM-03',
    title: 'Ошибка Check Engine, код P0868, аварийный режим',
    driveStatus: 'ДАЛЬНЯЯ ПОЕЗДКА НЕ РЕКОМЕНДУЕТСЯ · РИСК ЗАДИРОВ',
    driveTone: 'stop',
    photo: './images/real/process-caliper.webp',
    photoCaption: 'ФОТО ИЗ БОКСА · ИНСТРУМЕНТАЛЬНЫЙ ЗАМЕР ИЗНОСА',
    cause:
      'Код P0868 фиксирует критически низкое вторичное давление масла. Причина — выработка клапана масляного насоса, неисправность гидроблока, забитый фильтр тонкой очистки или потеря герметичности уплотнительных колец.',
    checks: [
      'Компьютерная диагностика с расшифровкой активных и архивных ошибок (P0868, P0746, P0776)',
      'Снятие поддона, ревизия фильтров и магнитов, проверка гидроблока на заедание клапанов',
      'Проверка контура охлаждения — перегретое масло быстрее теряет вязкость и роняет давление',
    ],
    prefill: 'Загорелся Check / ошибка P0868 (низкое давление масла), аварийный режим',
  },
  overheat: {
    code: '04 / SYM-04',
    title: 'Перегрев в краснодарских пробках и потеря тяги',
    driveStatus: 'МОЖНО ДОЕХАТЬ ПОСЛЕ ОСТЫВАНИЯ · ПРОВЕРИМ ОХЛАЖДЕНИЕ',
    driveTone: 'warn',
    photo: './images/real/process-cvt-unit.webp',
    photoCaption: 'ФОТО ИЗ БОКСА · ВОССТАНОВЛЕННЫЙ АГРЕГАТ CVT',
    cause:
      'При летней жаре +38 °C и плотных пробках Краснодара штатный теплообменник не успевает отводить тепло, особенно при забитых радиаторах. При нагреве жидкости выше 115 °C блок управления ограничивает тягу.',
    checks: [
      'Замер фактической температуры жидкости CVT / АКПП по датчику в движении',
      'Проверка пропускной способности штатного теплообменника и чистоты пакета радиаторов',
      'Подбор и установка дополнительного выносного радиатора охлаждения под вашу модель',
    ],
    prefill: 'Перегрев вариатора / АКПП в жару, нужна диагностика и доп. радиатор',
  },
  oil: {
    code: '05 / SYM-05',
    title: 'Плановая замена масла и фильтров (40–50 тыс. км)',
    driveStatus: 'ШТАТНЫЙ ВИЗИТ · РАБОТА ЗАНИМАЕТ ОКОЛО 1–1,5 ЧАСА',
    driveTone: 'ok',
    photo: './images/real/process-oilpan.webp',
    photoCaption: 'ФОТО ИЗ БОКСА · СНЯТИЕ ПОДДОНА И ЧИСТКА МАГНИТОВ',
    cause:
      'Формула «масло на весь срок службы» в южном климате с пробками не работает. Продукты износа фрикционов и перегретая жидкость постепенно забивают фильтр тонкой очистки и каналы гидроблока.',
    checks: [
      'Снятие поддона, чистка магнитов от налёта и визуальная оценка состояния коробки по осадку',
      'Замена фильтра тонкой очистки, прокладки поддона и при необходимости фильтра грубой очистки',
      'Выставление точного уровня жидкости по температуре и сброс счётчика старения масла',
    ],
    prefill: 'Плановая замена масла и фильтров в вариаторе / АКПП',
  },
};

const TONE_STYLES = {
  stop: {
    wrap: 'bg-[#C94112] text-[#FBFBF8]',
    dot: 'bg-[#FBFBF8]',
  },
  warn: {
    wrap: 'bg-[#F0BE00] text-[#111214]',
    dot: 'bg-[#111214]',
  },
  ok: {
    wrap: 'bg-[#111214] text-[#FBFBF8]',
    dot: 'bg-[#F0BE00]',
  },
};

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
    if (!input.value.trim()) input.value = '+7 (';
  });
  input.addEventListener('input', (e) => {
    e.target.value = formatRuPhone(e.target.value);
  });
  input.addEventListener('blur', () => {
    if (input.value === '+7 (' || input.value === '+7') input.value = '';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Symptom Dossier Interactive Switcher
  const symptomButtons = document.querySelectorAll('[data-symptom]');
  const elCode = document.getElementById('sym-code');
  const elTitle = document.getElementById('sym-title');
  const elCause = document.getElementById('sym-cause');
  const elChecks = document.getElementById('sym-checks');
  const elStatus = document.getElementById('sym-status');
  const elStatusDot = document.getElementById('sym-status-dot');
  const elStatusText = document.getElementById('sym-status-text');
  const elPhoto = document.getElementById('sym-photo');
  const elPhotoCap = document.getElementById('sym-photo-caption');
  const elBookBtn = document.getElementById('sym-book-btn');

  function renderSymptom(key) {
    const item = SYMPTOMS[key];
    if (!item) return;

    symptomButtons.forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.getAttribute('data-symptom') === key));
    });

    if (elCode) elCode.textContent = item.code;
    if (elTitle) elTitle.textContent = item.title;
    if (elCause) elCause.textContent = item.cause;
    if (elPhoto) {
      elPhoto.src = item.photo;
      elPhoto.alt = item.photoCaption;
    }
    if (elPhotoCap) elPhotoCap.textContent = item.photoCaption;

    if (elChecks) {
      elChecks.innerHTML = '';
      item.checks.forEach((step, idx) => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-3.5 text-[15px] leading-[1.6] text-[#26282C]';
        li.innerHTML = `<span class="font-mono text-[11px] text-[#C94112] pt-1 shrink-0">0${idx + 1}</span><span>${step}</span>`;
        elChecks.appendChild(li);
      });
    }

    if (elStatus && elStatusDot && elStatusText) {
      const tone = TONE_STYLES[item.driveTone] || TONE_STYLES.warn;
      elStatus.className = `inline-flex items-center gap-2.5 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.08em] uppercase ${tone.wrap}`;
      elStatusDot.className = `w-1.5 h-1.5 shrink-0 ${tone.dot}`;
      elStatusText.textContent = item.driveStatus;
    }

    if (elBookBtn) {
      elBookBtn.setAttribute('data-prefill', item.prefill);
    }
  }

  symptomButtons.forEach((btn) => {
    btn.addEventListener('click', () => renderSymptom(btn.getAttribute('data-symptom')));
  });

  renderSymptom('jerks');

  // 2. Mobile Navigation Drawer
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

  // 3. Concierge Booking Modal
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
    if (modalIssue && prefillText) modalIssue.value = prefillText;
    if (modalCar) setTimeout(() => modalCar.focus(), 50);
  }

  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.add('hidden');
    bookingModal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-booking]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openBookingModal(trigger.getAttribute('data-prefill') || '');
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
        if (contactCar) contactCar.focus({ preventScroll: true });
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

  // 4. Phone Mask & Form Submission
  attachPhoneMask(document.getElementById('contact-phone'));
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
          errorEl.textContent = 'Введите номер телефона в формате +7 (9XX) XXX-XX-XX.';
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

      if (waLinkEl) waLinkEl.href = `https://wa.me/79183131912?text=${encodeURIComponent(waText)}`;
      if (summaryEl) summaryEl.textContent = `${car} · ${phone}`;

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

  // 5. Copy Coordinates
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
        // Ignored cleanly
      }
    });
  }

  // 6. Exhibition Lightbox with Full Album Navigation (Arrows + Counter)
  const lightbox = document.getElementById('photo-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxClose = document.getElementById('lightbox-close');

  const albumSlides = [
    {
      src: './images/real/hero-workshop.webp',
      caption: 'Дефектовка и ревизия гидроблока вариатора CVT на столе мастера · ул. Е. Бершанской, 345/6',
    },
    {
      src: './images/real/process-assembly.webp',
      caption: 'Сборка планетарного узла и фрикционного пакета в открытом корпусе КПП',
    },
    {
      src: './images/real/process-caliper.webp',
      caption: 'Точный замер износа и зазоров электронным штангенциркулем при дефектовке',
    },
    {
      src: './images/real/process-belt-cones.webp',
      caption: 'Стальной толкающий ремень и рабочая поверхность конусов вариатора CVT',
    },
    {
      src: './images/real/process-oilpan.webp',
      caption: 'Снятие поддона на подъёмнике, доступ к гидроблоку и очистка магнитов',
    },
    {
      src: './images/real/process-cvt-unit.webp',
      caption: 'Восстановленный вариатор CVT с гидротрансформатором перед монтажом',
    },
    {
      src: './images/real/process-lift-bay.webp',
      caption: 'Рабочий пост с подъёмником в автосервисе Вариатор Краснодар',
    },
    {
      src: './images/real/process-workbench.webp',
      caption: 'Верстак агрегатчика и специнструмент в боксе на ул. Е. Бершанской, 345/6',
    },
    {
      src: './images/real/exterior.webp',
      caption: 'Фасад и въезд в сервис Вариатор Краснодар · ориентир вывеска «СТО»',
    },
  ];

  let currentSlideIdx = 0;

  function renderLightboxSlide(idx) {
    currentSlideIdx = (idx + albumSlides.length) % albumSlides.length;
    const slide = albumSlides[currentSlideIdx];
    if (lightboxImg) {
      lightboxImg.src = slide.src;
      lightboxImg.alt = slide.caption;
    }
    if (lightboxCaption) lightboxCaption.textContent = slide.caption;
    if (lightboxCounter) {
      const n = String(currentSlideIdx + 1).padStart(2, '0');
      const total = String(albumSlides.length).padStart(2, '0');
      lightboxCounter.textContent = `${n} / ${total}`;
    }
  }

  function openLightboxBySrc(src, fallbackCaption) {
    if (!lightbox) return;
    const foundIdx = albumSlides.findIndex((s) => s.src === src);
    if (foundIdx >= 0) {
      renderLightboxSlide(foundIdx);
    } else if (lightboxImg && lightboxCaption) {
      lightboxImg.src = src;
      lightboxCaption.textContent = fallbackCaption || '';
    }
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightboxBySrc(
        el.getAttribute('data-lightbox-src') || '',
        el.getAttribute('data-lightbox-caption') || ''
      );
    });
  });

  if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightboxSlide(currentSlideIdx - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightboxSlide(currentSlideIdx + 1));
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // 7. Editorial Case Study Spread (P0868 Under the Microscope)
  const CASE_STEPS = [
    {
      tag: 'ЭТАП 01 / ПРИЁМКА И СКАНЕР',
      title: 'Фиксация просадки давления и осмотр на подъёмнике',
      desc: 'Клиент обратился с периодическим Check Engine. Сканер показал активную ошибку P0868 — критически низкое вторичное давление в вариаторе. Прежде чем снимать агрегат, проверили уровень и состояние жидкости, температуру масла и герметичность контура охлаждения.',
      unit: 'Вторичный контур CVT',
      result: 'Подтверждён код P0868',
      photo: './images/real/process-lift-bay.webp',
      caption: 'Этап 01 · Пост подъёмника · первичная диагностика',
    },
    {
      tag: 'ЭТАП 02 / РЕВИЗИЯ ГИДРОБЛОКА',
      title: 'Снятие поддона и вскрытие гидроблока на столе',
      desc: 'Сняли поддон, оценили налёт на магнитах и вскрыли гидроблок. Обнаружили заедание регулирующего клапана и загрязнение каналов продуктами износа — именно это роняло рабочее давление на прогретой коробке в пробках.',
      unit: 'Гидроблок и соленоиды',
      result: 'Требуется замена гидроблока',
      photo: './images/real/hero-workshop.webp',
      caption: 'Этап 02 · Разборка гидроблока на рабочем столе мастера',
    },
    {
      tag: 'ЭТАП 03 / ИНСТРУМЕНТАЛЬНЫЙ КОНТРОЛЬ',
      title: 'Замер выработки и проверка конусов с ремнём',
      desc: 'Чтобы клиент не вернулся через пару тысяч километров, провели замер посадочных допусков электронным штангенциркулем и осмотрели состояние конусов и стального ремня. Критических задиров на шкивах нет — капитальная замена конусов не потребовалась.',
      unit: 'Конусы · ремень · зазоры',
      result: 'Механика в рабочем допуске',
      photo: './images/real/process-caliper.webp',
      caption: 'Этап 03 · Замер зазоров и выработки штангенциркулем',
    },
    {
      tag: 'ЭТАП 04 / СБОРКА И ДОП. ОХЛАЖДЕНИЕ',
      title: 'Новый гидроблок, свежее масло и доп. радиатор к лету',
      desc: 'Установили исправный гидроблок, заменили фильтры и трансмиссионную жидкость, а также смонтировали дополнительный радиатор охлаждения вариатора. После тестовой поездки давление вышло в норму, ошибка P0868 больше не возвращалась.',
      unit: 'Гидроблок + доп. радиатор',
      result: 'Давление в норме · готов к жаре',
      photo: './images/real/process-workbench.webp',
      caption: 'Этап 04 · Верстак агрегатчика · финальная сборка и проверка',
    },
  ];

  const caseStepBtns = document.querySelectorAll('[data-case-step]');
  const caseCounter = document.getElementById('case-counter');
  const casePhoto = document.getElementById('case-photo');
  const casePhotoCaption = document.getElementById('case-photo-caption');
  const casePlateTrigger = document.getElementById('case-plate-trigger');
  const caseStageTag = document.getElementById('case-stage-tag');
  const caseStageTitle = document.getElementById('case-stage-title');
  const caseStageDesc = document.getElementById('case-stage-desc');
  const caseSpecUnit = document.getElementById('case-spec-unit');
  const caseSpecResult = document.getElementById('case-spec-result');
  let activeCaseIdx = 0;

  function renderCaseStep(idx) {
    activeCaseIdx = (idx + CASE_STEPS.length) % CASE_STEPS.length;
    const step = CASE_STEPS[activeCaseIdx];
    caseStepBtns.forEach((b) => {
      b.setAttribute('aria-selected', String(Number(b.getAttribute('data-case-step')) === activeCaseIdx));
    });
    if (caseCounter) caseCounter.textContent = `0${activeCaseIdx + 1} / 0${CASE_STEPS.length}`;
    if (casePhoto) {
      casePhoto.src = step.photo;
      casePhoto.alt = step.caption;
    }
    if (casePhotoCaption) casePhotoCaption.textContent = step.caption;
    if (casePlateTrigger) {
      casePlateTrigger.setAttribute('data-lightbox-src', step.photo);
      casePlateTrigger.setAttribute('data-lightbox-caption', step.caption);
    }
    if (caseStageTag) caseStageTag.textContent = step.tag;
    if (caseStageTitle) caseStageTitle.textContent = step.title;
    if (caseStageDesc) caseStageDesc.textContent = step.desc;
    if (caseSpecUnit) caseSpecUnit.textContent = step.unit;
    if (caseSpecResult) caseSpecResult.textContent = step.result;
  }

  caseStepBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderCaseStep(Number(btn.getAttribute('data-case-step'))));
  });
  const casePrevBtn = document.getElementById('case-prev-btn');
  const caseNextBtn = document.getElementById('case-next-btn');
  if (casePrevBtn) casePrevBtn.addEventListener('click', () => renderCaseStep(activeCaseIdx - 1));
  if (caseNextBtn) caseNextBtn.addEventListener('click', () => renderCaseStep(activeCaseIdx + 1));
  renderCaseStep(0);

  // 8. Live Workshop Open/Closed Status in Krasnodar Time (Europe/Moscow, UTC+3, 09:00-18:00 daily)
  function updateLiveWorkshopStatus() {
    try {
      const parts = new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Europe/Moscow',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(new Date());
      const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
      const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
      const totalMin = hour * 60 + minute;
      const openMin = 9 * 60;
      const closeMin = 18 * 60;

      let label = '';
      let isOpen = false;
      if (totalMin >= openMin && totalMin < closeMin) {
        isOpen = true;
        const left = closeMin - totalMin;
        if (left <= 60) {
          label = `Сейчас открыто · закроемся через ${left} мин`;
        } else {
          label = 'Сейчас открыто · принимаем до 18:00';
        }
      } else if (totalMin < openMin) {
        label = 'Откроемся сегодня в 09:00 (Краснодар)';
      } else {
        label = 'Откроемся завтра в 09:00 (Краснодар)';
      }

      const railDot = document.getElementById('live-hours-dot');
      const railText = document.getElementById('live-hours-text');
      const contactsDot = document.getElementById('live-hours-contacts-dot');
      const contactsText = document.getElementById('live-hours-contacts-text');

      if (railText) railText.textContent = label;
      if (contactsText) contactsText.textContent = label;
      [railDot, contactsDot].forEach((dot) => {
        if (!dot) return;
        dot.className = isOpen
          ? 'w-1.5 h-1.5 bg-[#59B374]'
          : 'w-1.5 h-1.5 bg-[#8E9199]';
      });
    } catch {
      // Fallback text already present in HTML
    }
  }
  updateLiveWorkshopStatus();
  setInterval(updateLiveWorkshopStatus, 60000);

  // 9. Active Header Navigation Scroll Spy
  const navLinks = document.querySelectorAll('[data-nav-target]');
  const spyTargets = ['prices', 'symptoms', 'reviews', 'contacts']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && spyTargets.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            navLinks.forEach((link) => {
              link.setAttribute('data-active', String(link.getAttribute('data-nav-target') === activeId));
            });
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );
    spyTargets.forEach((sec) => observer.observe(sec));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBookingModal();
      closeLightbox();
    } else if (lightbox && !lightbox.classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') renderLightboxSlide(currentSlideIdx - 1);
      if (e.key === 'ArrowRight') renderLightboxSlide(currentSlideIdx + 1);
    }
  });
});

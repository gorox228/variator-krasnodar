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

// Phone formatting matching prostoservis (+7 (XXX) XXX-XX-XX, strict 10 subscriber digits)
function formatRuPhone(rawValue) {
  let digits = rawValue.replace(/\D/g, '');
  if (!digits) return '';
  if (digits[0] === '8' || digits[0] === '7') {
    digits = digits.slice(1);
  }
  digits = digits.slice(0, 10);

  let out = '+7';
  if (digits.length > 0) out += ' (' + digits.slice(0, 3);
  if (digits.length >= 3) out += ')';
  if (digits.length > 3) out += ' ' + digits.slice(3, 6);
  if (digits.length > 6) out += '-' + digits.slice(6, 8);
  if (digits.length > 8) out += '-' + digits.slice(8, 10);
  return out;
}

function extractPhoneDigits(rawValue) {
  let digits = rawValue.replace(/\D/g, '');
  if (digits.startsWith('7') || digits.startsWith('8')) {
    digits = digits.slice(1);
  }
  return digits;
}

// Toast helper (like prostoservis)
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 4200);
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

// Scroll to #booking with optional prefill of #booking-service (prostoservis workflow)
function jumpToBooking(serviceText = '') {
  const serviceInput = document.getElementById('booking-service');
  const carInput = document.getElementById('booking-car');
  const bookingSection = document.getElementById('booking');
  const form = document.getElementById('booking-form');
  const success = document.getElementById('booking-success');

  if (form && success && success.classList.contains('is-visible')) {
    form.style.display = '';
    success.classList.remove('is-visible');
  }
  if (serviceInput && serviceText) {
    serviceInput.value = serviceText;
  }
  if (bookingSection) {
    bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (carInput) {
    carInput.focus({ preventScroll: true });
  }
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
      elStatus.className = `inline-flex items-center gap-2.5 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.06em] uppercase ${tone.wrap}`;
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

  // 2. Wire all booking triggers (Price rows, Symptoms, Case Study, Guest Discount, Hero/Header)
  document.querySelectorAll('[data-book-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      jumpToBooking(btn.getAttribute('data-book-service') || '');
    });
  });

  if (elBookBtn) {
    elBookBtn.addEventListener('click', () => {
      jumpToBooking(elBookBtn.getAttribute('data-prefill') || '');
    });
  }

  // 3. Mobile Navigation Drawer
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

  // 4. Prostoservis-Style Booking Form (Channel Picker, Per-Field Errors, WA/TG Links, Copy Text, Reset)
  let lastBookingText = '';
  const bookingForm = document.getElementById('booking-form');
  const bookingService = document.getElementById('booking-service');
  const bookingCar = document.getElementById('booking-car');
  const bookingPhone = document.getElementById('booking-phone');
  const bookingCarError = document.getElementById('booking-car-error');
  const bookingPhoneError = document.getElementById('booking-phone-error');
  const bookingSuccess = document.getElementById('booking-success');
  const bookingSuccessSummary = document.getElementById('booking-success-summary');
  const bookingWaLink = document.getElementById('booking-wa-link');
  const bookingTgLink = document.getElementById('booking-tg-link');
  const bookingCopyBtn = document.getElementById('booking-copy-btn');
  const bookingResetBtn = document.getElementById('booking-reset');

  if (bookingForm && bookingPhone) {
    bookingPhone.addEventListener('focus', () => {
      if (!bookingPhone.value) bookingPhone.value = '+7 (';
    });

    bookingPhone.addEventListener('input', () => {
      bookingPhone.value = formatRuPhone(bookingPhone.value);
      bookingPhone.classList.remove('is-invalid');
      if (bookingPhoneError) bookingPhoneError.textContent = '';
    });

    bookingPhone.addEventListener('blur', () => {
      if (bookingPhone.value === '+7 (' || bookingPhone.value === '+7') {
        bookingPhone.value = '';
      }
    });

    if (bookingCar) {
      bookingCar.addEventListener('input', () => {
        bookingCar.classList.remove('is-invalid');
        if (bookingCarError) bookingCarError.textContent = '';
      });
    }

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const car = (bookingCar?.value || '').trim();
      const service = (bookingService?.value || '').trim();
      const phoneDigits = extractPhoneDigits(bookingPhone.value);
      const checkedChannel = bookingForm.querySelector('input[name="channel"]:checked');
      const channel = checkedChannel ? checkedChannel.value : 'Звонок';

      if (car.length < 2) {
        bookingCar?.classList.add('is-invalid');
        if (bookingCarError) bookingCarError.textContent = 'Укажите марку и модель автомобиля';
        valid = false;
      }

      if (phoneDigits.length !== 10) {
        bookingPhone.classList.add('is-invalid');
        if (bookingPhoneError) bookingPhoneError.textContent = 'Введите 10 цифр номера в формате +7 (___) ___-__-__';
        valid = false;
      }

      if (!valid) return;

      const formattedPhone = formatRuPhone('7' + phoneDigits);
      lastBookingText = [
        'Здравствуйте! Хочу записаться в «Вариатор Краснодар» (ул. Евдокии Бершанской, 345/6).',
        `Авто: ${car}`,
        service ? `Работа / симптом: ${service}` : null,
        `Телефон: ${formattedPhone}`,
        `Удобный канал связи: ${channel}`,
      ]
        .filter(Boolean)
        .join('\n');

      const summary = [
        `Авто: ${car}`,
        service ? `Работа: ${service}` : null,
        `Телефон: ${formattedPhone}`,
        `Канал: ${channel}`,
      ]
        .filter(Boolean)
        .join(' · ');

      if (bookingSuccessSummary) {
        bookingSuccessSummary.textContent = `${summary}. Отправьте готовую заявку сразу в WhatsApp, Telegram или позвоните мастеру.`;
      }
      if (bookingWaLink) {
        bookingWaLink.href = `https://wa.me/79183131912?text=${encodeURIComponent(lastBookingText)}`;
      }
      if (bookingTgLink) {
        bookingTgLink.href = `https://t.me/+79183131912`;
      }

      bookingForm.style.display = 'none';
      bookingSuccess?.classList.add('is-visible');
    });

    if (bookingCopyBtn) {
      bookingCopyBtn.addEventListener('click', async () => {
        if (!lastBookingText) return;
        const ok = await copyToClipboard(lastBookingText);
        if (ok) showToast('Текст заявки скопирован в буфер обмена');
      });
    }

    if (bookingResetBtn) {
      bookingResetBtn.addEventListener('click', () => {
        bookingForm.reset();
        lastBookingText = '';
        bookingForm.style.display = '';
        bookingSuccess?.classList.remove('is-visible');
        bookingCar?.focus();
      });
    }
  }

  // 5. Copy Coordinates with Toast Notification
  const copyCoordsBtn = document.getElementById('copy-coords-btn');
  if (copyCoordsBtn) {
    copyCoordsBtn.addEventListener('click', async () => {
      const ok = await copyToClipboard('45.034738, 39.130524');
      if (ok) showToast('Координаты 45.034738, 39.130524 скопированы');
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
          label = `Открыто сейчас · закроемся через ${left} мин`;
        } else {
          label = 'Открыто сейчас · до 18:00';
        }
      } else if (totalMin < openMin) {
        label = 'Откроемся сегодня в 09:00';
      } else {
        label = 'Откроемся завтра в 09:00';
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
  const spyTargets = ['prices', 'symptoms', 'reviews', 'booking', 'contacts']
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
      closeLightbox();
    } else if (lightbox && !lightbox.classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') renderLightboxSlide(currentSlideIdx - 1);
      if (e.key === 'ArrowRight') renderLightboxSlide(currentSlideIdx + 1);
    }
  });
});

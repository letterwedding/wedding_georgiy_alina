(() => {
  const byId = (section, id) => document.querySelector(`#${section} [data-elem-id="${id}"] .z-atom`);
  const setText = (section, id, value) => {
    const element = byId(section, id);
    if (element) element.textContent = value;
  };

  const setHtml = (section, id, value) => {
    const element = byId(section, id);
    if (element) element.innerHTML = value;
  };

  const names = {
    alina: [
      ['hero', '1779277147192000001'],
      ['hero', '1781784352111000002'],
      ['timer', '1781787810395000003']
    ],
    grigory: [
      ['hero', '1778434961400000001'],
      ['hero', '1781784352110000001'],
      ['timer', '1781787812982000004']
    ]
  };

  names.alina.forEach(([section, id]) => setText(section, id, 'Григорий'));
  names.grigory.forEach(([section, id]) => setText(section, id, 'Алина'));
  setText('timer', '1781787810395000003', 'Григорий и Алина');
  setText('timer', '1781787800245000002', 'С любовью,');

  setText('hero', '1778428491411000003', '27.02.2027');
  setText('hero', '1778428408449000002', 'Wedding day');
  setText('intro', '1781785362621000004', '27 февраля 2027');
  setText('intro', '1781785362621000005', '27 февраля 2027');

  const heroPhoto = document.querySelector('#hero [data-elem-id="1778428280387"] .z-atom');
  if (heroPhoto) {
    heroPhoto.setAttribute('role', 'img');
    heroPhoto.setAttribute('aria-label', 'Григорий и Алина');
  }

  const intro = document.querySelector('#intro');
  if (intro) {
    intro.insertAdjacentHTML('afterend', `
      <section id="gallery" class="story-section mobile-record" aria-labelledby="gallery-title">
        <div class="story-inner">
          <p class="story-kicker">G &amp; A</p>
          <h2 id="gallery-title" class="story-title">Наши моменты</h2>
          <p class="story-copy">Немного тёплых кадров, которыми нам хочется поделиться с вами</p>
        </div>
        <div class="gallery-track" tabindex="0" aria-label="Галерея Григория и Алины">
          <figure class="gallery-slide"><img src="./assets/photos/alina-grigory-01.jpg" alt="Григорий и Алина в солнечном саду" loading="lazy"></figure>
          <figure class="gallery-slide"><img src="./assets/photos/alina-grigory-02.jpg" alt="Григорий и Алина идут вместе" loading="lazy"></figure>
          <figure class="gallery-slide"><img src="./assets/photos/alina-grigory-03.jpg" alt="Григорий и Алина держатся за руки" loading="lazy"></figure>
          <figure class="gallery-slide"><img src="./assets/photos/alina-grigory-04.jpg" alt="Григорий и Алина у фонтана" loading="lazy"></figure>
          <figure class="gallery-slide"><img src="./assets/photos/alina-grigory-05.jpg" alt="Григорий и Алина смотрят друг на друга" loading="lazy"></figure>
          <figure class="gallery-slide"><img src="./assets/photos/alina-grigory-06.jpg" alt="Григорий и Алина обнимают друг друга" loading="lazy"></figure>
        </div>
        <div class="gallery-controls" aria-label="Управление галереей">
          <button class="gallery-arrow gallery-prev" type="button" aria-label="Предыдущее фото">←</button>
          <span class="gallery-count" aria-live="polite">1 / 6</span>
          <button class="gallery-arrow gallery-next" type="button" aria-label="Следующее фото">→</button>
        </div>
      </section>

      <section id="venues" class="story-section venues-section mobile-record" aria-labelledby="venues-title">
        <span class="venue-lily venue-lily-middle-left" aria-hidden="true"></span>
        <span class="venue-lily venue-lily-middle-right" aria-hidden="true"></span>
        <div class="story-inner">
          <p class="story-kicker">27 февраля</p>
          <h2 id="venues-title" class="story-title">Локации</h2>
          <p class="venues-intro">Две точки нашего свадебного маршрута</p>
          <article class="venue-card">
            <p class="venue-time"><strong>15:20</strong><span>По желанию</span></p>
            <h3>Отдел ЗАГС Ленинского района</h3>
            <p>г. Екатеринбург, ул. Сакко и Ванцетти, 105, корп. 1</p>
            <a class="story-button" href="https://yandex.ru/maps/org/otdel_zags_leninskogo_rayona_g_yekaterinburga/1019975106?si=hqxzuqyd4a8g8rbkhtvvjm1hur" target="_blank" rel="noopener">Открыть на карте</a>
          </article>
          <article class="venue-card venue-card-accent">
            <p class="venue-time"><strong>16:30</strong><span>Welcome</span></p>
            <h3>CAFE 51</h3>
            <p>г. Екатеринбург, ул. Восточная, 51</p>
            <div class="venue-links">
              <a class="story-button" href="https://yandex.ru/maps/org/kafe_51/1104378979?si=hqxzuqyd4a8g8rbkhtvvjm1hur" target="_blank" rel="noopener">Открыть на карте</a>
              <a class="story-button story-button-video" href="https://vk.com/video-116307054_456239024" target="_blank" rel="noopener">Смотреть видео «Как пройти»</a>
            </div>
          </article>
        </div>
      </section>
    `);
  }

  document.querySelector('#location')?.remove();

  const scheduleArtboard = document.querySelector('#schedule .z-artboard');
  if (scheduleArtboard) scheduleArtboard.setAttribute('data-artboard-height-res-320', '640');

  const scheduleMarker = document.querySelector('#schedule [data-elem-id="1781561746053"] img');
  if (scheduleMarker) {
    scheduleMarker.src = './assets/images/schedule-cat.png';
    scheduleMarker.alt = 'Котик Григория и Алины';
  }

  setText('schedule', '1779285775491000005', '15:30');
  setHtml('schedule', '1779285810996000008', 'Регистрация в ЗАГСе<small class="schedule-note">Сбор гостей в 15:20</small>');
  setText('schedule', '1781785836179000001', '16:30');
  setText('schedule', '1781785836179000002', 'Фуршет и welcome');
  setText('schedule', '1779285848531000011', '17:00');
  setText('schedule', '1778435477849000001', 'Начало банкета');
  setText('schedule', '1779285829284000009', '');
  setText('schedule', '1781466368784000001', '');
  setText('schedule', '1779285810996000007', '23:00');
  setText('schedule', '1779285829285000010', 'Окончание банкета');

  setText('max-channel', '1781787214846000003', 'Пожелания');
  setHtml(
    'max-channel',
    '1781787214846000002',
    'Мы будем счастливы видеть вас на нашем празднике! Если вы хотите поздравить нас с этим важным событием, мы будем благодарны за подарки в конверте с вашими искренними пожеланиями.<span class="flowers-note">Просим вас не дарить цветы — после праздника мы не сможем уделить им должного внимания.</span><span class="children-note">На нашей свадьбе планируется очень активная и взрослая развлекательная программа. Поэтому просим вас оставить деток в надёжных руках на этот вечер!</span>'
  );
  setText('max-channel', '1781787214846000001', '');

  setHtml(
    'dress-code',
    '1781790755377000003',
    'Мы будем рады, если вы поддержите светлую цветовую гамму нашей свадьбы.<br>Чёрный и серый допустимы только в нижней части образа.'
  );

  const dressArtboard = document.querySelector('#dress-code .z-artboard');
  if (dressArtboard && !dressArtboard.querySelector('.dress-palette')) {
    dressArtboard.setAttribute('data-artboard-height-res-320', '690');
    dressArtboard.setAttribute('data-artboard-proxy-min-height', '690');
    dressArtboard.setAttribute('data-artboard-proxy-max-height', '690');
    const palette = document.createElement('div');
    palette.className = 'dress-palette';
    palette.setAttribute('aria-label', 'Основные цвета свадьбы');
    palette.innerHTML = `
      <span class="dress-palette-title">Палитра свадьбы</span>
      <span class="dress-swatches" aria-hidden="true">
        ${['#30372b', '#4e5b49', '#87966d', '#bec8a7', '#e7ddc9', '#ebcdbb', '#766150', '#bda58e', '#c8beb7', '#aa858b', '#bd797f', '#9d4859']
          .map((color) => `<span class="dress-swatch" style="--swatch: ${color}"></span>`)
          .join('')}
      </span>
    `;
    dressArtboard.append(palette);

    const examplesTitle = document.createElement('div');
    examplesTitle.className = 'dress-examples-title';
    examplesTitle.textContent = 'Примеры образов';
    dressArtboard.append(examplesTitle);

    const examplesImage = document.createElement('img');
    examplesImage.className = 'dress-examples-image';
    examplesImage.src = './assets/images/dress-code-examples.png';
    examplesImage.alt = 'Примеры образов в цветах свадьбы';
    dressArtboard.append(examplesImage);
  }
  setText('dress-code', '1781790769431000004', 'Основные цвета свадьбы — в палитре выше');
  setText('dress-code', '1780348137789000001', 'Для мужчин допустим белый верх');

  setText('contacts', '1780353638622000001', 'Контакты');
  setHtml(
    'contacts',
    '1781611126010000001',
    'Если вы хотите подготовить творческое поздравление или сюрприз, пожалуйста, заранее свяжитесь с нашим ведущим.'
  );
  setText('contacts', '1781611145235000002', 'Александр Перминов');
  setText('contacts', '1781793943849000001', '+7 (906) 807-33-30');
  setHtml(
    'contacts',
    '1781369272687000001',
    '<u><a href="https://t.me/PerminovAleksandr" target="_blank" rel="noopener">Написать в Telegram</a></u>'
  );

  const contactsArtboard = document.querySelector('#contacts .z-artboard');
  if (contactsArtboard) {
    contactsArtboard.setAttribute('data-artboard-height-res-320', '350');
    contactsArtboard.insertAdjacentHTML('beforeend', `
      <div class="contact-actions">
        <a href="https://max.ru/" target="_blank" rel="noopener">Открыть MAX</a>
        <a href="tel:+79068073330">Позвонить</a>
        <p>В MAX найдите Александра по номеру<br><strong>+7 (906) 807-33-30</strong></p>
      </div>
    `);
  }

  const formDeadline = document.querySelector('.yandex-form-heading p');
  if (formDeadline) formDeadline.innerHTML = 'Просим заполнить анкету до <u>07.12.2026</u>';

  const gallery = document.querySelector('.gallery-track');
  const slides = gallery ? Array.from(gallery.querySelectorAll('.gallery-slide')) : [];
  const count = document.querySelector('.gallery-count');
  let activeSlide = 0;

  const updateGalleryCount = () => {
    if (!gallery || !slides.length || !count) return;
    const slideWidth = slides[0].getBoundingClientRect().width || 1;
    activeSlide = Math.max(0, Math.min(slides.length - 1, Math.round(gallery.scrollLeft / slideWidth)));
    count.textContent = `${activeSlide + 1} / ${slides.length}`;
  };

  const moveGallery = (direction) => {
    if (!gallery || !slides.length) return;
    activeSlide = Math.max(0, Math.min(slides.length - 1, activeSlide + direction));
    slides[activeSlide].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  document.querySelector('.gallery-prev')?.addEventListener('click', () => moveGallery(-1));
  document.querySelector('.gallery-next')?.addEventListener('click', () => moveGallery(1));
  gallery?.addEventListener('scroll', () => window.requestAnimationFrame(updateGalleryCount), { passive: true });
})();

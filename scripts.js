// Инициализация AOS (Animate On Scroll)
AOS.init({
  duration: 1000,
  easing: 'ease-in-out',
  once: true,
  offset: 100
});

let heroShown = false;
const heroContent = document.querySelector('.hero-content');

function showHero() {
  if (heroShown) return;
  heroShown = true;

  heroContent.classList.add('aos-init', 'aos-animate');
}

// ⏱ Появление через 5 секунд
setTimeout(showHero, 3000);

// 🖱 Если пользователь сразу начал скроллить
window.addEventListener(
  'scroll',
  () => {
    showHero();
  },
  { once: true }
);

// Бургер меню
const burger = document.getElementById('burger');
const burgerMenu = document.getElementById('burgerMenu');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  burgerMenu.classList.toggle('active');
});

// Плавная прокрутка по якорям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      // Закрываем бургер меню при клике на якорь
      burger.classList.remove('active');
      burgerMenu.classList.remove('active');
    }
  });
});

// Многоуровневое меню - раскрытие подменю
document.querySelectorAll('.has-submenu > span').forEach(item => {
  item.addEventListener('click', function(e) {
    e.stopPropagation();
    const parent = this.parentElement;
    const wasOpen = parent.classList.contains('open');
    
    // Закрываем все подменю на том же уровне
    const siblings = parent.parentElement.children;
    Array.from(siblings).forEach(sibling => {
      if (sibling !== parent && sibling.classList.contains('has-submenu')) {
        sibling.classList.remove('open');
      }
    });
    
    // Переключаем текущее подменю
    if (wasOpen) {
      parent.classList.remove('open');
    } else {
      parent.classList.add('open');
    }
  });
});

// Video Overlay
const videoOverlay = document.getElementById('videoOverlay');
const videoClose = document.getElementById('videoClose');
const videoTitle = document.getElementById('videoTitle');
const videoDescription = document.getElementById('videoDescription');

// Данные о видео
const videoData = {
  'corporate-image-1': {
    title: 'О компании (премиум)',
    description: 'Имиджевый корпоративный фильм премиум-класса с использованием drone-съёмки, профессионального освещения и кинематографичной цветокоррекции.'
  },
  'corporate-image-2': {
    title: 'История бренда',
    description: 'Документальный фильм о становлении и развитии компании, включающий интервью с основателями и ключевыми сотрудниками.'
  },
  'corporate-image-3': {
    title: 'Корпоративная культура',
    description: 'Динамичный ролик о ценностях компании, команде и рабочей атмосфере. Идеален для привлечения талантов.'
  },
  'corporate-pres-1': {
    title: 'Презентация услуг',
    description: 'Лаконичная и информативная презентация всего спектра услуг компании с использованием инфографики и motion-дизайна.'
  },
  'corporate-pres-2': {
    title: 'Годовой отчёт',
    description: 'Визуализация финансовых показателей и достижений компании за год. Идеально подходит для презентации инвесторам.'
  },
  'corporate-pres-3': {
    title: 'Инвестиционная презентация',
    description: 'Убедительная презентация бизнес-модели, потенциала роста и преимуществ инвестирования в компанию.'
  },
  'corporate-edu-1': {
    title: 'Онбординг сотрудников',
    description: 'Обучающий ролик для новых сотрудников с рассказом о структуре компании, процессах и корпоративных стандартах.'
  },
  'corporate-edu-2': {
    title: 'Техника безопасности',
    description: 'Наглядное пособие по правилам техники безопасности на производстве с примерами правильных и неправильных действий.'
  },
  'corporate-edu-3': {
    title: 'Корпоративные стандарты',
    description: 'Видео-гайд по корпоративным стандартам работы, коммуникации и взаимодействия внутри компании.'
  },
  'adv-tv-1': {
    title: 'Рекламный ролик 30 сек',
    description: 'Короткий и запоминающийся рекламный ролик для размещения на ТВ. Максимальная концентрация креатива и месседжа.'
  },
  'adv-tv-2': {
    title: 'Рекламный ролик 60 сек',
    description: 'Развёрнутая телевизионная реклама с возможностью более детально рассказать о продукте и его преимуществах.'
  },
  'adv-tv-3': {
    title: 'Инфомершл',
    description: 'Длинная форма рекламы (2-5 минут) с подробной демонстрацией продукта, отзывами и специальным предложением.'
  },
  'adv-digital-1': {
    title: 'Реклама для YouTube',
    description: 'Видеореклама, оптимизированная для YouTube с учётом особенностей платформы и поведения аудитории.'
  },
  'adv-digital-2': {
    title: 'Реклама для Instagram',
    description: 'Вертикальный формат рекламы для Instagram Stories и Reels с яркими визуальными эффектами.'
  },
  'adv-digital-3': {
    title: 'Реклама для TikTok',
    description: 'Трендовая реклама в стилистике TikTok с использованием популярных звуков и визуальных приёмов.'
  },
  'adv-product-1': {
    title: 'Демонстрация продукта',
    description: 'Детальная демонстрация функций, особенностей и преимуществ продукта с использованием макросъёмки.'
  },
  'adv-product-2': {
    title: 'Unboxing',
    description: 'Популярный формат распаковки продукта с демонстрацией упаковки, комплектации и первого впечатления.'
  },
  'adv-product-3': {
    title: 'Сравнение с конкурентами',
    description: 'Объективное сравнение вашего продукта с конкурентами, демонстрирующее ключевые преимущества.'
  },
  'event-conf-1': {
    title: 'Конференции',
    description: 'Полная видеосъёмка конференции: пленарные заседания, секции, интервью с участниками и атмосфера мероприятия.'
  },
  'event-conf-2': {
    title: 'Форумы',
    description: 'Многокамерная съёмка форума с записью всех выступлений и параллельных сессий.'
  },
  'event-conf-3': {
    title: 'Выставки',
    description: 'Репортажная съёмка выставочного мероприятия со стендами, экспозициями и комментариями участников.'
  },
  'event-corp-1': {
    title: 'Новый год',
    description: 'Яркая съёмка новогоднего корпоратива с поздравлениями, конкурсами и праздничной атмосферой.'
  },
  'event-corp-2': {
    title: 'День рождения компании',
    description: 'Торжественная съёмка юбилея компании с речами руководства, награждениями и развлекательной программой.'
  },
  'event-corp-3': {
    title: 'Team building',
    description: 'Динамичная съёмка командообразующих активностей на природе или в специальных локациях.'
  },
  'event-private-1': {
    title: 'Свадьбы',
    description: 'Художественная свадебная видеосъёмка с красивым монтажом и музыкальным сопровождением.'
  },
  'event-private-2': {
    title: 'Дни рождения',
    description: 'Праздничная съёмка дня рождения с гостями, поздравлениями и эмоциями именинника.'
  },
  'event-private-3': {
    title: 'Юбилеи',
    description: 'Торжественная съёмка юбилейного торжества с семейной историей и тёплой атмосферой.'
  },
  'post-basic-1': {
    title: 'Склейка материала',
    description: 'Базовый монтаж с вырезанием лишнего, склейкой лучших моментов и выстраиванием логичной структуры.'
  },
  'post-basic-2': {
    title: 'Цветокоррекция',
    description: 'Профессиональная цветокоррекция для придания видео нужного настроения и визуального стиля.'
  },
  'post-basic-3': {
    title: 'Звуковой дизайн',
    description: 'Работа со звуком: очистка от шумов, сведение, добавление музыки и звуковых эффектов.'
  },
  'post-adv-1': {
    title: 'Multi-cam монтаж',
    description: 'Синхронизация и монтаж материала с нескольких камер для создания динамичного видео.'
  },
  'post-adv-2': {
    title: 'Спецэффекты',
    description: 'Добавление визуальных эффектов: explosions, particles, magic effects и другие VFX.'
  },
  'post-adv-3': {
    title: 'Композитинг',
    description: 'Сложная работа со слоями, масками и композитинг различных элементов в единую сцену.'
  },
  'anim-2d-1': {
    title: 'Моушн-дизайн',
    description: 'Анимированная графика для оживления статичных элементов: иконок, текста, диаграмм.'
  },
  'anim-2d-2': {
    title: 'Инфографика',
    description: 'Анимированная инфографика для наглядного представления данных, статистики и процессов.'
  },
  'anim-2d-3': {
    title: 'Персонажная анимация',
    description: '2D анимация персонажей для создания объясняющих видео и рекламных роликов.'
  },
  'anim-3d-1': {
    title: 'Визуализация продукта',
    description: 'Фотореалистичная 3D визуализация продукта для демонстрации со всех сторон и в разных конфигурациях.'
  },
  'anim-3d-2': {
    title: 'Архитектурная визуализация',
    description: '3D визуализация архитектурных объектов, интерьеров и экстерьеров.'
  },
  'anim-3d-3': {
    title: '3D персонажи',
    description: 'Создание и анимация 3D персонажей для игр, рекламы и мультимедийных проектов.'
  },
  'graph-titles-1': {
    title: 'Открывающая заставка',
    description: 'Эффектная заставка для начала видео с логотипом и названием проекта.'
  },
  'graph-titles-2': {
    title: 'Титры',
    description: 'Стильное оформление титров с именами участников, съёмочной группы и партнёров.'
  },
  'graph-titles-3': {
    title: 'Концовка',
    description: 'Финальная заставка с контактами, призывом к действию и благодарностями.'
  },
  'graph-lower-1': {
    title: 'Имена спикеров',
    description: 'Lower thirds с именами и должностями спикеров для интервью и выступлений.'
  },
  'graph-lower-2': {
    title: 'Информационные плашки',
    description: 'Анимированные плашки с важной информацией, статистикой и ключевыми моментами.'
  },
  'graph-lower-3': {
    title: 'Логотипы партнёров',
    description: 'Элегантная анимация логотипов партнёров и спонсоров мероприятия.'
  },
  'social-ig-1': {
    title: 'Reels',
    description: 'Вертикальные короткие видео для Instagram Reels с трендовыми эффектами и переходами.'
  },
  'social-ig-2': {
    title: 'Stories',
    description: 'Контент для Instagram Stories с интерактивными элементами и стикерами.'
  },
  'social-ig-3': {
    title: 'IGTV',
    description: 'Длинные вертикальные видео для IGTV с качественным контентом и оформлением.'
  },
  'social-yt-1': {
    title: 'Полноформатные видео',
    description: 'Горизонтальные видео для YouTube с интро, аутро, заставками и красивым монтажом.'
  },
  'social-yt-2': {
    title: 'Shorts',
    description: 'Короткие вертикальные видео для YouTube Shorts, оптимизированные для мобильного просмотра.'
  },
  'social-yt-3': {
    title: 'Стримы',
    description: 'Оформление и техническая поддержка прямых трансляций на YouTube.'
  },
  'social-tt-1': {
    title: 'Вирусные ролики',
    description: 'Цепляющие видео для TikTok с расчётом на виральность и максимальный охват.'
  },
  'social-tt-2': {
    title: 'Челленджи',
    description: 'Участие в популярных челленджах TikTok с креативным подходом и брендированием.'
  },
  'social-tt-3': {
    title: 'Тренды',
    description: 'Быстрая адаптация актуальных трендов TikTok под ваш бренд и продукт.'
  },
  'expert-int-1': {
    title: 'Студийное интервью',
    description: 'Профессиональная съёмка интервью в студии с качественным светом и звуком.'
  },
  'expert-int-2': {
    title: 'Выездное интервью',
    description: 'Съёмка интервью на локации: в офисе, на производстве или в любом другом месте.'
  },
  'expert-int-3': {
    title: 'Онлайн интервью',
    description: 'Запись онлайн-интервью с качественной обработкой звука и изображения.'
  },
  'expert-pod-1': {
    title: 'Видеоподкаст',
    description: 'Многокамерная съёмка подкаста с качественным звуком и удобным форматом для публикации.'
  },
  'expert-pod-2': {
    title: 'Аудиоподкаст',
    description: 'Профессиональная звукозапись подкаста с мастерингом и оформлением обложки.'
  },
  'expert-pod-3': {
    title: 'Live подкаст',
    description: 'Прямые эфиры подкастов с техническим обеспечением и возможностью взаимодействия с аудиторией.'
  },
  'image-doc-1': {
    title: 'Короткометражка',
    description: 'Документальный короткометражный фильм (15-30 минут) с глубоким погружением в тему.'
  },
  'image-doc-2': {
    title: 'Полнометражка',
    description: 'Полноценный документальный фильм (60-90+ минут) с историей, героями и драматургией.'
  },
  'image-doc-3': {
    title: 'Сериал',
    description: 'Документальный сериал из нескольких эпизодов, раскрывающих тему с разных сторон.'
  },
  'image-cinema-1': {
    title: 'Художественный фильм',
    description: 'Кинематографичный имиджевый проект с игровыми элементами и профессиональными актёрами.'
  },
  'image-cinema-2': {
    title: 'Клип',
    description: 'Музыкальный клип или имиджевое видео с художественным подходом и креативной концепцией.'
  },
  'image-cinema-3': {
    title: 'Fashion film',
    description: 'Стильный fashion-фильм для брендов одежды и аксессуаров с акцентом на эстетику.'
  }
};

// Обработка кликов по элементам видео
document.querySelectorAll('.video-item').forEach(item => {
  item.addEventListener('click', function() {
    const videoId = this.getAttribute('data-video');
    const data = videoData[videoId];
    
    if (data) {
      videoTitle.textContent = data.title;
      videoDescription.textContent = data.description;
      videoOverlay.classList.add('active');
      document.body.style.overflow = 'hidden'; // Блокируем прокрутку фона
    }
  });
});

// Закрытие overlay
videoClose.addEventListener('click', closeVideoOverlay);
videoOverlay.addEventListener('click', function(e) {
  if (e.target === videoOverlay) {
    closeVideoOverlay();
  }
});

// Закрытие по ESC
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && videoOverlay.classList.contains('active')) {
    closeVideoOverlay();
  }
});

function closeVideoOverlay() {
  videoOverlay.classList.remove('active');
  document.body.style.overflow = ''; // Возвращаем прокрутку
}

// Инициализация Swiper (карусель)
const swiper = new Swiper('.mySwiper', {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
});

// Обработка формы
const submitBtn = document.getElementById('submitBtn');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const phone = document.getElementById('phone');

submitBtn.addEventListener('click', () => {
  if (firstName.value.trim() === '' || lastName.value.trim() === '' || phone.value.trim() === '') {
    alert('Пожалуйста, заполните все поля!');
    return;
  }

  alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
  
  // Очистка полей
  firstName.value = '';
  lastName.value = '';
  phone.value = '';
});

// Изменение прозрачности header при прокрутке
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 100) {
    header.style.background = 'rgba(255, 255, 255, 0.8)';
    header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
  } else {
    header.style.background = 'rgba(255, 255, 255, 1)';
    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
  }
});
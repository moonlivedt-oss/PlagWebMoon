const INDUSTRY_TEMPLATES = {
    blank: {
        label: 'Чистый старт',
        icon: '🆕',
        description: 'Начать с нуля без преднастроек',
        theme: 'modern',
        stylePreset: 'modern',
        fontPreset: 'sans',
        sections: []
    },
    restaurant: {
        label: 'Ресторан / Кафе',
        icon: '🍽',
        description: 'Меню, атмосфера, бронирование столиков',
        theme: 'sunset',
        stylePreset: 'modern',
        fontPreset: 'elegant',
        sections: [
            { type: 'hero', layout: 'split-right', content: { badge: 'Открыто с 1998 года', title: 'Вкус, который запоминается', subtitle: 'Уютная кухня в самом сердце города. Сезонное меню, авторские блюда, тёплая атмосфера.', buttonText: 'Забронировать столик', buttonTextSecondary: 'Меню' }},
            { type: 'about', layout: 'two-column', content: { eyebrow: 'О нас', title: 'История нашей кухни', content: 'Мы любим готовить и любим, когда гостям вкусно. Каждое блюдо — это отражение наших путешествий и поисков лучших ингредиентов у местных фермеров.' }},
            { type: 'services', layout: 'cards-grid', content: { title: 'Наше меню', items: [
                { title: 'Завтраки', description: 'С 8:00 до 12:00. Каши, омлеты, бенедикты' },
                { title: 'Бизнес-ланч', description: 'С 12:00 до 16:00. Три блюда за фиксированную цену' },
                { title: 'Ужин', description: 'Авторские блюда, дегустационное меню' }
            ]}},
            { type: 'gallery', layout: 'grid', content: { title: 'Атмосфера' }},
            { type: 'testimonials', layout: 'grid', content: { title: 'Отзывы гостей' }},
            { type: 'locations', layout: 'cards', content: { title: 'Где нас найти' }},
            { type: 'contact', content: { title: 'Бронирование' }}
        ]
    },
    saas: {
        label: 'IT / SaaS',
        icon: '💻',
        description: 'Продукт, фичи, тарифы, демо',
        theme: 'modern',
        stylePreset: 'modern',
        fontPreset: 'sans',
        sections: [
            { type: 'hero', layout: 'centered', content: { badge: '🚀 Новая версия 2.0', title: 'Управляйте задачами без хаоса', subtitle: 'Облачная платформа для команд, которые ценят своё время. Бесплатно для команд до 5 человек.', buttonText: 'Начать бесплатно', buttonTextSecondary: 'Посмотреть демо' }},
            { type: 'partners', content: { title: 'Нам доверяют команды из' }},
            { type: 'features', layout: 'alternating', content: { title: 'Всё, что нужно для работы' }},
            { type: 'process', layout: 'steps', content: { title: 'Как это работает' }},
            { type: 'stats', content: { title: 'Цифры, которые говорят за нас' }},
            { type: 'pricing', layout: 'cards', content: { title: 'Простые тарифы' }},
            { type: 'testimonials', layout: 'single-large', content: { title: 'Что говорят клиенты' }},
            { type: 'faq', content: { title: 'Частые вопросы' }},
            { type: 'cta', layout: 'banner', content: { title: 'Готовы попробовать?', subtitle: '14 дней бесплатно, карта не нужна' }}
        ]
    },
    medical: {
        label: 'Медицина / Клиника',
        icon: '🏥',
        description: 'Врачи, услуги, запись на приём',
        theme: 'ocean',
        stylePreset: 'minimal',
        fontPreset: 'sans',
        sections: [
            { type: 'hero', layout: 'split-left', content: { badge: 'Лицензия №123456', title: 'Современная медицина с заботой о вас', subtitle: 'Опытные врачи, точная диагностика, индивидуальный подход к каждому пациенту.', buttonText: 'Записаться на приём', buttonTextSecondary: 'Наши услуги' }},
            { type: 'stats', content: { title: 'Наша клиника в цифрах', items: [
                { value: 25, label: 'Лет работы', suffix: '+' },
                { value: 40, label: 'Специалистов', suffix: '' },
                { value: 50000, label: 'Пациентов', suffix: '+' },
                { value: 98, label: 'Положительных отзывов', suffix: '%' }
            ]}},
            { type: 'services', layout: 'numbered', content: { title: 'Направления' }},
            { type: 'team', layout: 'cards-detailed', content: { title: 'Наши врачи' }},
            { type: 'awards', content: { title: 'Сертификаты и лицензии' }},
            { type: 'faq', content: { title: 'Часто задаваемые вопросы' }},
            { type: 'locations', layout: 'cards', content: { title: 'Адреса' }},
            { type: 'contact', content: { title: 'Запись на приём' }}
        ]
    },
    education: {
        label: 'Образование / Курсы',
        icon: '🎓',
        description: 'Программа, преподаватели, отзывы',
        theme: 'purple',
        stylePreset: 'modern',
        fontPreset: 'display',
        sections: [
            { type: 'hero', layout: 'centered', content: { badge: 'Старт нового потока 1 сентября', title: 'Освойте профессию мечты за 6 месяцев', subtitle: 'Онлайн-курсы с поддержкой кураторов, реальными проектами и гарантией трудоустройства.', buttonText: 'Записаться на курс', buttonTextSecondary: 'Программа' }},
            { type: 'stats', content: { title: 'Наша статистика' }},
            { type: 'features', layout: 'grid', content: { title: 'Почему мы' }},
            { type: 'process', layout: 'steps', content: { title: 'Как проходит обучение' }},
            { type: 'services', layout: 'cards-grid', content: { title: 'Программа курса' }},
            { type: 'team', layout: 'grid', content: { title: 'Преподаватели' }},
            { type: 'testimonials', layout: 'grid', content: { title: 'Отзывы выпускников' }},
            { type: 'pricing', layout: 'cards', content: { title: 'Тарифы' }},
            { type: 'faq', content: { title: 'Частые вопросы' }},
            { type: 'form', content: { title: 'Оставить заявку' }}
        ]
    },
    fitness: {
        label: 'Фитнес / Спортзал',
        icon: '💪',
        description: 'Тренировки, тренеры, абонементы',
        theme: 'vibrant',
        stylePreset: 'bold',
        fontPreset: 'bold',
        sections: [
            { type: 'hero', layout: 'split-right', content: { badge: 'Первая тренировка бесплатно', title: 'СИЛА В ТЕБЕ', subtitle: 'Современный зал, лучшие тренеры, программы под любые цели — от похудения до соревнований.', buttonText: 'Записаться на тренировку', buttonTextSecondary: 'Расписание' }},
            { type: 'services', layout: 'cards-grid', content: { title: 'Направления тренировок' }},
            { type: 'features', layout: 'icon-list', content: { title: 'Что входит в абонемент' }},
            { type: 'team', layout: 'cards-detailed', content: { title: 'Наши тренеры' }},
            { type: 'gallery', layout: 'masonry', content: { title: 'Наш зал' }},
            { type: 'pricing', layout: 'cards', content: { title: 'Абонементы' }},
            { type: 'testimonials', layout: 'grid', content: { title: 'Истории учеников' }},
            { type: 'cta', layout: 'banner', content: { title: 'Готов начать?', subtitle: 'Пробная тренировка бесплатно' }}
        ]
    },
    agency: {
        label: 'Агентство / Студия',
        icon: '🎨',
        description: 'Услуги, кейсы, команда',
        theme: 'creative',
        stylePreset: 'bold',
        fontPreset: 'display',
        sections: [
            { type: 'hero', layout: 'minimal', content: { title: 'Создаём бренды, которые помнят', subtitle: 'Дизайн-студия полного цикла. От идеи до запуска.', buttonText: 'Обсудить проект', buttonTextSecondary: 'Кейсы' }},
            { type: 'partners', content: { title: 'С кем работали' }},
            { type: 'services', layout: 'numbered', content: { title: 'Что мы умеем' }},
            { type: 'gallery', layout: 'masonry', content: { title: 'Избранные работы' }},
            { type: 'process', layout: 'steps', content: { title: 'Как мы работаем' }},
            { type: 'team', layout: 'grid', content: { title: 'Команда' }},
            { type: 'testimonials', layout: 'single-large', content: { title: 'Отзывы клиентов' }},
            { type: 'awards', content: { title: 'Наши награды' }},
            { type: 'cta', layout: 'split', content: { title: 'Расскажите о вашем проекте' }}
        ]
    },
    ecommerce: {
        label: 'Магазин / Бренд',
        icon: '🛍',
        description: 'Товары, преимущества, доставка',
        theme: 'rose',
        stylePreset: 'modern',
        fontPreset: 'elegant',
        sections: [
            { type: 'hero', layout: 'split-right', content: { badge: 'Новая коллекция', title: 'Стиль, который остаётся с вами', subtitle: 'Авторские украшения ручной работы. Бесплатная доставка по миру.', buttonText: 'В каталог', buttonTextSecondary: 'О бренде' }},
            { type: 'gallery', layout: 'masonry', content: { title: 'Коллекция' }},
            { type: 'features', layout: 'grid', content: { title: 'Почему нас выбирают', items: [
                { icon: '✨', title: 'Ручная работа', description: 'Каждое изделие создаётся мастером' },
                { icon: '🚚', title: 'Бесплатная доставка', description: 'По всему миру от $50' },
                { icon: '💎', title: 'Гарантия качества', description: '2 года на все украшения' },
                { icon: '↩️', title: 'Лёгкий возврат', description: '30 дней на возврат без вопросов' }
            ]}},
            { type: 'comparison', content: { title: 'Сравните сами' }},
            { type: 'testimonials', layout: 'grid', content: { title: 'Отзывы покупателей' }},
            { type: 'banner', content: { title: '🎁 Скидка 15% на первый заказ', subtitle: 'По промокоду WELCOME15', buttonText: 'Получить скидку' }},
            { type: 'newsletter', content: { title: 'Будьте в курсе новинок' }},
            { type: 'contact', content: { title: 'Связь с нами' }}
        ]
    },
    portfolio: {
        label: 'Портфолио / Личный сайт',
        icon: '👤',
        description: 'Я, мои работы, контакты',
        theme: 'minimal',
        stylePreset: 'minimal',
        fontPreset: 'serif',
        sections: [
            { type: 'hero', layout: 'minimal', content: { title: 'Имя Фамилия', subtitle: 'Дизайнер, фотограф и любитель красивых деталей', buttonText: 'Посмотреть работы', buttonTextSecondary: 'Написать' }},
            { type: 'about', layout: 'two-column', content: { eyebrow: 'Обо мне', title: 'Привет, я творю' }},
            { type: 'gallery', layout: 'masonry', content: { title: 'Избранные работы' }},
            { type: 'timeline', content: { title: 'Мой путь' }},
            { type: 'awards', content: { title: 'Награды и публикации' }},
            { type: 'testimonials', layout: 'single-large', content: { title: 'Что обо мне говорят' }},
            { type: 'social', content: { title: 'Социальные сети' }},
            { type: 'contact', content: { title: 'Свяжитесь со мной' }}
        ]
    },
    realEstate: {
        label: 'Недвижимость',
        icon: '🏠',
        description: 'Объекты, агентство, подбор жилья',
        theme: 'corporate',
        stylePreset: 'minimal',
        fontPreset: 'sans',
        sections: [
            { type: 'hero', layout: 'split-left', content: { badge: 'Более 500 объектов в базе', title: 'Дом, который вы искали', subtitle: 'Покупка, продажа и аренда жилой и коммерческой недвижимости. Полное юридическое сопровождение сделки.', buttonText: 'Смотреть объекты', buttonTextSecondary: 'Оставить заявку' }},
            { type: 'stats', content: { title: 'Агентство в цифрах' }},
            { type: 'services', layout: 'cards-grid', content: { title: 'Наши услуги', items: [
                { title: 'Покупка', description: 'Поможем найти и оформить идеальный вариант' },
                { title: 'Продажа', description: 'Выгодная продажа объекта в короткие сроки' },
                { title: 'Аренда', description: 'Подбор и сопровождение договоров аренды' }
            ]}},
            { type: 'gallery', layout: 'grid', content: { title: 'Объекты в продаже' }},
            { type: 'process', layout: 'steps', content: { title: 'Как мы работаем' }},
            { type: 'testimonials', layout: 'grid', content: { title: 'Отзывы клиентов' }},
            { type: 'faq', content: { title: 'Частые вопросы' }},
            { type: 'locations', layout: 'cards', content: { title: 'Наши офисы' }},
            { type: 'contact', content: { title: 'Подбор объекта' }}
        ]
    },
    legal: {
        label: 'Юридические услуги',
        icon: '⚖',
        description: 'Юрист, адвокат, консультации',
        theme: 'midnight',
        stylePreset: 'minimal',
        fontPreset: 'serif',
        sections: [
            { type: 'hero', layout: 'centered', content: { badge: 'Практика с 2009 года', title: 'Защита ваших интересов — наша работа', subtitle: 'Юридическая помощь физическим и юридическим лицам. Первая консультация бесплатно.', buttonText: 'Получить консультацию', buttonTextSecondary: 'Направления' }},
            { type: 'stats', content: { title: 'Опыт, которому доверяют' }},
            { type: 'services', layout: 'numbered', content: { title: 'Направления практики' }},
            { type: 'team', layout: 'cards-detailed', content: { title: 'Наши юристы' }},
            { type: 'awards', content: { title: 'Признание и сертификаты' }},
            { type: 'testimonials', layout: 'single-large', content: { title: 'Что говорят клиенты' }},
            { type: 'faq', content: { title: 'Частые вопросы' }},
            { type: 'contact', content: { title: 'Бесплатная консультация' }}
        ]
    },
    beauty: {
        label: 'Салон красоты / SPA',
        icon: '💅',
        description: 'Услуги, мастера, запись онлайн',
        theme: 'blush',
        stylePreset: 'modern',
        fontPreset: 'elegant',
        sections: [
            { type: 'hero', layout: 'split-right', content: { badge: 'Премиальная косметика', title: 'Красота начинается здесь', subtitle: 'Стрижки, окрашивание, маникюр и SPA-процедуры в атмосфере уюта и заботы.', buttonText: 'Записаться онлайн', buttonTextSecondary: 'Услуги и цены' }},
            { type: 'services', layout: 'cards-grid', content: { title: 'Услуги', items: [
                { title: 'Парикмахерские услуги', description: 'Стрижки, окрашивание, укладки' },
                { title: 'Ногтевой сервис', description: 'Маникюр, педикюр, покрытие' },
                { title: 'SPA и массаж', description: 'Уход за лицом и телом' }
            ]}},
            { type: 'gallery', layout: 'masonry', content: { title: 'Наши работы' }},
            { type: 'team', layout: 'grid', content: { title: 'Мастера салона' }},
            { type: 'pricing', layout: 'cards', content: { title: 'Цены на услуги' }},
            { type: 'testimonials', layout: 'grid', content: { title: 'Отзывы клиенток' }},
            { type: 'banner', content: { title: '✨ Скидка 20% на первый визит', subtitle: 'Запишитесь в этом месяце', buttonText: 'Записаться' }},
            { type: 'contact', content: { title: 'Запись в салон' }}
        ]
    },
    construction: {
        label: 'Строительство / Ремонт',
        icon: '🏗',
        description: 'Работы под ключ, смета, портфолио объектов',
        theme: 'gold',
        stylePreset: 'bold',
        fontPreset: 'bold',
        sections: [
            { type: 'hero', layout: 'split-left', content: { badge: 'На рынке 15 лет', title: 'Строим и ремонтируем под ключ', subtitle: 'От проекта до сдачи объекта. Гарантия на все виды работ до 5 лет.', buttonText: 'Рассчитать стоимость', buttonTextSecondary: 'Наши работы' }},
            { type: 'services', layout: 'cards-grid', content: { title: 'Виды работ' }},
            { type: 'process', layout: 'steps', content: { title: 'Этапы работы' }},
            { type: 'gallery', layout: 'grid', content: { title: 'Завершённые объекты' }},
            { type: 'stats', content: { title: 'Компания в цифрах' }},
            { type: 'team', layout: 'grid', content: { title: 'Наша команда' }},
            { type: 'testimonials', layout: 'grid', content: { title: 'Отзывы заказчиков' }},
            { type: 'faq', content: { title: 'Частые вопросы' }},
            { type: 'form', content: { title: 'Бесплатный расчёт стоимости' }}
        ]
    },
    wedding: {
        label: 'Свадьбы и праздники',
        icon: '💍',
        description: 'Организация мероприятий, портфолио, пакеты услуг',
        theme: 'lavender',
        stylePreset: 'modern',
        fontPreset: 'elegant',
        sections: [
            { type: 'hero', layout: 'centered', content: { badge: 'Свадьбы мечты с 2015 года', title: 'Ваш идеальный день без забот', subtitle: 'Полная организация свадеб и праздников — от концепции до последнего тоста.', buttonText: 'Обсудить мероприятие', buttonTextSecondary: 'Портфолио' }},
            { type: 'gallery', layout: 'masonry', content: { title: 'Наши свадьбы' }},
            { type: 'services', layout: 'cards-grid', content: { title: 'Что мы организуем' }},
            { type: 'process', layout: 'steps', content: { title: 'Как мы готовим праздник' }},
            { type: 'testimonials', layout: 'single-large', content: { title: 'Истории молодожёнов' }},
            { type: 'pricing', layout: 'cards', content: { title: 'Пакеты услуг' }},
            { type: 'faq', content: { title: 'Частые вопросы' }},
            { type: 'contact', content: { title: 'Расскажите о вашем празднике' }}
        ]
    },
    travel: {
        label: 'Путешествия / Турагентство',
        icon: '✈',
        description: 'Туры, направления, бронирование',
        theme: 'sky',
        stylePreset: 'modern',
        fontPreset: 'display',
        sections: [
            { type: 'hero', layout: 'split-right', content: { badge: 'Туры по всему миру', title: 'Путешествуйте без забот', subtitle: 'Подбор туров, бронирование отелей и авиабилетов, визовая поддержка под ключ.', buttonText: 'Подобрать тур', buttonTextSecondary: 'Популярные направления' }},
            { type: 'gallery', layout: 'grid', content: { title: 'Популярные направления' }},
            { type: 'features', layout: 'grid', content: { title: 'Почему с нами' }},
            { type: 'process', layout: 'steps', content: { title: 'Как мы работаем' }},
            { type: 'pricing', layout: 'cards', content: { title: 'Готовые туры' }},
            { type: 'testimonials', layout: 'grid', content: { title: 'Отзывы туристов' }},
            { type: 'faq', content: { title: 'Частые вопросы' }},
            { type: 'newsletter', content: { title: 'Узнавайте о горящих турах первыми' }},
            { type: 'contact', content: { title: 'Подбор тура' }}
        ]
    },
    nonprofit: {
        label: 'Благотворительность / НКО',
        icon: '🤲',
        description: 'Фонд, проекты помощи, пожертвования',
        theme: 'forest',
        stylePreset: 'minimal',
        fontPreset: 'sans',
        sections: [
            { type: 'hero', layout: 'centered', content: { badge: 'Помогаем с 2012 года', title: 'Вместе мы можем больше', subtitle: 'Благотворительный фонд помощи детям. Каждое пожертвование меняет чью-то жизнь.', buttonText: 'Помочь сейчас', buttonTextSecondary: 'Наши проекты' }},
            { type: 'stats', content: { title: 'Что мы уже сделали' }},
            { type: 'services', layout: 'cards-grid', content: { title: 'Наши программы' }},
            { type: 'process', layout: 'steps', content: { title: 'Как работает пожертвование' }},
            { type: 'team', layout: 'grid', content: { title: 'Команда фонда' }},
            { type: 'testimonials', layout: 'grid', content: { title: 'Истории, которые мы изменили' }},
            { type: 'partners', content: { title: 'Нам помогают' }},
            { type: 'faq', content: { title: 'Частые вопросы' }},
            { type: 'form', content: { title: 'Стать волонтёром или донором' }}
        ]
    },
    mobileApp: {
        label: 'Мобильное приложение',
        icon: '📱',
        description: 'Лендинг приложения, фичи, ссылки на стор',
        theme: 'electric',
        stylePreset: 'modern',
        fontPreset: 'display',
        sections: [
            { type: 'hero', layout: 'centered', content: { badge: '⭐ 4.8 в App Store и Google Play', title: 'Ваши финансы под контролем', subtitle: 'Приложение для учёта расходов, бюджета и накоплений. Простое, быстрое, бесплатное.', buttonText: 'Скачать приложение', buttonTextSecondary: 'Узнать больше' }},
            { type: 'features', layout: 'alternating', content: { title: 'Возможности приложения' }},
            { type: 'stats', content: { title: 'Приложением уже пользуются' }},
            { type: 'process', layout: 'steps', content: { title: 'Как начать' }},
            { type: 'testimonials', layout: 'grid', content: { title: 'Отзывы пользователей' }},
            { type: 'pricing', layout: 'cards', content: { title: 'Тарифы' }},
            { type: 'faq', content: { title: 'Частые вопросы' }},
            { type: 'cta', layout: 'banner', content: { title: 'Скачайте прямо сейчас', subtitle: 'Доступно на iOS и Android' }}
        ]
    }
};

module.exports = INDUSTRY_TEMPLATES;

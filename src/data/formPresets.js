const FORM_PRESETS = {
    contact: {
        label: 'Обратная связь',
        title: 'Свяжитесь с нами',
        subtitle: 'Ответим в течение рабочего дня',
        buttonText: 'Отправить',
        fields: [
            { name: 'name', label: 'Имя', type: 'text', required: true, placeholder: 'Ваше имя' },
            { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'you@example.com', pattern: '^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$', errorMessage: 'Введите корректный email' },
            { name: 'message', label: 'Сообщение', type: 'textarea', required: true, placeholder: 'Расскажите подробнее', min: 10 }
        ]
    },
    lead: {
        label: 'Заявка / Лид',
        title: 'Оставьте заявку',
        subtitle: 'Перезвоним в течение 30 минут',
        buttonText: 'Оставить заявку',
        fields: [
            { name: 'name', label: 'Имя', type: 'text', required: true, placeholder: 'Как к вам обращаться' },
            { name: 'phone', label: 'Телефон', type: 'tel', required: true, placeholder: '+7 (___) ___-__-__', pattern: '^[+]?[0-9\\s\\(\\)-]{7,}$', errorMessage: 'Введите корректный номер телефона' },
            { name: 'service', label: 'Интересующая услуга', type: 'select', required: false, options: 'Услуга 1\nУслуга 2\nУслуга 3\nДругое' },
            { name: 'preferred_time', label: 'Удобное время для звонка', type: 'time', required: false },
            { name: 'consent', label: 'Согласен на обработку персональных данных', type: 'checkbox', required: true }
        ]
    },
    survey: {
        label: 'Опрос',
        title: 'Помогите нам стать лучше',
        subtitle: 'Это займёт меньше минуты',
        buttonText: 'Отправить ответы',
        fields: [
            { name: 'rating', label: 'Как бы вы оценили наш сервис?', type: 'rating', required: true, max: 5 },
            { name: 'usage_freq', label: 'Как часто пользуетесь?', type: 'radio', required: true, options: 'Впервые\nИногда\nРегулярно\nКаждый день' },
            { name: 'features', label: 'Что вам важно? (можно несколько)', type: 'checkboxes', required: false, options: 'Цена\nКачество\nСкорость\nПоддержка\nДизайн' },
            { name: 'feedback', label: 'Комментарий', type: 'textarea', required: false, placeholder: 'Что улучшить?' }
        ]
    },
    brief: {
        label: 'Бриф проекта',
        title: 'Расскажите о проекте',
        subtitle: 'Подготовим коммерческое предложение',
        buttonText: 'Отправить бриф',
        fields: [
            { name: 'company', label: 'Компания', type: 'text', required: true, placeholder: 'Название организации' },
            { name: 'name', label: 'Контактное лицо', type: 'text', required: true, placeholder: 'Имя Фамилия' },
            { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'work@company.com' },
            { name: 'project_type', label: 'Тип проекта', type: 'select', required: true, options: 'Сайт\nМобильное приложение\nДизайн\nКонсалтинг\nДругое' },
            { name: 'budget', label: 'Бюджет, тыс. ₽', type: 'range', required: false, min: 50, max: 1000, step: 50 },
            { name: 'deadline', label: 'Желаемая дата старта', type: 'date', required: false },
            { name: 'brief_file', label: 'Файл с подробным брифом', type: 'file', required: false },
            { name: 'description', label: 'Опишите задачу', type: 'textarea', required: true, placeholder: 'Цели, целевая аудитория, референсы…', min: 30 }
        ]
    }
};

module.exports = FORM_PRESETS;

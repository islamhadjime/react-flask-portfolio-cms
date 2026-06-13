
export type Language = 'ru' | 'en';

export interface Translations {
  hero: {
    pretitle: string;
    brandName: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    buttonPrimary: string;
    buttonSecondary: string;
    stats: Array<{ value: string; label: string }>;
  };
  services: {
    pretitle: string;
    title: string;
    subtitle: string;
    bottomText: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  projects: {
    pretitle: string;
    title: string;
  };
  news: {
    pretitle: string;
    title: string;
  };
  contact: {
    messageError: string;
    emailError: string;
    nameError: string;
    pretitle: string;
    title: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    sendButton: string;
    sending: string;
    successMessage: string;
    telegram: string;
    note: string;
  };
  nav: {
    services: string;
    projects: string;
    news: string;
    contact: string;
  };
}

export const translations: Record<Language, Translations> = {
  ru: {
    hero: {
      pretitle: "Студия цифровых решений",
      brandName: "Digital Studio",
      titleLine1: "Digital",
      titleLine2: "Studio",
      description: " — это команда профессионалов, создающих современные веб-сайты, мобильные приложения для iOS и Android, а также внедряющих AI-решения в бизнес-процессы.",
      buttonPrimary: "Наши проекты",
      buttonSecondary: "Связаться с нами",
      stats: [
        { value: "5+", label: "лет опыта" },
        { value: "50+", label: "проектов" },
        { value: "24/7", label: "поддержка" }
      ]
    },
    services: {
      pretitle: "Услуги",
      title: "Что мы создаём",
      subtitle: "Полный цикл разработки — от идеи до запуска и поддержки",
      bottomText: " — полный стек технологий: от мобильной разработки под iOS/Android до внедрения AI в веб-проекты. Создаём продукты, которые работают на всех устройствах и удивляют пользователей.",
      items: [
        {
          title: "Веб-разработка",
          description: "Создаём высоконагруженные SPA и SSR-приложения на React, Next.js с безупречным UX и производительностью."
        },
        {
          title: "Мобильные приложения",
          description: "Разрабатываем нативные и кроссплатформенные приложения для iOS и Android. React Native, Flutter, Swift, Kotlin."
        },
        {
          title: "AI-интеграции",
          description: "Внедряем AI/ML модели в ваши продукты: генерация контента, аналитика данных, чат-боты, автоматизация процессов."
        }
      ]
    },
    projects: {
      pretitle: "Портфолио",
      title: "Наши проекты"
    },
    news: {
      pretitle: "Новости",
      title: "Последние новости"
    },
    contact: {
      pretitle: "Связаться",
      title: "Контакты",
      namePlaceholder: "Ваше имя",
      emailPlaceholder: "Email",
      messagePlaceholder: "Сообщение",
      sendButton: "Отправить",
      sending: "Отправка...",
      successMessage: "Сообщение отправлено! Мы свяжемся с вами.",
      telegram: "Telegram",
      note: "Обычно отвечаем в течение 24 часов. Расскажите о вашем проекте — мы предложим лучшее решение.",
      nameError: "Введите ваше имя",
      emailError: "Введите корректный email адрес",
      messageError: "Введите ваше сообщение"
    },
    nav: {
      services: "Услуги",
      projects: "Проекты",
      news: "Новости",
      contact: "Контакты"
    }
  },
  en: {
    hero: {
      pretitle: "Digital Solutions Studio",
      brandName: "Digital Studio",
      titleLine1: "Digital",
      titleLine2: "Studio",
      description: " — is a team of professionals creating modern websites, mobile apps for iOS and Android, and implementing AI solutions into business processes.",
      buttonPrimary: "Our Projects",
      buttonSecondary: "Contact Us",
      stats: [
        { value: "5+", label: "years of experience" },
        { value: "50+", label: "projects" },
        { value: "24/7", label: "support" }
      ]
    },
    services: {
      pretitle: "Services",
      title: "What We Create",
      subtitle: "Full cycle development — from idea to launch and support",
      bottomText: " — full technology stack: from mobile development for iOS/Android to AI implementation in web projects. We create products that work on all devices and impress users.",
      items: [
        {
          title: "Web Development",
          description: "Building high-load SPA and SSR applications with React, Next.js with flawless UX and performance."
        },
        {
          title: "Mobile Apps",
          description: "Developing native and cross-platform apps for iOS and Android. React Native, Flutter, Swift, Kotlin."
        },
        {
          title: "AI Integration",
          description: "Implementing AI/ML models into your products: content generation, data analytics, chatbots, process automation."
        }
      ]
    },
    projects: {
      pretitle: "Portfolio",
      title: "Our Projects"
    },
    contact: {
      pretitle: "Get in Touch",
      title: "Contact",
      namePlaceholder: "Your name",
      emailPlaceholder: "Email",
      messagePlaceholder: "Message",
      sendButton: "Send",
      sending: "Sending...",
      successMessage: "Message sent! We'll get back to you.",
      telegram: "Telegram",
      note: "Usually respond within 24 hours. Tell us about your project — we'll suggest the best solution.",
      nameError: "Please enter your name",
      emailError: "Please enter a valid email address",
      messageError: "Please enter your message"
    },
    nav: {
      services: "Services",
      projects: "Projects",
      contact: "Contact"
    }
  }
};
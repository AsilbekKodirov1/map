import { Career, TestQuestion } from '../types';

export const careersData: Career[] = [
  {
    id: 'ai-engineer',
    title: {
      uz: 'Sun’iy intellekt (AI) muhandisi',
      ru: 'Инженер искусственного интеллекта (AI)',
      en: 'Artificial Intelligence Engineer',
    },
    category: 'tech',
    shortDesc: {
      uz: 'Neyron tarmoqlar, mashinaviy o‘qitish va aqlli tizimlarni yaratish.',
      ru: 'Создание нейросетей, моделей машинного обучения и интеллектуальных систем.',
      en: 'Design neural networks, machine learning models, and intelligent autonomous systems.',
    },
    fullDesc: {
      uz: 'AI muhandislari katta hajmdagi ma’lumotlarni tahlil qiluvchi, til va tasvirni tushunuvchi zamonaviy algoritmlarni ishlab chiqadilar.',
      ru: 'AI-инженеры разрабатывают современные алгоритмы для анализа больших данных, компьютерного зрения и обработки языка.',
      en: 'AI Engineers build and deploy scalable machine learning models powering next-generation software, robotics, and analytics.',
    },
    subjects: [
      { uz: 'Matematika', ru: 'Математика', en: 'Mathematics' },
      { uz: 'Informatika / Python', ru: 'Информатика / Python', en: 'Computer Science' },
      { uz: 'Ingliz tili', ru: 'Английский язык', en: 'English' },
    ],
    avgSalary: '$135,000 / yr',
    growth: '+36%',
    ieltsTarget: '7.0+',
    satTarget: '1480+',
    topUniversities: ['MIT', 'Stanford', 'ETH Zurich', 'Oxford'],
    tags: ['Python', 'Deep Learning', 'Data'],
  },
  {
    id: 'software-architect',
    title: {
      uz: 'Dasturiy ta’minot arxitektori',
      ru: 'Архитектор программного обеспечения',
      en: 'Software Systems Architect',
    },
    category: 'tech',
    shortDesc: {
      uz: 'Keng ko‘lamli bulutli platformalar va ilovalar arxitekturasini loyihalash.',
      ru: 'Проектирование масштабируемых облачных платформ и приложений.',
      en: 'Architect scalable cloud platforms, distributed systems, and high-reliability apps.',
    },
    fullDesc: {
      uz: 'Dasturiy ta’minot arxitektori millionlab foydalanuvchilar uchun tez va xavfsiz ishlaydigan tizimlar tuzilishini belgilaydi.',
      ru: 'Архитектор ПО определяет структуру высоконагруженных систем, обеспечивая скорость, безопасность и надёжность.',
      en: 'Software Architects design the core technical blueprint of global platforms, balancing performance, security, and scalability.',
    },
    subjects: [
      { uz: 'Informatika', ru: 'Информатика', en: 'Computer Science' },
      { uz: 'Matematika', ru: 'Математика', en: 'Mathematics' },
      { uz: 'Fizika', ru: 'Физика', en: 'Physics' },
    ],
    avgSalary: '$142,000 / yr',
    growth: '+25%',
    ieltsTarget: '7.0+',
    satTarget: '1450+',
    topUniversities: ['Stanford', 'MIT', 'Cambridge', 'NUS'],
    tags: ['Cloud', 'TypeScript', 'Systems'],
  },
  {
    id: 'biotech-researcher',
    title: {
      uz: 'Biotexnologiya va Tibbiyot tadqiqotchisi',
      ru: 'Биотехнологический и медицинский исследователь',
      en: 'Biotech & Medical Researcher',
    },
    category: 'medicine',
    shortDesc: {
      uz: 'Yangi dori vositalari, genetik terapiya va diagnostika usullarini yaratish.',
      ru: 'Разработка новых препаратов, генной терапии и методов диагностики.',
      en: 'Develop next-generation therapeutics, genomics tools, and precision medicine.',
    },
    fullDesc: {
      uz: 'Biotexnologlar zamonaviy laboratoriya va bioinformatika yordamida inson salomatligini saqlovchi innovatsion yechimlarni yaratadilar.',
      ru: 'Биотехнологи используют лабораторные методы и биоинформатику для создания инновационных решений в медицине.',
      en: 'Biotech researchers combine molecular biology and data science to pioneer life-saving treatments and diagnostics.',
    },
    subjects: [
      { uz: 'Biologiya', ru: 'Биология', en: 'Biology' },
      { uz: 'Kimyo', ru: 'Химия', en: 'Chemistry' },
      { uz: 'Matematika', ru: 'Математика', en: 'Mathematics' },
    ],
    avgSalary: '$105,000 / yr',
    growth: '+19%',
    ieltsTarget: '7.5+',
    satTarget: '1460+',
    topUniversities: ['Harvard', 'Oxford', 'Cambridge', 'Stanford'],
    tags: ['Genomics', 'Lab', 'Healthcare'],
  },
  {
    id: 'fintech-analyst',
    title: {
      uz: 'Moliyaviy tahlilchi & FinTech menejer',
      ru: 'Финансовый аналитик и FinTech-менеджер',
      en: 'Quantitative Finance & FinTech Analyst',
    },
    category: 'business',
    shortDesc: {
      uz: 'Global bozorlar, investitsiyalar va raqamli moliya strategiyalarini boshqarish.',
      ru: 'Управление инвестициями, глобальными рынками и цифровыми финансами.',
      en: 'Model global markets, venture investments, and next-gen financial products.',
    },
    fullDesc: {
      uz: 'Moliyaviy tahlilchilar yirik kompaniyalar va investitsiya fondlari uchun iqtisodiy prognozlar va strategik qarorlar tayyorlaydi.',
      ru: 'Финансовые аналитики готовят экономические прогнозы и инвестиционные стратегии для международных компаний.',
      en: 'Quantitative & FinTech analysts drive capital allocation, risk modeling, and digital banking innovation.',
    },
    subjects: [
      { uz: 'Matematika', ru: 'Математика', en: 'Mathematics' },
      { uz: 'Iqtisodiyot', ru: 'Экономика', en: 'Economics' },
      { uz: 'Ingliz tili', ru: 'Английский язык', en: 'English' },
    ],
    avgSalary: '$118,000 / yr',
    growth: '+17%',
    ieltsTarget: '7.0+',
    satTarget: '1440+',
    topUniversities: ['Harvard', 'Oxford', 'NUS', 'University of Toronto'],
    tags: ['Economics', 'FinTech', 'Strategy'],
  },
  {
    id: 'aerospace-engineer',
    title: {
      uz: 'Aerokosmik muhandis',
      ru: 'Аэрокосмический инженер',
      en: 'Aerospace & Robotics Engineer',
    },
    category: 'engineering',
    shortDesc: {
      uz: 'Sun’iy yo‘ldoshlar, uchuvchi apparatlar va robototexnika tizimlarini qurish.',
      ru: 'Проектирование спутников, летательных аппаратов и робототехники.',
      en: 'Design spacecraft, autonomous aerial vehicles, and advanced propulsion systems.',
    },
    fullDesc: {
      uz: 'Aerokosmik muhandislar fizika va ilg‘or materiallar asosida kelajak transporti va kosmik texnologiyalarni loyihalaydi.',
      ru: 'Аэрокосмические инженеры создают технологии будущего для авиации, космонавтики и робототехники.',
      en: 'Aerospace engineers apply aerodynamics, materials science, and control systems to build next-gen flight and space tech.',
    },
    subjects: [
      { uz: 'Fizika', ru: 'Физика', en: 'Physics' },
      { uz: 'Oliy matematika', ru: 'Высшая математика', en: 'Advanced Math' },
      { uz: 'Informatika', ru: 'Информатика', en: 'Computer Science' },
    ],
    avgSalary: '$126,000 / yr',
    growth: '+15%',
    ieltsTarget: '7.0+',
    satTarget: '1470+',
    topUniversities: ['MIT', 'ETH Zurich', 'Stanford', 'KAIST'],
    tags: ['Physics', 'Robotics', 'CAD'],
  },
  {
    id: 'product-designer',
    title: {
      uz: 'Raqamli mahsulot dizayneri (UX/UI)',
      ru: 'Дизайнер цифровых продуктов (UX/UI)',
      en: 'Digital Product & UX Designer',
    },
    category: 'design',
    shortDesc: {
      uz: 'Foydalanuvchilar uchun qulay, estetik va innovatsion interfeyslar yaratish.',
      ru: 'Создание удобных, эстетичных и инновационных цифровых интерфейсов.',
      en: 'Craft intuitive, human-centered digital products, interfaces, and brand systems.',
    },
    fullDesc: {
      uz: 'Mahsulot dizaynerlari texnologiya va psixologiyani birlashtirib, millionlab odamlar sevib ishlatadigan ilovalarni yaratadi.',
      ru: 'Продуктовые дизайнеры объединяют психологию и технологии для создания удобных приложений и сервисов.',
      en: 'Product designers bridge user psychology, visual craft, and front-end systems to shape modern digital experiences.',
    },
    subjects: [
      { uz: 'Tasviriy san’at / Dizayn', ru: 'Дизайн и искусство', en: 'Design & Visual Arts' },
      { uz: 'Informatika', ru: 'Информатика', en: 'Computer Science' },
      { uz: 'Ingliz tili', ru: 'Английский язык', en: 'English' },
    ],
    avgSalary: '$108,000 / yr',
    growth: '+22%',
    ieltsTarget: '6.5+',
    satTarget: '1350+',
    topUniversities: ['Stanford', 'University of Toronto', 'KAIST', 'Oxford'],
    tags: ['Figma', 'UX Research', '3D'],
  },
];

export const testQuestions: TestQuestion[] = [
  {
    id: 1,
    question: {
      uz: 'Bo‘sh vaqtingizda qaysi mashg‘ulot sizga ko‘proq zavq beradi?',
      ru: 'Какое занятие приносит вам больше всего удовольствия в свободное время?',
      en: 'Which activity energizes you the most in your free time?',
    },
    options: [
      {
        label: {
          uz: 'Kod yozish, ilovalar yoki AI vositalarini sinab ko‘rish',
          ru: 'Писать код, тестировать приложения или AI-инструменты',
          en: 'Coding, building apps, or experimenting with AI tools',
        },
        weights: { tech: 3, engineering: 1, business: 0, medicine: 0, design: 1 },
      },
      {
        label: {
          uz: 'Inson organizmi, biologiya va ilmiy tajribalarni o‘rganish',
          ru: 'Изучать биологию, медицину и научные эксперименты',
          en: 'Exploring biology, human health, and scientific experiments',
        },
        weights: { medicine: 3, tech: 0, engineering: 1, business: 0, design: 0 },
      },
      {
        label: {
          uz: 'Biznes g‘oyalar tuzish, moliya va liderlik qilish',
          ru: 'Придумывать бизнес-идеи, изучать финансы и лидерство',
          en: 'Brainstorming startups, analyzing markets, and leading teams',
        },
        weights: { business: 3, tech: 1, engineering: 0, medicine: 0, design: 1 },
      },
      {
        label: {
          uz: 'Chizish, interfeyslar yoki 3D modellar dizaynini yaratish',
          ru: 'Рисовать, проектировать интерфейсы или 3D-модели',
          en: 'Sketching, designing interfaces, or crafting visual concepts',
        },
        weights: { design: 3, tech: 1, engineering: 1, business: 0, medicine: 0 },
      },
    ],
  },
  {
    id: 2,
    question: {
      uz: 'Maktabda qaysi fanlar sizga eng oson va qiziqarli tuyuladi?',
      ru: 'Какие школьные предметы даются вам легче и интереснее всего?',
      en: 'Which school subjects feel most natural and exciting to you?',
    },
    options: [
      {
        label: {
          uz: 'Matematika va Informatika',
          ru: 'Математика и Информатика',
          en: 'Mathematics & Computer Science',
        },
        weights: { tech: 3, engineering: 2, business: 1, medicine: 0, design: 0 },
      },
      {
        label: {
          uz: 'Biologiya va Kimyo',
          ru: 'Биология и Химия',
          en: 'Biology & Chemistry',
        },
        weights: { medicine: 3, engineering: 0, tech: 0, business: 0, design: 0 },
      },
      {
        label: {
          uz: 'Fizika va Chizmachilik',
          ru: 'Физика и Черчение',
          en: 'Physics & Technical Drawing',
        },
        weights: { engineering: 3, tech: 1, medicine: 0, business: 0, design: 1 },
      },
      {
        label: {
          uz: 'Ingliz tili, Iqtisodiyot va San’at',
          ru: 'Английский, Экономика и Искусство',
          en: 'English, Economics & Arts',
        },
        weights: { business: 2, design: 2, tech: 0, medicine: 0, engineering: 0 },
      },
    ],
  },
  {
    id: 3,
    question: {
      uz: 'Katta loyihada o‘zingizni qaysi rolda ko‘rasiz?',
      ru: 'В какой роли вы видите себя в крупном проекте?',
      en: 'Which role do you naturally take in a major team project?',
    },
    options: [
      {
        label: {
          uz: 'Texnik yechim va tizimni quruvchi muhandis',
          ru: 'Инженер, создающий техническое решение и систему',
          en: 'The builder engineering the core technical system',
        },
        weights: { tech: 2, engineering: 3, business: 0, medicine: 0, design: 0 },
      },
      {
        label: {
          uz: 'Strategiya, byudjet va jamoani boshqaruvchi lider',
          ru: 'Лидер, управляющий стратегией, бюджетом и командой',
          en: 'The strategist managing vision, budget, and growth',
        },
        weights: { business: 3, tech: 0, engineering: 0, medicine: 0, design: 1 },
      },
      {
        label: {
          uz: 'Muammoning ilmiy va tibbiy asosini tadqiq qiluvchi',
          ru: 'Исследователь научной и медицинской основы задачи',
          en: 'The researcher investigating scientific evidence and impact',
        },
        weights: { medicine: 3, engineering: 1, tech: 1, business: 0, design: 0 },
      },
      {
        label: {
          uz: 'Mahsulot ko‘rinishi va foydalanuvchi tajribasini yaratuvchi',
          ru: 'Создатель визуала и пользовательского опыта продукта',
          en: 'The designer shaping visual identity and user experience',
        },
        weights: { design: 3, business: 1, tech: 1, medicine: 0, engineering: 0 },
      },
    ],
  },
  {
    id: 4,
    question: {
      uz: 'Kelajakda qanday muammoni hal qilishni xohlaysiz?',
      ru: 'Какую глобальную задачу вы бы хотели решать в будущем?',
      en: 'What kind of real-world problem would you love to solve?',
    },
    options: [
      {
        label: {
          uz: 'Aqlli algoritmlar va avtomatlashtirilgan dasturlar yaratish',
          ru: 'Создавать умные алгоритмы и автоматизированные сервисы',
          en: 'Building intelligent software and AI-powered platforms',
        },
        weights: { tech: 3, engineering: 1, business: 1, medicine: 0, design: 0 },
      },
      {
        label: {
          uz: 'Kasalliklarni davolash va inson umrini uzaytirish',
          ru: 'Лечить болезни и продлевать жизнь людей',
          en: 'Curing diseases and advancing human healthcare',
        },
        weights: { medicine: 3, tech: 0, engineering: 0, business: 0, design: 0 },
      },
      {
        label: {
          uz: 'Koinot, energiya va zamonaviy transport texnologiyalari',
          ru: 'Космос, энергетика и современные транспортные технологии',
          en: 'Advancing clean energy, robotics, and aerospace technology',
        },
        weights: { engineering: 3, tech: 1, medicine: 0, business: 0, design: 0 },
      },
      {
        label: {
          uz: 'Yangi brendlar, startaplar va raqamli iqtisodiyot',
          ru: 'Новые бренды, стартапы и цифровая экономика',
          en: 'Launching global startups, brands, and digital products',
        },
        weights: { business: 2, design: 2, tech: 1, medicine: 0, engineering: 0 },
      },
    ],
  },
];

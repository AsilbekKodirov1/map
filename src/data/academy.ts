import { AcademyQuestion } from '../types';

export const academyQuestions: AcademyQuestion[] = [
  // ================= SAT MATH (EASY / MEDIUM / HARD) =================
  {
    id: 'sat-math-easy-1',
    exam: 'sat',
    skill: 'math',
    difficulty: 'easy',
    section: {
      uz: 'Digital SAT Math • Linear Equations (Oson)',
      ru: 'Digital SAT Math • Линейные уравнения (Лёгкий)',
      en: 'Digital SAT Math • Linear Equations (Easy)',
    },
    prompt: {
      uz: 'Agar 3x + 7 = 22 bo‘lsa, 6x − 4 ning qiymati nechaga teng?',
      ru: 'Если 3x + 7 = 22, чему равно значение 6x − 4?',
      en: 'If 3x + 7 = 22, what is the value of 6x − 4?',
    },
    options: ['20', '26', '30', '34'],
    correctIndex: 1,
    explanation: {
      uz: '3x = 15 => 6x = 30. Shunda 6x − 4 = 30 − 4 = 26.',
      ru: '3x = 15 => 6x = 30. Следовательно, 6x − 4 = 30 − 4 = 26.',
      en: 'Subtracting 7 gives 3x = 15, so 6x = 30. Therefore 6x − 4 = 30 − 4 = 26.',
    },
  },
  {
    id: 'sat-math-easy-2',
    exam: 'sat',
    skill: 'math',
    difficulty: 'easy',
    section: {
      uz: 'Digital SAT Math • Percentages (Oson)',
      ru: 'Digital SAT Math • Проценты (Лёгкий)',
      en: 'Digital SAT Math • Percentages (Easy)',
    },
    prompt: {
      uz: 'Universitet stipendiyasi dasturida 400 nafar talabadan 15% i to‘liq grant oldi. Nechta talaba grant olgan?',
      ru: 'Из 400 абитуриентов 15% получили полный грант. Сколько студентов получили грант?',
      en: 'Out of 400 scholarship applicants, 15% received a full-tuition grant. How many applicants received the grant?',
    },
    options: ['45', '55', '60', '75'],
    correctIndex: 2,
    explanation: {
      uz: '400 × 0.15 = 60 nafar talaba.',
      ru: '400 × 0.15 = 60 студентов.',
      en: '15% of 400 is 0.15 × 400 = 60.',
    },
  },
  {
    id: 'sat-math-med-1',
    exam: 'sat',
    skill: 'math',
    difficulty: 'medium',
    section: {
      uz: 'Digital SAT Math • Quadratics (O‘rtacha)',
      ru: 'Digital SAT Math • Квадратные функции (Средний)',
      en: 'Digital SAT Math • Quadratics (Medium)',
    },
    prompt: {
      uz: 'f(x) = x² − 6x + 13 funksiyaning eng kichik (minimum) qiymati nechaga teng?',
      ru: 'Чему равно минимальное значение функции f(x) = x² − 6x + 13?',
      en: 'What is the minimum value of the function f(x) = x² − 6x + 13?',
    },
    options: ['2', '4', '6', '13'],
    correctIndex: 1,
    explanation: {
      uz: 'f(x) = (x − 3)² + 4. Kvadrat manfiy bo‘lmagani uchun eng kichik qiymat 4 ga teng.',
      ru: 'f(x) = (x − 3)² + 4. Минимум достигается при x = 3 и равен 4.',
      en: 'Completing the square gives f(x) = (x − 3)² + 4. Since (x − 3)² ≥ 0, the minimum value is 4.',
    },
  },
  {
    id: 'sat-math-med-2',
    exam: 'sat',
    skill: 'math',
    difficulty: 'medium',
    section: {
      uz: 'Digital SAT Math • Systems of Equations (O‘rtacha)',
      ru: 'Digital SAT Math • Системы уравнений (Средний)',
      en: 'Digital SAT Math • Systems of Equations (Medium)',
    },
    prompt: {
      uz: 'Agar 2x + 3y = 19 va x − y = 2 bo‘lsa, x + y ning qiymati nechaga teng?',
      ru: 'Если 2x + 3y = 19 и x − y = 2, чему равно x + y?',
      en: 'If 2x + 3y = 19 and x − y = 2, what is the value of x + y?',
    },
    options: ['6', '7', '8', '9'],
    correctIndex: 2,
    explanation: {
      uz: 'x = y + 2 ni qo‘yamiz: 2(y + 2) + 3y = 19 => 5y = 15 => y = 3, x = 5. Demak x + y = 8.',
      ru: 'Подставим x = y + 2: 2(y + 2) + 3y = 19 => y = 3, x = 5. Значит x + y = 8.',
      en: 'Substituting x = y + 2 gives 5y + 4 = 19, so y = 3 and x = 5. Thus x + y = 8.',
    },
  },
  {
    id: 'sat-math-hard-1',
    exam: 'sat',
    skill: 'math',
    difficulty: 'hard',
    section: {
      uz: 'Digital SAT Math • Advanced Algebra (Qiyin)',
      ru: 'Digital SAT Math • Продвинутая алгебра (Сложный)',
      en: 'Digital SAT Math • Advanced Algebra (Hard)',
    },
    prompt: {
      uz: 'x² − kx + 16 = 0 tenglama faqat bitta haqiqiy ildizga ega va k > 0 bo‘lsa, k ning qiymati nechaga teng?',
      ru: 'Если уравнение x² − kx + 16 = 0 имеет ровно один действительный корень и k > 0, чему равно k?',
      en: 'If the quadratic equation x² − kx + 16 = 0 has exactly one real solution and k > 0, what is the value of k?',
    },
    options: ['4', '8', '16', '32'],
    correctIndex: 1,
    explanation: {
      uz: 'Bitta ildiz uchun diskriminant D = b² − 4ac = 0 bo‘lishi kerak: k² − 64 = 0 => k = 8 (k > 0).',
      ru: 'Для одного корня дискриминант D = k² − 64 = 0 => k = 8 (при k > 0).',
      en: 'One real solution means discriminant k² − 4(1)(16) = 0, so k² = 64 and k = 8.',
    },
  },
  {
    id: 'sat-math-hard-2',
    exam: 'sat',
    skill: 'math',
    difficulty: 'hard',
    section: {
      uz: 'Digital SAT Math • Geometry & Circles (Qiyin)',
      ru: 'Digital SAT Math • Геометрия окружности (Сложный)',
      en: 'Digital SAT Math • Circle Equations (Hard)',
    },
    prompt: {
      uz: 'x² − 4x + y² + 6y = 12 aylana tenglamasining radiusi nechaga teng?',
      ru: 'Чему равен радиус окружности, заданной уравнением x² − 4x + y² + 6y = 12?',
      en: 'What is the radius of the circle defined by x² − 4x + y² + 6y = 12?',
    },
    options: ['3', '4', '5', '6'],
    correctIndex: 2,
    explanation: {
      uz: '(x − 2)² + (y + 3)² = 12 + 4 + 9 = 25 = 5². Demak radius r = 5.',
      ru: '(x − 2)² + (y + 3)² = 12 + 4 + 9 = 25 = 5². Радиус равен 5.',
      en: 'Completing the square yields (x − 2)² + (y + 3)² = 25, so the radius is √25 = 5.',
    },
  },

  // ================= SAT READING & WRITING (EASY / MEDIUM / HARD) =================
  {
    id: 'sat-rw-easy-1',
    exam: 'sat',
    skill: 'writing',
    difficulty: 'easy',
    section: {
      uz: 'Digital SAT R&W • Transitions (Oson)',
      ru: 'Digital SAT R&W • Логические связки (Лёгкий)',
      en: 'Digital SAT R&W • Transitions (Easy)',
    },
    prompt: {
      uz: '"The James Webb Telescope captured unprecedented infrared images of distant galaxies; _____, astrophysicists revised their timeline of early star formation."',
      ru: '"The James Webb Telescope captured unprecedented infrared images of distant galaxies; _____, astrophysicists revised their timeline of early star formation."',
      en: 'Which choice completes the text with the most logical transition? "The James Webb Telescope captured unprecedented infrared images of distant galaxies; _____, astrophysicists revised their timeline of early star formation."',
    },
    options: ['however', 'consequently', 'meanwhile', 'nevertheless'],
    correctIndex: 1,
    explanation: {
      uz: 'Ikkinchi gap birinchi gapdagi kashfiyotning natijasi bo‘lgani uchun "consequently" to‘g‘ri.',
      ru: 'Вторая часть является следствием первой, поэтому подходит "consequently".',
      en: 'The second clause is a direct result of the first, making "consequently" the exact transition.',
    },
  },
  {
    id: 'sat-rw-med-1',
    exam: 'sat',
    skill: 'writing',
    difficulty: 'medium',
    section: {
      uz: 'Digital SAT R&W • Words in Context (O‘rtacha)',
      ru: 'Digital SAT R&W • Слова в контексте (Средний)',
      en: 'Digital SAT R&W • Words in Context (Medium)',
    },
    prompt: {
      uz: '"Although the physicist’s early hypothesis was dismissed by peers, subsequent particle accelerator experiments _____ her predictions."',
      ru: '"Although the physicist’s early hypothesis was dismissed by peers, subsequent particle accelerator experiments _____ her predictions."',
      en: 'Which choice most logically completes the text? "Although the physicist’s early hypothesis was dismissed by peers, subsequent particle accelerator experiments _____ her predictions."',
    },
    options: ['vindicated', 'fabricated', 'obscured', 'postponed'],
    correctIndex: 0,
    explanation: {
      uz: '"Although" qarama-qarshilik bildiradi: avval rad etilgan gipoteza keyinchalik tajribalar bilan tasdiqlandi ("vindicated").',
      ru: '"Although" указывает на контраст: гипотезу сначала отвергли, но затем подтвердили ("vindicated").',
      en: '"Vindicated" means proved right or confirmed, contrasting with "dismissed."',
    },
  },
  {
    id: 'sat-rw-hard-1',
    exam: 'sat',
    skill: 'writing',
    difficulty: 'hard',
    section: {
      uz: 'Digital SAT R&W • Scientific Evidence (Qiyin)',
      ru: 'Digital SAT R&W • Научные аргументы (Сложный)',
      en: 'Digital SAT R&W • Command of Evidence (Hard)',
    },
    prompt: {
      uz: 'Tadqiqotchilar shahar daraxtlari havo haroratini 3°C gacha pasaytirishini aniqladi, ammo faqat soyali ko‘chalarda emas, balki keng xiyobonlarda ham. Qaysi xulosa matnni eng kuchli qo‘llab-quvvatlaydi?',
      ru: 'Учёные обнаружили, что городские деревья снижают температуру воздуха до 3°C не только на узких улицах, но и на широких проспектах за счёт испарения влаги.',
      en: 'Researchers found urban trees lower air temperatures by up to 3°C even on wide boulevards where shade is minimal. Which mechanism best explains this finding?',
    },
    options: [
      'Trees absorb carbon dioxide only at night',
      'Evapotranspiration from leaves cools surrounding air',
      'Wide boulevards have darker asphalt surfaces',
      'Tree roots block underground water pipes',
    ],
    correctIndex: 1,
    explanation: {
      uz: 'Soya kam bo‘lgan keng ko‘chalarda ham harorat tushishini barglardan suv bug‘lanishi (evapotranspiration) tushuntiradi.',
      ru: 'Снижение температуры даже при малой тени объясняется испарением влаги листьями (evapotranspiration).',
      en: 'Evapotranspiration cools the surrounding air independently of direct shade.',
    },
  },
];

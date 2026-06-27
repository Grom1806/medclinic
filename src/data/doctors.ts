export type Doctor = {
  id: string
  name: string
  specialty: string
  category: string
  experience: number // years
  rating: number
  reviews: number
  price: number
  gender: 'male' | 'female'
  languages: string[]
  online: boolean
  photo: string
  education: string[]
  certificates: string[]
  bio: string
  schedule: { day: string; slots: string[] }[]
}

const portrait = (n: number) => `https://i.pravatar.cc/600?img=${n}`

export const doctors: Doctor[] = [
  {
    id: 'ivanova-elena',
    name: 'Иванова Елена Сергеевна',
    specialty: 'Кардиолог',
    category: 'Кардиология',
    experience: 18,
    rating: 4.9,
    reviews: 284,
    price: 3500,
    gender: 'female',
    languages: ['RU', 'EN'],
    online: true,
    photo: portrait(45),
    education: ['Первый МГМУ им. Сеченова, лечебное дело', 'Ординатура по кардиологии, НМИЦ кардиологии'],
    certificates: ['Эхокардиография', 'Холтеровское мониторирование', 'Член Российского кардиологического общества'],
    bio: 'Кардиолог высшей категории. Специализируется на диагностике и лечении ишемической болезни сердца, артериальной гипертензии и нарушений ритма.',
    schedule: [
      { day: 'Пн', slots: ['09:00', '10:30', '12:00', '15:00'] },
      { day: 'Ср', slots: ['11:00', '13:30', '16:00'] },
      { day: 'Пт', slots: ['09:30', '11:30', '14:00', '17:00'] },
    ],
  },
  {
    id: 'petrov-andrey',
    name: 'Петров Андрей Викторович',
    specialty: 'Невролог',
    category: 'Неврология',
    experience: 14,
    rating: 4.8,
    reviews: 196,
    price: 3200,
    gender: 'male',
    languages: ['RU', 'EN', 'DE'],
    online: true,
    photo: portrait(13),
    education: ['РНИМУ им. Пирогова', 'Ординатура по неврологии'],
    certificates: ['Ботулинотерапия', 'УЗДГ сосудов', 'Лечение головной боли'],
    bio: 'Невролог, специалист по лечению мигрени, болей в спине и расстройств сна. Применяет современные доказательные методики.',
    schedule: [
      { day: 'Вт', slots: ['10:00', '12:30', '15:30'] },
      { day: 'Чт', slots: ['09:00', '11:00', '14:30', '16:30'] },
      { day: 'Сб', slots: ['10:00', '12:00'] },
    ],
  },
  {
    id: 'sidorova-maria',
    name: 'Сидорова Мария Олеговна',
    specialty: 'Дерматолог',
    category: 'Дерматология',
    experience: 11,
    rating: 4.9,
    reviews: 231,
    price: 2800,
    gender: 'female',
    languages: ['RU', 'EN'],
    online: true,
    photo: portrait(20),
    education: ['Сеченовский Университет, лечебное дело', 'Ординатура дерматовенерология'],
    certificates: ['Дерматоскопия', 'Лазерная косметология', 'Трихология'],
    bio: 'Дерматолог-косметолог. Помогает при акне, дерматитах и возрастных изменениях кожи. Ведёт онлайн-консультации.',
    schedule: [
      { day: 'Пн', slots: ['11:00', '13:00', '16:30'] },
      { day: 'Чт', slots: ['10:30', '12:30', '15:00'] },
    ],
  },
  {
    id: 'kuznetsov-dmitry',
    name: 'Кузнецов Дмитрий Павлович',
    specialty: 'Ортопед-травматолог',
    category: 'Ортопедия',
    experience: 21,
    rating: 4.9,
    reviews: 312,
    price: 3800,
    gender: 'male',
    languages: ['RU'],
    online: false,
    photo: portrait(33),
    education: ['ПМГМУ им. Сеченова', 'Ординатура травматология и ортопедия'],
    certificates: ['Артроскопия', 'Эндопротезирование суставов', 'PRP-терапия'],
    bio: 'Ортопед-травматолог высшей категории, оперирующий хирург. Специализация — заболевания крупных суставов и спортивные травмы.',
    schedule: [
      { day: 'Вт', slots: ['09:00', '11:30', '14:00'] },
      { day: 'Пт', slots: ['10:00', '12:00', '15:30'] },
    ],
  },
  {
    id: 'volkova-anna',
    name: 'Волкова Анна Дмитриевна',
    specialty: 'Эндокринолог',
    category: 'Эндокринология',
    experience: 9,
    rating: 4.7,
    reviews: 142,
    price: 3000,
    gender: 'female',
    languages: ['RU', 'EN'],
    online: true,
    photo: portrait(32),
    education: ['РНИМУ им. Пирогова', 'Ординатура по эндокринологии'],
    certificates: ['Диабетология', 'УЗИ щитовидной железы', 'Управление ожирением'],
    bio: 'Эндокринолог. Ведёт пациентов с сахарным диабетом, заболеваниями щитовидной железы и нарушениями обмена веществ.',
    schedule: [
      { day: 'Ср', slots: ['09:30', '11:30', '14:30'] },
      { day: 'Сб', slots: ['10:00', '12:30'] },
    ],
  },
  {
    id: 'morozov-igor',
    name: 'Морозов Игорь Алексеевич',
    specialty: 'Офтальмолог',
    category: 'Офтальмология',
    experience: 16,
    rating: 4.8,
    reviews: 178,
    price: 3300,
    gender: 'male',
    languages: ['RU', 'EN'],
    online: false,
    photo: portrait(51),
    education: ['МГМСУ им. Евдокимова', 'Ординатура по офтальмологии'],
    certificates: ['ОКТ сетчатки', 'Лазерная коррекция', 'Лечение глаукомы'],
    bio: 'Офтальмолог-хирург. Диагностика и лечение глаукомы, катаракты и заболеваний сетчатки на оборудовании экспертного класса.',
    schedule: [
      { day: 'Пн', slots: ['10:00', '12:00', '15:00'] },
      { day: 'Чт', slots: ['09:30', '11:30', '14:00'] },
    ],
  },
  {
    id: 'novikova-olga',
    name: 'Новикова Ольга Игоревна',
    specialty: 'Гинеколог',
    category: 'Гинекология',
    experience: 13,
    rating: 4.9,
    reviews: 267,
    price: 3400,
    gender: 'female',
    languages: ['RU', 'DE'],
    online: true,
    photo: portrait(44),
    education: ['Сеченовский Университет', 'Ординатура акушерство и гинекология'],
    certificates: ['Кольпоскопия', 'УЗИ малого таза', 'Ведение беременности'],
    bio: 'Акушер-гинеколог. Профилактика, ведение беременности и лечение гинекологических заболеваний с бережным подходом.',
    schedule: [
      { day: 'Вт', slots: ['09:00', '11:00', '14:30', '16:30'] },
      { day: 'Пт', slots: ['10:30', '13:00', '15:30'] },
    ],
  },
  {
    id: 'fedorov-sergey',
    name: 'Фёдоров Сергей Борисович',
    specialty: 'Терапевт',
    category: 'Терапия',
    experience: 24,
    rating: 4.8,
    reviews: 401,
    price: 2500,
    gender: 'male',
    languages: ['RU'],
    online: true,
    photo: portrait(60),
    education: ['ПМГМУ им. Сеченова', 'Интернатура по терапии'],
    certificates: ['Кардиориск', 'Ведение хронических больных', 'Вакцинопрофилактика'],
    bio: 'Врач-терапевт высшей категории. Первичная диагностика, ведение хронических заболеваний и составление плана обследования.',
    schedule: [
      { day: 'Пн', slots: ['08:30', '10:00', '12:30', '15:00', '17:00'] },
      { day: 'Ср', slots: ['09:00', '11:00', '14:00'] },
      { day: 'Сб', slots: ['09:30', '11:30'] },
    ],
  },
]

export const specialties = ['Все', ...Array.from(new Set(doctors.map((d) => d.category)))]

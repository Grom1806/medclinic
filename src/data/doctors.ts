import { useLang, type Lang } from '../i18n'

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

type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

const dayLabels: Record<Lang, Record<DayKey, string>> = {
  ru: { mon: 'Пн', tue: 'Вт', wed: 'Ср', thu: 'Чт', fri: 'Пт', sat: 'Сб', sun: 'Вс' },
  en: { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' },
  de: { mon: 'Mo', tue: 'Di', wed: 'Mi', thu: 'Do', fri: 'Fr', sat: 'Sa', sun: 'So' },
}

type Base = {
  id: string
  experience: number
  rating: number
  reviews: number
  price: number
  gender: 'male' | 'female'
  languages: string[]
  online: boolean
  photo: string
  schedule: { day: DayKey; slots: string[] }[]
}

const base: Base[] = [
  {
    id: 'ivanova-elena', experience: 18, rating: 4.9, reviews: 284, price: 3500,
    gender: 'female', languages: ['RU', 'EN'], online: true, photo: portrait(45),
    schedule: [
      { day: 'mon', slots: ['09:00', '10:30', '12:00', '15:00'] },
      { day: 'wed', slots: ['11:00', '13:30', '16:00'] },
      { day: 'fri', slots: ['09:30', '11:30', '14:00', '17:00'] },
    ],
  },
  {
    id: 'petrov-andrey', experience: 14, rating: 4.8, reviews: 196, price: 3200,
    gender: 'male', languages: ['RU', 'EN', 'DE'], online: true, photo: portrait(13),
    schedule: [
      { day: 'tue', slots: ['10:00', '12:30', '15:30'] },
      { day: 'thu', slots: ['09:00', '11:00', '14:30', '16:30'] },
      { day: 'sat', slots: ['10:00', '12:00'] },
    ],
  },
  {
    id: 'sidorova-maria', experience: 11, rating: 4.9, reviews: 231, price: 2800,
    gender: 'female', languages: ['RU', 'EN'], online: true, photo: portrait(20),
    schedule: [
      { day: 'mon', slots: ['11:00', '13:00', '16:30'] },
      { day: 'thu', slots: ['10:30', '12:30', '15:00'] },
    ],
  },
  {
    id: 'kuznetsov-dmitry', experience: 21, rating: 4.9, reviews: 312, price: 3800,
    gender: 'male', languages: ['RU'], online: false, photo: portrait(33),
    schedule: [
      { day: 'tue', slots: ['09:00', '11:30', '14:00'] },
      { day: 'fri', slots: ['10:00', '12:00', '15:30'] },
    ],
  },
  {
    id: 'volkova-anna', experience: 9, rating: 4.7, reviews: 142, price: 3000,
    gender: 'female', languages: ['RU', 'EN'], online: true, photo: portrait(32),
    schedule: [
      { day: 'wed', slots: ['09:30', '11:30', '14:30'] },
      { day: 'sat', slots: ['10:00', '12:30'] },
    ],
  },
  {
    id: 'morozov-igor', experience: 16, rating: 4.8, reviews: 178, price: 3300,
    gender: 'male', languages: ['RU', 'EN'], online: false, photo: portrait(51),
    schedule: [
      { day: 'mon', slots: ['10:00', '12:00', '15:00'] },
      { day: 'thu', slots: ['09:30', '11:30', '14:00'] },
    ],
  },
  {
    id: 'novikova-olga', experience: 13, rating: 4.9, reviews: 267, price: 3400,
    gender: 'female', languages: ['RU', 'DE'], online: true, photo: portrait(44),
    schedule: [
      { day: 'tue', slots: ['09:00', '11:00', '14:30', '16:30'] },
      { day: 'fri', slots: ['10:30', '13:00', '15:30'] },
    ],
  },
  {
    id: 'fedorov-sergey', experience: 24, rating: 4.8, reviews: 401, price: 2500,
    gender: 'male', languages: ['RU'], online: true, photo: portrait(60),
    schedule: [
      { day: 'mon', slots: ['08:30', '10:00', '12:30', '15:00', '17:00'] },
      { day: 'wed', slots: ['09:00', '11:00', '14:00'] },
      { day: 'sat', slots: ['09:30', '11:30'] },
    ],
  },
]

type DocText = {
  name: string
  specialty: string
  category: string
  education: string[]
  certificates: string[]
  bio: string
}

const text: Record<Lang, Record<string, DocText>> = {
  ru: {
    'ivanova-elena': {
      name: 'Иванова Елена Сергеевна', specialty: 'Кардиолог', category: 'Кардиология',
      education: ['Первый МГМУ им. Сеченова, лечебное дело', 'Ординатура по кардиологии, НМИЦ кардиологии'],
      certificates: ['Эхокардиография', 'Холтеровское мониторирование', 'Член Российского кардиологического общества'],
      bio: 'Кардиолог высшей категории. Специализируется на диагностике и лечении ишемической болезни сердца, артериальной гипертензии и нарушений ритма.',
    },
    'petrov-andrey': {
      name: 'Петров Андрей Викторович', specialty: 'Невролог', category: 'Неврология',
      education: ['РНИМУ им. Пирогова', 'Ординатура по неврологии'],
      certificates: ['Ботулинотерапия', 'УЗДГ сосудов', 'Лечение головной боли'],
      bio: 'Невролог, специалист по лечению мигрени, болей в спине и расстройств сна. Применяет современные доказательные методики.',
    },
    'sidorova-maria': {
      name: 'Сидорова Мария Олеговна', specialty: 'Дерматолог', category: 'Дерматология',
      education: ['Сеченовский Университет, лечебное дело', 'Ординатура дерматовенерология'],
      certificates: ['Дерматоскопия', 'Лазерная косметология', 'Трихология'],
      bio: 'Дерматолог-косметолог. Помогает при акне, дерматитах и возрастных изменениях кожи. Ведёт онлайн-консультации.',
    },
    'kuznetsov-dmitry': {
      name: 'Кузнецов Дмитрий Павлович', specialty: 'Ортопед-травматолог', category: 'Ортопедия',
      education: ['ПМГМУ им. Сеченова', 'Ординатура травматология и ортопедия'],
      certificates: ['Артроскопия', 'Эндопротезирование суставов', 'PRP-терапия'],
      bio: 'Ортопед-травматолог высшей категории, оперирующий хирург. Специализация — заболевания крупных суставов и спортивные травмы.',
    },
    'volkova-anna': {
      name: 'Волкова Анна Дмитриевна', specialty: 'Эндокринолог', category: 'Эндокринология',
      education: ['РНИМУ им. Пирогова', 'Ординатура по эндокринологии'],
      certificates: ['Диабетология', 'УЗИ щитовидной железы', 'Управление ожирением'],
      bio: 'Эндокринолог. Ведёт пациентов с сахарным диабетом, заболеваниями щитовидной железы и нарушениями обмена веществ.',
    },
    'morozov-igor': {
      name: 'Морозов Игорь Алексеевич', specialty: 'Офтальмолог', category: 'Офтальмология',
      education: ['МГМСУ им. Евдокимова', 'Ординатура по офтальмологии'],
      certificates: ['ОКТ сетчатки', 'Лазерная коррекция', 'Лечение глаукомы'],
      bio: 'Офтальмолог-хирург. Диагностика и лечение глаукомы, катаракты и заболеваний сетчатки на оборудовании экспертного класса.',
    },
    'novikova-olga': {
      name: 'Новикова Ольга Игоревна', specialty: 'Гинеколог', category: 'Гинекология',
      education: ['Сеченовский Университет', 'Ординатура акушерство и гинекология'],
      certificates: ['Кольпоскопия', 'УЗИ малого таза', 'Ведение беременности'],
      bio: 'Акушер-гинеколог. Профилактика, ведение беременности и лечение гинекологических заболеваний с бережным подходом.',
    },
    'fedorov-sergey': {
      name: 'Фёдоров Сергей Борисович', specialty: 'Терапевт', category: 'Терапия',
      education: ['ПМГМУ им. Сеченова', 'Интернатура по терапии'],
      certificates: ['Кардиориск', 'Ведение хронических больных', 'Вакцинопрофилактика'],
      bio: 'Врач-терапевт высшей категории. Первичная диагностика, ведение хронических заболеваний и составление плана обследования.',
    },
  },
  en: {
    'ivanova-elena': {
      name: 'Elena Ivanova', specialty: 'Cardiologist', category: 'Cardiology',
      education: ['Sechenov First Moscow State Medical University, General Medicine', 'Residency in Cardiology, National Medical Research Center of Cardiology'],
      certificates: ['Echocardiography', 'Holter monitoring', 'Member of the Russian Society of Cardiology'],
      bio: 'Top-category cardiologist. Specializes in the diagnosis and treatment of coronary heart disease, arterial hypertension and arrhythmias.',
    },
    'petrov-andrey': {
      name: 'Andrey Petrov', specialty: 'Neurologist', category: 'Neurology',
      education: ['Pirogov Russian National Research Medical University', 'Residency in Neurology'],
      certificates: ['Botulinum therapy', 'Vascular Doppler ultrasound', 'Headache treatment'],
      bio: 'Neurologist specializing in the treatment of migraine, back pain and sleep disorders. Uses modern evidence-based methods.',
    },
    'sidorova-maria': {
      name: 'Maria Sidorova', specialty: 'Dermatologist', category: 'Dermatology',
      education: ['Sechenov University, General Medicine', 'Residency in Dermatovenereology'],
      certificates: ['Dermatoscopy', 'Laser cosmetology', 'Trichology'],
      bio: 'Dermatologist-cosmetologist. Helps with acne, dermatitis and age-related skin changes. Offers online consultations.',
    },
    'kuznetsov-dmitry': {
      name: 'Dmitry Kuznetsov', specialty: 'Orthopedic Traumatologist', category: 'Orthopedics',
      education: ['Sechenov First Moscow State Medical University', 'Residency in Traumatology and Orthopedics'],
      certificates: ['Arthroscopy', 'Joint replacement', 'PRP therapy'],
      bio: 'Top-category orthopedic traumatologist and operating surgeon. Specializes in large-joint conditions and sports injuries.',
    },
    'volkova-anna': {
      name: 'Anna Volkova', specialty: 'Endocrinologist', category: 'Endocrinology',
      education: ['Pirogov Russian National Research Medical University', 'Residency in Endocrinology'],
      certificates: ['Diabetology', 'Thyroid ultrasound', 'Obesity management'],
      bio: 'Endocrinologist. Treats patients with diabetes, thyroid diseases and metabolic disorders.',
    },
    'morozov-igor': {
      name: 'Igor Morozov', specialty: 'Ophthalmologist', category: 'Ophthalmology',
      education: ['Yevdokimov Moscow State University of Medicine and Dentistry', 'Residency in Ophthalmology'],
      certificates: ['Retinal OCT', 'Laser vision correction', 'Glaucoma treatment'],
      bio: 'Ophthalmic surgeon. Diagnosis and treatment of glaucoma, cataract and retinal diseases on expert-grade equipment.',
    },
    'novikova-olga': {
      name: 'Olga Novikova', specialty: 'Gynecologist', category: 'Gynecology',
      education: ['Sechenov University', 'Residency in Obstetrics and Gynecology'],
      certificates: ['Colposcopy', 'Pelvic ultrasound', 'Pregnancy management'],
      bio: 'Obstetrician-gynecologist. Prevention, pregnancy management and treatment of gynecological conditions with a gentle approach.',
    },
    'fedorov-sergey': {
      name: 'Sergey Fedorov', specialty: 'General Physician', category: 'Therapy',
      education: ['Sechenov First Moscow State Medical University', 'Internship in Internal Medicine'],
      certificates: ['Cardiac risk assessment', 'Management of chronic patients', 'Vaccine prevention'],
      bio: 'Top-category general physician. Primary diagnosis, management of chronic diseases and building an examination plan.',
    },
  },
  de: {
    'ivanova-elena': {
      name: 'Elena Ivanova', specialty: 'Kardiologin', category: 'Kardiologie',
      education: ['Erste Staatliche Medizinische Setschenow-Universität Moskau, Allgemeinmedizin', 'Facharztausbildung Kardiologie, Nationales Forschungszentrum für Kardiologie'],
      certificates: ['Echokardiographie', 'Holter-Monitoring', 'Mitglied der Russischen Gesellschaft für Kardiologie'],
      bio: 'Kardiologin der höchsten Kategorie. Spezialisiert auf Diagnose und Behandlung von koronarer Herzkrankheit, arterieller Hypertonie und Rhythmusstörungen.',
    },
    'petrov-andrey': {
      name: 'Andrey Petrov', specialty: 'Neurologe', category: 'Neurologie',
      education: ['Pirogow Russische Nationale Medizinische Forschungsuniversität', 'Facharztausbildung Neurologie'],
      certificates: ['Botulinumtherapie', 'Gefäß-Doppler-Ultraschall', 'Behandlung von Kopfschmerzen'],
      bio: 'Neurologe, spezialisiert auf die Behandlung von Migräne, Rückenschmerzen und Schlafstörungen. Wendet moderne evidenzbasierte Methoden an.',
    },
    'sidorova-maria': {
      name: 'Maria Sidorova', specialty: 'Dermatologin', category: 'Dermatologie',
      education: ['Setschenow-Universität, Allgemeinmedizin', 'Facharztausbildung Dermatovenerologie'],
      certificates: ['Dermatoskopie', 'Laser-Kosmetologie', 'Trichologie'],
      bio: 'Dermatologin-Kosmetologin. Hilft bei Akne, Dermatitis und altersbedingten Hautveränderungen. Bietet Online-Beratungen an.',
    },
    'kuznetsov-dmitry': {
      name: 'Dmitry Kuznetsov', specialty: 'Orthopäde-Traumatologe', category: 'Orthopädie',
      education: ['Erste Staatliche Medizinische Setschenow-Universität Moskau', 'Facharztausbildung Traumatologie und Orthopädie'],
      certificates: ['Arthroskopie', 'Gelenkersatz', 'PRP-Therapie'],
      bio: 'Orthopäde-Traumatologe der höchsten Kategorie und operierender Chirurg. Spezialgebiet: Erkrankungen großer Gelenke und Sportverletzungen.',
    },
    'volkova-anna': {
      name: 'Anna Volkova', specialty: 'Endokrinologin', category: 'Endokrinologie',
      education: ['Pirogow Russische Nationale Medizinische Forschungsuniversität', 'Facharztausbildung Endokrinologie'],
      certificates: ['Diabetologie', 'Schilddrüsen-Ultraschall', 'Adipositas-Management'],
      bio: 'Endokrinologin. Betreut Patienten mit Diabetes, Schilddrüsenerkrankungen und Stoffwechselstörungen.',
    },
    'morozov-igor': {
      name: 'Igor Morozov', specialty: 'Augenarzt', category: 'Augenheilkunde',
      education: ['Jewdokimow Staatliche Medizinische und Zahnmedizinische Universität Moskau', 'Facharztausbildung Augenheilkunde'],
      certificates: ['Netzhaut-OCT', 'Laser-Sehkorrektur', 'Glaukom-Behandlung'],
      bio: 'Augenchirurg. Diagnose und Behandlung von Glaukom, Katarakt und Netzhauterkrankungen mit Geräten auf Expertenniveau.',
    },
    'novikova-olga': {
      name: 'Olga Novikova', specialty: 'Gynäkologin', category: 'Gynäkologie',
      education: ['Setschenow-Universität', 'Facharztausbildung Geburtshilfe und Gynäkologie'],
      certificates: ['Kolposkopie', 'Becken-Ultraschall', 'Schwangerschaftsbetreuung'],
      bio: 'Frauenärztin-Geburtshelferin. Vorsorge, Schwangerschaftsbetreuung und Behandlung gynäkologischer Erkrankungen mit behutsamem Ansatz.',
    },
    'fedorov-sergey': {
      name: 'Sergey Fedorov', specialty: 'Allgemeinarzt', category: 'Therapie',
      education: ['Erste Staatliche Medizinische Setschenow-Universität Moskau', 'Praktisches Jahr in Innerer Medizin'],
      certificates: ['Kardiovaskuläre Risikobewertung', 'Betreuung chronisch Kranker', 'Impfprävention'],
      bio: 'Allgemeinarzt der höchsten Kategorie. Erstdiagnostik, Betreuung chronischer Erkrankungen und Erstellung eines Untersuchungsplans.',
    },
  },
}

export function getDoctors(lang: Lang): Doctor[] {
  return base.map((b) => {
    const t = text[lang][b.id]
    return {
      id: b.id,
      name: t.name,
      specialty: t.specialty,
      category: t.category,
      experience: b.experience,
      rating: b.rating,
      reviews: b.reviews,
      price: b.price,
      gender: b.gender,
      languages: b.languages,
      online: b.online,
      photo: b.photo,
      education: t.education,
      certificates: t.certificates,
      bio: t.bio,
      schedule: b.schedule.map((s) => ({ day: dayLabels[lang][s.day], slots: s.slots })),
    }
  })
}

export const useDoctors = () => getDoctors(useLang().lang)

const allLabel: Record<Lang, string> = { ru: 'Все', en: 'All', de: 'Alle' }
export const allSpecialty = (lang: Lang) => allLabel[lang]

export function getSpecialties(lang: Lang): string[] {
  return [allLabel[lang], ...Array.from(new Set(getDoctors(lang).map((d) => d.category)))]
}
export const useSpecialties = () => getSpecialties(useLang().lang)

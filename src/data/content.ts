import { useLang, type Lang } from '../i18n'

export type Service = { id: string; title: string; desc: string; icon: string; image: string; from: number }
export type Advantage = { icon: string; title: string; desc: string }
export type Stat = { value: number; suffix: string; label: string }
export type Review = { name: string; rating: number; text: string; date: string; photo: string }
export type FaqItem = { q: string; a: string }
export type PriceRow = { service: string; category: string; price: number }
export type Promo = { title: string; desc: string; badge: string; until: string }

/* ----------------------------------------------------------------- services */

const serviceMeta: { id: string; icon: string; image: string; from: number }[] = [
  { id: 'cardiology', icon: 'HeartPulse', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=70', from: 2500 },
  { id: 'neurology', icon: 'Brain', image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=70', from: 3200 },
  { id: 'dentistry', icon: 'Stethoscope', image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=70', from: 1800 },
  { id: 'diagnostics', icon: 'Activity', image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=800&q=70', from: 1500 },
  { id: 'pediatrics', icon: 'Baby', image: 'https://images.unsplash.com/photo-1632053002928-1919a1ad4c0c?auto=format&fit=crop&w=800&q=70', from: 2200 },
  { id: 'cosmetology', icon: 'Sparkles', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=70', from: 2800 },
]

const serviceText: Record<Lang, Record<string, { title: string; desc: string }>> = {
  ru: {
    cardiology: { title: 'Кардиология', desc: 'Диагностика и лечение заболеваний сердца и сосудов на оборудовании экспертного класса.' },
    neurology: { title: 'Неврология', desc: 'Лечение мигрени, болей в спине, расстройств сна и заболеваний нервной системы.' },
    dentistry: { title: 'Стоматология', desc: 'Безболезненное лечение, имплантация и эстетическая реставрация зубов.' },
    diagnostics: { title: 'Диагностика', desc: 'МРТ, КТ, УЗИ и лабораторные анализы с быстрой выдачей результатов.' },
    pediatrics: { title: 'Педиатрия', desc: 'Забота о здоровье детей: профилактика, вакцинация и наблюдение специалистов.' },
    cosmetology: { title: 'Косметология', desc: 'Современные аппаратные и инъекционные методики для здоровья и красоты кожи.' },
  },
  en: {
    cardiology: { title: 'Cardiology', desc: 'Diagnosis and treatment of heart and vascular conditions on expert-grade equipment.' },
    neurology: { title: 'Neurology', desc: 'Treatment of migraine, back pain, sleep disorders and nervous system conditions.' },
    dentistry: { title: 'Dentistry', desc: 'Painless treatment, implantation and aesthetic restoration of teeth.' },
    diagnostics: { title: 'Diagnostics', desc: 'MRI, CT, ultrasound and lab tests with fast results.' },
    pediatrics: { title: 'Pediatrics', desc: "Caring for children's health: prevention, vaccination and specialist supervision." },
    cosmetology: { title: 'Cosmetology', desc: 'Modern device-based and injection techniques for healthy, beautiful skin.' },
  },
  de: {
    cardiology: { title: 'Kardiologie', desc: 'Diagnose und Behandlung von Herz- und Gefäßerkrankungen mit Geräten auf Expertenniveau.' },
    neurology: { title: 'Neurologie', desc: 'Behandlung von Migräne, Rückenschmerzen, Schlafstörungen und Erkrankungen des Nervensystems.' },
    dentistry: { title: 'Zahnmedizin', desc: 'Schmerzfreie Behandlung, Implantation und ästhetische Restauration der Zähne.' },
    diagnostics: { title: 'Diagnostik', desc: 'MRT, CT, Ultraschall und Laboruntersuchungen mit schnellen Ergebnissen.' },
    pediatrics: { title: 'Pädiatrie', desc: 'Sorge um die Gesundheit der Kinder: Vorsorge, Impfung und fachärztliche Betreuung.' },
    cosmetology: { title: 'Kosmetologie', desc: 'Moderne apparative und injektionsbasierte Methoden für gesunde, schöne Haut.' },
  },
}

/* --------------------------------------------------------------- advantages */

const advMeta = ['Award', 'Cpu', 'LayoutGrid', 'CalendarClock', 'Video', 'HeartHandshake']

const advText: Record<Lang, { title: string; desc: string }[]> = {
  ru: [
    { title: 'Опытные специалисты', desc: 'Врачи высшей категории с международной практикой и реальными результатами.' },
    { title: 'Современное оборудование', desc: 'Диагностические комплексы экспертного класса от мировых производителей.' },
    { title: 'Более 50 направлений', desc: 'Полный спектр медицинских услуг в одном месте — без лишних визитов.' },
    { title: 'Работаем ежедневно', desc: 'Приём с 8:00 до 21:00 семь дней в неделю, включая праздники.' },
    { title: 'Онлайн-консультации', desc: 'Видеоприём со специалистом из любой точки мира в удобное время.' },
    { title: 'Индивидуальный подход', desc: 'Персональный план лечения и сопровождение на каждом этапе.' },
  ],
  en: [
    { title: 'Experienced specialists', desc: 'Top-category doctors with international practice and real results.' },
    { title: 'Modern equipment', desc: 'Expert-grade diagnostic systems from world manufacturers.' },
    { title: 'Over 50 specialties', desc: 'A full range of medical services in one place — no extra visits.' },
    { title: 'Open every day', desc: 'Appointments 8:00–21:00 seven days a week, including holidays.' },
    { title: 'Online consultations', desc: 'Video visits with a specialist from anywhere, at a convenient time.' },
    { title: 'Individual approach', desc: 'A personal treatment plan and support at every stage.' },
  ],
  de: [
    { title: 'Erfahrene Spezialisten', desc: 'Ärzte der höchsten Kategorie mit internationaler Praxis und echten Ergebnissen.' },
    { title: 'Moderne Geräte', desc: 'Diagnosesysteme auf Expertenniveau von Weltherstellern.' },
    { title: 'Über 50 Fachbereiche', desc: 'Das volle Spektrum medizinischer Leistungen an einem Ort — ohne zusätzliche Besuche.' },
    { title: 'Täglich geöffnet', desc: 'Termine von 8:00 bis 21:00 an sieben Tagen die Woche, auch an Feiertagen.' },
    { title: 'Online-Beratungen', desc: 'Video-Termine mit einem Spezialisten von überall, zu passender Zeit.' },
    { title: 'Individueller Ansatz', desc: 'Ein persönlicher Behandlungsplan und Begleitung in jeder Phase.' },
  ],
}

/* -------------------------------------------------------------------- stats */

const statMeta: { value: number; suffix: string }[] = [
  { value: 15, suffix: '+' },
  { value: 120, suffix: '' },
  { value: 25000, suffix: '+' },
  { value: 98, suffix: '%' },
]

const statLabels: Record<Lang, string[]> = {
  ru: ['лет опыта', 'врачей', 'пациентов', 'довольных клиентов'],
  en: ['years of experience', 'doctors', 'patients', 'satisfied clients'],
  de: ['Jahre Erfahrung', 'Ärzte', 'Patienten', 'zufriedene Kunden'],
}

/* ------------------------------------------------------------------ reviews */

const reviewMeta: { rating: number; photo: string }[] = [
  { rating: 5, photo: 'https://i.pravatar.cc/150?img=5' },
  { rating: 5, photo: 'https://i.pravatar.cc/150?img=12' },
  { rating: 5, photo: 'https://i.pravatar.cc/150?img=9' },
  { rating: 4, photo: 'https://i.pravatar.cc/150?img=15' },
  { rating: 5, photo: 'https://i.pravatar.cc/150?img=24' },
]

const reviewText: Record<Lang, { name: string; text: string; date: string }[]> = {
  ru: [
    { name: 'Алина К.', text: 'Записалась онлайн за минуту, врач внимательный, всё объяснил. Клиника выглядит дорого и современно.', date: '12 мая 2026' },
    { name: 'Михаил Р.', text: 'Делал МРТ — быстро, результаты прислали в личный кабинет в тот же день. Очень удобно.', date: '28 апреля 2026' },
    { name: 'Екатерина Д.', text: 'Кардиолог Елена Сергеевна — профессионал. Подобрала лечение, теперь чувствую себя отлично.', date: '3 июня 2026' },
    { name: 'Сергей П.', text: 'Хорошая клиника, приятный персонал. Немного ждал в очереди, но в целом всё на высоте.', date: '19 марта 2026' },
    { name: 'Ольга В.', text: 'Веду здесь беременность. Спокойно, бережно, всегда на связи. Спасибо команде!', date: '7 июня 2026' },
  ],
  en: [
    { name: 'Alina K.', text: 'Booked online in a minute, the doctor was attentive and explained everything. The clinic looks premium and modern.', date: 'May 12, 2026' },
    { name: 'Mikhail R.', text: 'Had an MRI — fast, and the results came to my account the same day. Very convenient.', date: 'April 28, 2026' },
    { name: 'Ekaterina D.', text: 'Cardiologist Elena Sergeevna is a pro. She chose the right treatment, now I feel great.', date: 'June 3, 2026' },
    { name: 'Sergey P.', text: 'Good clinic, pleasant staff. Waited a little in line, but overall everything is top-notch.', date: 'March 19, 2026' },
    { name: 'Olga V.', text: 'I follow my pregnancy here. Calm, gentle, always in touch. Thank you, team!', date: 'June 7, 2026' },
  ],
  de: [
    { name: 'Alina K.', text: 'In einer Minute online gebucht, der Arzt war aufmerksam und hat alles erklärt. Die Klinik wirkt hochwertig und modern.', date: '12. Mai 2026' },
    { name: 'Michail R.', text: 'Hatte ein MRT — schnell, und die Ergebnisse kamen am selben Tag ins Konto. Sehr praktisch.', date: '28. April 2026' },
    { name: 'Ekaterina D.', text: 'Die Kardiologin Elena Sergejewna ist ein Profi. Sie hat die richtige Behandlung gewählt, jetzt geht es mir bestens.', date: '3. Juni 2026' },
    { name: 'Sergej P.', text: 'Gute Klinik, freundliches Personal. Habe kurz gewartet, aber insgesamt ist alles erstklassig.', date: '19. März 2026' },
    { name: 'Olga W.', text: 'Ich lasse hier meine Schwangerschaft betreuen. Ruhig, behutsam, immer erreichbar. Danke, Team!', date: '7. Juni 2026' },
  ],
}

/* --------------------------------------------------------------------- faqs */

const faqText: Record<Lang, FaqItem[]> = {
  ru: [
    { q: 'Как записаться на приём?', a: 'Нажмите кнопку «Записаться» в шапке сайта или перейдите в раздел онлайн-записи. Выберите услугу, врача, удобную дату и время — подтверждение придёт на email и в SMS.' },
    { q: 'Можно ли получить консультацию онлайн?', a: 'Да, многие наши специалисты ведут видеоконсультации. При выборе врача обратите внимание на отметку «Онлайн-приём».' },
    { q: 'Принимаете ли вы по ДМС?', a: 'Мы сотрудничаем с большинством крупных страховых компаний. Уточните детали у администратора при записи.' },
    { q: 'Где посмотреть результаты анализов?', a: 'Все результаты загружаются в ваш личный кабинет, как только готовы. Вы также можете экспортировать их в PDF.' },
    { q: 'Можно ли отменить или перенести запись?', a: 'Да, в личном кабинете или по телефону не позднее чем за 3 часа до приёма — без каких-либо штрафов.' },
    { q: 'Есть ли парковка у клиники?', a: 'Для пациентов доступна бесплатная подземная парковка. Въезд со стороны главного входа.' },
  ],
  en: [
    { q: 'How do I book an appointment?', a: 'Click the “Book” button in the header or go to the online booking section. Choose a service, doctor, convenient date and time — confirmation arrives by email and SMS.' },
    { q: 'Can I get a consultation online?', a: 'Yes, many of our specialists offer video consultations. When choosing a doctor, look for the “Online visit” mark.' },
    { q: 'Do you accept private health insurance?', a: 'We cooperate with most major insurance companies. Check the details with the administrator when booking.' },
    { q: 'Where can I see my test results?', a: 'All results are uploaded to your patient account as soon as they are ready. You can also export them to PDF.' },
    { q: 'Can I cancel or reschedule an appointment?', a: 'Yes, in your account or by phone no later than 3 hours before the appointment — with no penalties.' },
    { q: 'Is there parking at the clinic?', a: 'Free underground parking is available for patients. The entrance is on the main-entrance side.' },
  ],
  de: [
    { q: 'Wie buche ich einen Termin?', a: 'Klicken Sie auf „Termin“ in der Kopfzeile oder gehen Sie zum Bereich Online-Buchung. Wählen Sie Leistung, Arzt, Datum und Zeit — die Bestätigung kommt per E-Mail und SMS.' },
    { q: 'Kann ich eine Beratung online erhalten?', a: 'Ja, viele unserer Spezialisten bieten Videoberatungen an. Achten Sie bei der Arztwahl auf die Markierung „Online-Termin“.' },
    { q: 'Akzeptieren Sie private Krankenversicherung?', a: 'Wir arbeiten mit den meisten großen Versicherungen zusammen. Klären Sie die Details bei der Buchung mit der Verwaltung.' },
    { q: 'Wo sehe ich meine Untersuchungsergebnisse?', a: 'Alle Ergebnisse werden in Ihr Patientenkonto hochgeladen, sobald sie fertig sind. Sie können sie auch als PDF exportieren.' },
    { q: 'Kann ich einen Termin absagen oder verschieben?', a: 'Ja, im Konto oder telefonisch spätestens 3 Stunden vor dem Termin — ohne Gebühren.' },
    { q: 'Gibt es Parkplätze an der Klinik?', a: 'Für Patienten steht eine kostenlose Tiefgarage zur Verfügung. Die Einfahrt befindet sich an der Seite des Haupteingangs.' },
  ],
}

/* ------------------------------------------------------------------- prices */

const categoryLabels: Record<Lang, Record<string, string>> = {
  ru: {
    therapy: 'Терапия', cardiology: 'Кардиология', neurology: 'Неврология', dermatology: 'Дерматология',
    orthopedics: 'Ортопедия', endocrinology: 'Эндокринология', ophthalmology: 'Офтальмология',
    gynecology: 'Гинекология', diagnostics: 'Диагностика', online: 'Онлайн',
  },
  en: {
    therapy: 'Therapy', cardiology: 'Cardiology', neurology: 'Neurology', dermatology: 'Dermatology',
    orthopedics: 'Orthopedics', endocrinology: 'Endocrinology', ophthalmology: 'Ophthalmology',
    gynecology: 'Gynecology', diagnostics: 'Diagnostics', online: 'Online',
  },
  de: {
    therapy: 'Therapie', cardiology: 'Kardiologie', neurology: 'Neurologie', dermatology: 'Dermatologie',
    orthopedics: 'Orthopädie', endocrinology: 'Endokrinologie', ophthalmology: 'Augenheilkunde',
    gynecology: 'Gynäkologie', diagnostics: 'Diagnostik', online: 'Online',
  },
}

const priceMeta: { cat: string; price: number }[] = [
  { cat: 'therapy', price: 2500 },
  { cat: 'therapy', price: 1900 },
  { cat: 'cardiology', price: 3500 },
  { cat: 'cardiology', price: 1200 },
  { cat: 'cardiology', price: 3800 },
  { cat: 'neurology', price: 3200 },
  { cat: 'neurology', price: 2900 },
  { cat: 'dermatology', price: 2800 },
  { cat: 'dermatology', price: 1500 },
  { cat: 'orthopedics', price: 3800 },
  { cat: 'orthopedics', price: 4200 },
  { cat: 'endocrinology', price: 3000 },
  { cat: 'endocrinology', price: 2100 },
  { cat: 'ophthalmology', price: 3300 },
  { cat: 'ophthalmology', price: 2600 },
  { cat: 'gynecology', price: 3400 },
  { cat: 'gynecology', price: 2400 },
  { cat: 'diagnostics', price: 750 },
  { cat: 'diagnostics', price: 6500 },
  { cat: 'online', price: 1990 },
]

const priceService: Record<Lang, string[]> = {
  ru: [
    'Первичный приём терапевта', 'Повторный приём терапевта', 'Приём кардиолога', 'ЭКГ с расшифровкой',
    'Эхокардиография (УЗИ сердца)', 'Приём невролога', 'УЗДГ сосудов головы и шеи', 'Приём дерматолога',
    'Дерматоскопия', 'Приём ортопеда-травматолога', 'Внутрисуставная инъекция', 'Приём эндокринолога',
    'УЗИ щитовидной железы', 'Приём офтальмолога', 'ОКТ сетчатки', 'Приём гинеколога',
    'УЗИ малого таза', 'Общий анализ крови', 'МРТ одного отдела', 'Видеоконсультация (онлайн)',
  ],
  en: [
    'Initial therapist appointment', 'Follow-up therapist appointment', 'Cardiologist appointment', 'ECG with interpretation',
    'Echocardiography (heart ultrasound)', 'Neurologist appointment', 'Doppler ultrasound of head & neck vessels', 'Dermatologist appointment',
    'Dermatoscopy', 'Orthopedic traumatologist appointment', 'Intra-articular injection', 'Endocrinologist appointment',
    'Thyroid ultrasound', 'Ophthalmologist appointment', 'Retinal OCT', 'Gynecologist appointment',
    'Pelvic ultrasound', 'Complete blood count', 'MRI of one region', 'Video consultation (online)',
  ],
  de: [
    'Erstvorstellung beim Therapeuten', 'Folgetermin beim Therapeuten', 'Termin beim Kardiologen', 'EKG mit Befundung',
    'Echokardiographie (Herz-Ultraschall)', 'Termin beim Neurologen', 'Doppler-Ultraschall der Kopf- und Halsgefäße', 'Termin beim Dermatologen',
    'Dermatoskopie', 'Termin beim Orthopäden-Traumatologen', 'Intraartikuläre Injektion', 'Termin beim Endokrinologen',
    'Schilddrüsen-Ultraschall', 'Termin beim Augenarzt', 'Netzhaut-OCT', 'Termin beim Gynäkologen',
    'Becken-Ultraschall', 'Großes Blutbild', 'MRT einer Region', 'Videoberatung (online)',
  ],
}

/* ------------------------------------------------------------------- promos */

const promoMeta: { badge: string }[] = [{ badge: '−30%' }, { badge: '−25%' }, { badge: '990 ₽' }]

const promoText: Record<Lang, { title: string; desc: string; until: string }[]> = {
  ru: [
    { title: 'Комплексное обследование сердца', desc: 'Консультация кардиолога + ЭКГ + УЗИ сердца со скидкой 30%.', until: 'до 31 июля' },
    { title: 'Check-up «Здоровье 360°»', desc: 'Полная диагностика организма за один день. Анализы, УЗИ и приёмы специалистов.', until: 'до 15 августа' },
    { title: 'Первая онлайн-консультация', desc: 'Видеоприём терапевта для новых пациентов всего за 990 ₽.', until: 'постоянно' },
  ],
  en: [
    { title: 'Comprehensive heart check', desc: 'Cardiologist consultation + ECG + heart ultrasound at 30% off.', until: 'until July 31' },
    { title: 'Check-up “Health 360°”', desc: 'Full body diagnostics in one day. Lab tests, ultrasound and specialist visits.', until: 'until August 15' },
    { title: 'First online consultation', desc: 'Therapist video visit for new patients for just 990 ₽.', until: 'ongoing' },
  ],
  de: [
    { title: 'Umfassende Herzuntersuchung', desc: 'Kardiologen-Beratung + EKG + Herz-Ultraschall mit 30% Rabatt.', until: 'bis 31. Juli' },
    { title: 'Check-up „Gesundheit 360°“', desc: 'Vollständige Körperdiagnostik an einem Tag. Laboruntersuchungen, Ultraschall und Facharzttermine.', until: 'bis 15. August' },
    { title: 'Erste Online-Beratung', desc: 'Therapeuten-Video-Termin für neue Patienten für nur 990 ₽.', until: 'dauerhaft' },
  ],
}

/* ------------------------------------------------------------------ builder */

export function getContent(lang: Lang) {
  return {
    services: serviceMeta.map((m): Service => ({ ...m, ...serviceText[lang][m.id] })),
    advantages: advMeta.map((icon, i): Advantage => ({ icon, ...advText[lang][i] })),
    stats: statMeta.map((m, i): Stat => ({ ...m, label: statLabels[lang][i] })),
    reviews: reviewMeta.map((m, i): Review => ({ ...m, ...reviewText[lang][i] })),
    faqs: faqText[lang],
    prices: priceMeta.map((m, i): PriceRow => ({ service: priceService[lang][i], category: categoryLabels[lang][m.cat], price: m.price })),
    promos: promoMeta.map((m, i): Promo => ({ ...m, ...promoText[lang][i] })),
  }
}

export const useContent = () => getContent(useLang().lang)

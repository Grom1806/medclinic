export type Service = {
  id: string
  title: string
  desc: string
  icon: string // lucide icon name
  image: string
  from: number
}

export const services: Service[] = [
  { id: 'cardiology', title: 'Кардиология', desc: 'Диагностика и лечение заболеваний сердца и сосудов на оборудовании экспертного класса.', icon: 'HeartPulse', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=70', from: 2500 },
  { id: 'neurology', title: 'Неврология', desc: 'Лечение мигрени, болей в спине, расстройств сна и заболеваний нервной системы.', icon: 'Brain', image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=70', from: 3200 },
  { id: 'dentistry', title: 'Стоматология', desc: 'Безболезненное лечение, имплантация и эстетическая реставрация зубов.', icon: 'Stethoscope', image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=70', from: 1800 },
  { id: 'diagnostics', title: 'Диагностика', desc: 'МРТ, КТ, УЗИ и лабораторные анализы с быстрой выдачей результатов.', icon: 'Activity', image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=800&q=70', from: 1500 },
  { id: 'pediatrics', title: 'Педиатрия', desc: 'Забота о здоровье детей: профилактика, вакцинация и наблюдение специалистов.', icon: 'Baby', image: 'https://images.unsplash.com/photo-1632053002928-1919a1ad4c0c?auto=format&fit=crop&w=800&q=70', from: 2200 },
  { id: 'cosmetology', title: 'Косметология', desc: 'Современные аппаратные и инъекционные методики для здоровья и красоты кожи.', icon: 'Sparkles', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=70', from: 2800 },
]

export type Advantage = { icon: string; title: string; desc: string }
export const advantages: Advantage[] = [
  { icon: 'Award', title: 'Опытные специалисты', desc: 'Врачи высшей категории с международной практикой и реальными результатами.' },
  { icon: 'Cpu', title: 'Современное оборудование', desc: 'Диагностические комплексы экспертного класса от мировых производителей.' },
  { icon: 'LayoutGrid', title: 'Более 50 направлений', desc: 'Полный спектр медицинских услуг в одном месте — без лишних визитов.' },
  { icon: 'CalendarClock', title: 'Работаем ежедневно', desc: 'Приём с 8:00 до 21:00 семь дней в неделю, включая праздники.' },
  { icon: 'Video', title: 'Онлайн-консультации', desc: 'Видеоприём со специалистом из любой точки мира в удобное время.' },
  { icon: 'HeartHandshake', title: 'Индивидуальный подход', desc: 'Персональный план лечения и сопровождение на каждом этапе.' },
]

export type Stat = { value: number; suffix: string; label: string }
export const stats: Stat[] = [
  { value: 15, suffix: '+', label: 'лет опыта' },
  { value: 120, suffix: '', label: 'врачей' },
  { value: 25000, suffix: '+', label: 'пациентов' },
  { value: 98, suffix: '%', label: 'довольных клиентов' },
]

export type Review = {
  name: string
  rating: number
  text: string
  date: string
  photo: string
}
export const reviews: Review[] = [
  { name: 'Алина К.', rating: 5, text: 'Записалась онлайн за минуту, врач внимательный, всё объяснил. Клиника выглядит дорого и современно.', date: '12 мая 2026', photo: 'https://i.pravatar.cc/150?img=5' },
  { name: 'Михаил Р.', rating: 5, text: 'Делал МРТ — быстро, результаты прислали в личный кабинет в тот же день. Очень удобно.', date: '28 апреля 2026', photo: 'https://i.pravatar.cc/150?img=12' },
  { name: 'Екатерина Д.', rating: 5, text: 'Кардиолог Елена Сергеевна — профессионал. Подобрала лечение, теперь чувствую себя отлично.', date: '3 июня 2026', photo: 'https://i.pravatar.cc/150?img=9' },
  { name: 'Сергей П.', rating: 4, text: 'Хорошая клиника, приятный персонал. Немного ждал в очереди, но в целом всё на высоте.', date: '19 марта 2026', photo: 'https://i.pravatar.cc/150?img=15' },
  { name: 'Ольга В.', rating: 5, text: 'Веду здесь беременность. Спокойно, бережно, всегда на связи. Спасибо команде!', date: '7 июня 2026', photo: 'https://i.pravatar.cc/150?img=24' },
]

export type FaqItem = { q: string; a: string }
export const faqs: FaqItem[] = [
  { q: 'Как записаться на приём?', a: 'Нажмите кнопку «Записаться» в шапке сайта или перейдите в раздел онлайн-записи. Выберите услугу, врача, удобную дату и время — подтверждение придёт на email и в SMS.' },
  { q: 'Можно ли получить консультацию онлайн?', a: 'Да, многие наши специалисты ведут видеоконсультации. При выборе врача обратите внимание на отметку «Онлайн-приём».' },
  { q: 'Принимаете ли вы по ДМС?', a: 'Мы сотрудничаем с большинством крупных страховых компаний. Уточните детали у администратора при записи.' },
  { q: 'Где посмотреть результаты анализов?', a: 'Все результаты загружаются в ваш личный кабинет, как только готовы. Вы также можете экспортировать их в PDF.' },
  { q: 'Можно ли отменить или перенести запись?', a: 'Да, в личном кабинете или по телефону не позднее чем за 3 часа до приёма — без каких-либо штрафов.' },
  { q: 'Есть ли парковка у клиники?', a: 'Для пациентов доступна бесплатная подземная парковка. Въезд со стороны главного входа.' },
]

export type PriceRow = { service: string; category: string; price: number }
export const prices: PriceRow[] = [
  { service: 'Первичный приём терапевта', category: 'Терапия', price: 2500 },
  { service: 'Повторный приём терапевта', category: 'Терапия', price: 1900 },
  { service: 'Приём кардиолога', category: 'Кардиология', price: 3500 },
  { service: 'ЭКГ с расшифровкой', category: 'Кардиология', price: 1200 },
  { service: 'Эхокардиография (УЗИ сердца)', category: 'Кардиология', price: 3800 },
  { service: 'Приём невролога', category: 'Неврология', price: 3200 },
  { service: 'УЗДГ сосудов головы и шеи', category: 'Неврология', price: 2900 },
  { service: 'Приём дерматолога', category: 'Дерматология', price: 2800 },
  { service: 'Дерматоскопия', category: 'Дерматология', price: 1500 },
  { service: 'Приём ортопеда-травматолога', category: 'Ортопедия', price: 3800 },
  { service: 'Внутрисуставная инъекция', category: 'Ортопедия', price: 4200 },
  { service: 'Приём эндокринолога', category: 'Эндокринология', price: 3000 },
  { service: 'УЗИ щитовидной железы', category: 'Эндокринология', price: 2100 },
  { service: 'Приём офтальмолога', category: 'Офтальмология', price: 3300 },
  { service: 'ОКТ сетчатки', category: 'Офтальмология', price: 2600 },
  { service: 'Приём гинеколога', category: 'Гинекология', price: 3400 },
  { service: 'УЗИ малого таза', category: 'Гинекология', price: 2400 },
  { service: 'Общий анализ крови', category: 'Диагностика', price: 750 },
  { service: 'МРТ одного отдела', category: 'Диагностика', price: 6500 },
  { service: 'Видеоконсультация (онлайн)', category: 'Онлайн', price: 1990 },
]

export const promos = [
  { title: 'Комплексное обследование сердца', desc: 'Консультация кардиолога + ЭКГ + УЗИ сердца со скидкой 30%.', badge: '−30%', until: 'до 31 июля' },
  { title: 'Check-up «Здоровье 360°»', desc: 'Полная диагностика организма за один день. Анализы, УЗИ и приёмы специалистов.', badge: '−25%', until: 'до 15 августа' },
  { title: 'Первая онлайн-консультация', desc: 'Видеоприём терапевта для новых пациентов всего за 990 ₽.', badge: '990 ₽', until: 'постоянно' },
]

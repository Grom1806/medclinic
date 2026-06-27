import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Send, Facebook, Instagram, Youtube } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoMark} aria-hidden>✚</span>
              <span>AURA<small>clinic</small></span>
            </Link>
            <p className={styles.about}>
              Современная медицинская клиника полного цикла. Доверие тысяч пациентов,
              более 50 направлений и забота на каждом этапе лечения.
            </p>
            <div className={styles.social}>
              <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={18} /></a>
            </div>
          </div>

          <div className={styles.col}>
            <h4>Навигация</h4>
            <Link to="/about">О клинике</Link>
            <Link to="/doctors">Врачи</Link>
            <Link to="/services">Услуги</Link>
            <Link to="/prices">Цены</Link>
            <Link to="/faq">FAQ</Link>
          </div>

          <div className={styles.col}>
            <h4>Пациентам</h4>
            <Link to="/booking">Онлайн-запись</Link>
            <Link to="/contacts">Контакты</Link>
            <a href="#">Личный кабинет</a>
            <a href="#">Политика конфиденциальности</a>
            <a href="#">Лицензии</a>
          </div>

          <div className={styles.col}>
            <h4>Контакты</h4>
            <a href="tel:+74951234567"><Phone size={15} /> +7 495 123-45-67</a>
            <a href="mailto:info@aura-clinic.ru"><Mail size={15} /> info@aura-clinic.ru</a>
            <span><MapPin size={15} /> Москва, ул. Здоровья, 15</span>
            <form className={styles.subscribe} onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email для новостей" aria-label="Email" required />
              <button aria-label="Подписаться"><Send size={16} /></button>
            </form>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} AURA clinic. Все права защищены.</span>
          <span>Лицензия № ЛО-77-01-000000 от 01.01.2024</span>
        </div>
      </div>
    </footer>
  )
}

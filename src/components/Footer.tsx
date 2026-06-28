import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Send, Facebook, Instagram, Youtube } from 'lucide-react'
import { useT } from '../i18n'
import styles from './Footer.module.css'

export default function Footer() {
  const t = useT()
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoMark} aria-hidden>✚</span>
              <span>AURA<small>clinic</small></span>
            </Link>
            <p className={styles.about}>{t.footer.about}</p>
            <div className={styles.social}>
              <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={18} /></a>
            </div>
          </div>

          <div className={styles.col}>
            <h4>{t.footer.navTitle}</h4>
            <Link to="/about">{t.nav.about}</Link>
            <Link to="/doctors">{t.nav.doctors}</Link>
            <Link to="/services">{t.nav.services}</Link>
            <Link to="/prices">{t.nav.prices}</Link>
            <Link to="/faq">{t.nav.faq}</Link>
          </div>

          <div className={styles.col}>
            <h4>{t.footer.patientsTitle}</h4>
            <Link to="/booking">{t.common.onlineBooking}</Link>
            <Link to="/contacts">{t.nav.contacts}</Link>
            <a href="#">{t.footer.account}</a>
            <a href="#">{t.footer.privacy}</a>
            <a href="#">{t.footer.licenses}</a>
          </div>

          <div className={styles.col}>
            <h4>{t.footer.contactsTitle}</h4>
            <a href="tel:+74951234567"><Phone size={15} /> +7 495 123-45-67</a>
            <a href="mailto:info@aura-clinic.ru"><Mail size={15} /> info@aura-clinic.ru</a>
            <span><MapPin size={15} /> {t.contacts.addressValue}</span>
            <form className={styles.subscribe} onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder={t.footer.subscribePh} aria-label="Email" required />
              <button aria-label="Subscribe"><Send size={16} /></button>
            </form>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} AURA clinic. {t.footer.rights}</span>
          <span>{t.footer.license}</span>
        </div>
      </div>
    </footer>
  )
}

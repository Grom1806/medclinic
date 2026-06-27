import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Moon, Sun, Phone, CalendarPlus } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import styles from './Header.module.css'

const links = [
  { to: '/', label: 'Главная' },
  { to: '/about', label: 'О клинике' },
  { to: '/doctors', label: 'Врачи' },
  { to: '/services', label: 'Услуги' },
  { to: '/prices', label: 'Цены' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contacts', label: 'Контакты' },
]

const langs = ['RU', 'EN', 'DE']

export default function Header() {
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [lang, setLang] = useState('RU')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} onClick={() => setOpen(false)}>
          <span className={styles.logoMark} aria-hidden>✚</span>
          <span className={styles.logoText}>AURA<small>clinic</small></span>
        </Link>

        <nav className={styles.nav} aria-label="Основная навигация">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
              end={l.to === '/'}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href="tel:+74951234567" className={styles.phone}>
            <Phone size={16} />
            <span>+7 495 123-45-67</span>
          </a>

          <div className={styles.lang} role="group" aria-label="Язык">
            {langs.map((l) => (
              <button
                key={l}
                className={`${styles.langBtn} ${lang === l ? styles.langActive : ''}`}
                onClick={() => setLang(l)}
              >
                {l}
              </button>
            ))}
          </div>

          <button className={styles.icon} onClick={toggle} aria-label="Переключить тему">
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <Link to="/booking" className={`btn btn-primary btn-sm ${styles.cta}`}>
            <CalendarPlus size={16} /> Записаться
          </Link>

          <button className={styles.burger} onClick={() => setOpen((v) => !v)} aria-label="Меню" aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.mobile}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.active : ''}`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
            <a href="tel:+74951234567" className={styles.mobileLink}><Phone size={16} /> +7 495 123-45-67</a>
            <Link to="/booking" className="btn btn-primary" onClick={() => setOpen(false)}>
              <CalendarPlus size={16} /> Записаться на приём
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Users } from 'lucide-react'
import Page from '../components/Page'

export default function NotFound() {
  return (
    <Page title="Страница не найдена">
      <section style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: '80px 0' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(6rem, 20vw, 12rem)', lineHeight: 1 }}>404</div>
            <h1 className="section-title" style={{ marginTop: 8 }}>Страница не найдена</h1>
            <p className="section-sub" style={{ margin: '0 auto 28px' }}>
              Возможно, страница была перемещена или удалена. Вернитесь на главную или выберите врача.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/" className="btn btn-primary"><Home size={18} /> На главную</Link>
              <Link to="/doctors" className="btn btn-ghost"><Users size={18} /> Наши врачи</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Page>
  )
}

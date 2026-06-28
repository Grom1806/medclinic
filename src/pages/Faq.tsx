import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { useContent } from '../data/content'
import { useT } from '../i18n'
import styles from './Faq.module.css'

export default function Faq() {
  const t = useT()
  const { faqs } = useContent()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <Page title={t.nav.faq}>
      <PageHeader
        title={t.faq.title}
        subtitle={t.faq.subtitle}
        crumbs={[{ label: t.nav.faq }]}
      />
      <section className="section-sm" style={{ paddingTop: 24 }}>
        <div className="container" style={{ maxWidth: 840 }}>
          <div className={styles.list}>
            {faqs.map((f, i) => {
              const active = open === i
              return (
                <Reveal key={f.q} dir="up" delay={i * 0.04}>
                  <div className={`${styles.item} ${active ? styles.active : ''}`}>
                    <button className={styles.head} onClick={() => setOpen(active ? null : i)} aria-expanded={active}>
                      <span>{f.q}</span>
                      <span className={styles.plus} style={{ transform: active ? 'rotate(45deg)' : 'none' }}><Plus size={20} /></span>
                    </button>
                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className={styles.body}>{f.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
    </Page>
  )
}

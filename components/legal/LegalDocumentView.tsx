import React from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import type { RenderedDocxResult } from '@/lib/docx-renderer'
import styles from './LegalDocumentView.module.css'

interface LegalDocumentViewProps {
  title: string
  breadcrumbTitle?: string
  doc: RenderedDocxResult
  badgeText?: string
}

export function LegalDocumentView({
  title,
  doc,
}: LegalDocumentViewProps) {
  const org = doc.organization || 'IdentifYou Technologies (OPC) Private Limited'
  const effectiveDate = doc.effectiveDate || '1-Jan-2024'
  const lastUpdated = doc.lastUpdated || '18-Nov-2026'
  const websites = doc.websites || [
    { label: 'https://identifyyou.ai', url: 'https://identifyyou.ai' },
    { label: 'https://deiaaix.ai', url: 'https://deiaaix.ai' },
  ]

  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.main}>
        <section className={styles.legalWrap}>
          <div className={styles.w}>
            <article className={styles.legalDoc}>
              <h1 className={styles.docTitle}>{title}</h1>

              <div className={styles.metaBox}>
                <div className={styles.mbOrg}>{org}</div>
                <div className={styles.mbDetails}>
                  <span>
                    <b>Effective Date:</b> {effectiveDate}
                  </span>
                  <span className={styles.sep}>|</span>
                  <span>
                    <b>Last Updated:</b> {lastUpdated}
                  </span>
                  <span className={styles.sep}>|</span>
                  <span>
                    <b>Websites:</b>{' '}
                    {websites.map((w, idx) => (
                      <React.Fragment key={w.url}>
                        <a
                          href={w.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {w.label}
                        </a>
                        {idx < websites.length - 1 && <>&nbsp;&nbsp;·&nbsp;&nbsp;</>}
                      </React.Fragment>
                    ))}
                  </span>
                </div>
              </div>

              <div
                className={styles.docContent}
                dangerouslySetInnerHTML={{ __html: doc.html }}
              />
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

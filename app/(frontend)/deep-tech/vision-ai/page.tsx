import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Vision AI for Industrial Inspection',
  description:
    'IdentifYou engineers complete Vision AI inspection systems for manufacturing, with customer success stories across automotive, float glass, assembly, metals, textiles and effluent treatment.',
  alternates: {
    canonical: '/deep-tech/vision-ai',
  },
}

interface StatItem {
  value: string
  label: string
  highlight?: boolean
}

interface CasePoint {
  lead: string
  text: string
}

interface BrochureCase {
  id: string
  image: string
  alt: string
  caption: string
  industry: string
  title: string
  metricValue: string
  metricLabel: string
  points: CasePoint[]
  picVariant?: 'sketch' | 'cover'
  href?: string
  linkLabel?: string
}

interface DifferenceStep {
  num: string
  title: string
  desc: string
}

const heroStats: StatItem[] = [
  { value: '16 µm', label: 'Tolerance verified on every part' },
  { value: '98%', label: 'Fewer false positives' },
  { value: '<10 ms', label: 'Edge inference latency' },
  { value: '6 industries', label: 'Automotive to effluent treatment' },
]

const cellFlow: string[] = [
  'Part Feeder',
  'Conveyor',
  'Fixture',
  'Vision System',
  'AI Decision',
  'Robot',
  'Sorting / Next Process',
]

const equipmentTags: string[] = [
  'Custom Fixtures & Nests',
  'Production-Grade Inspection Stations',
  'Conveyors',
  'Pick-and-Place Robots',
  'Robotic Arms',
  'Feeders',
  'Pneumatic / Linear Mechanisms',
  'PLCs',
  'Sorting / Reject Systems',
  'Industrial Communication',
  'Safety & Guarding',
]

const precisionMetrics: StatItem[] = [
  { value: '100%', label: 'ZERO-MISS DETECTION' },
  { value: '98%', label: 'REDUCTION IN FALSE POSITIVES' },
  { value: '<10ms', label: 'EDGE INFERENCE LATENCY' },
  { value: '16 µm', label: 'TOLERANCE ON CRITICAL DIAMETERS', highlight: true },
]

const precisionFlow: string[] = [
  'Image Acquisition',
  'Processing',
  'AI Inference',
  'Measurement',
  'Decision',
  'Automated Action',
]

const stackLayers: { key: string; desc: string }[] = [
  { key: 'SENSE', desc: 'UV, laser, 3D, X-ray and thermal optics' },
  { key: 'DECIDE', desc: 'CNNs, segmentation, GANs, 3D metrology' },
  { key: 'RUN', desc: 'TensorRT / ONNX at the edge, MISRA-C core' },
  { key: 'ACT', desc: 'Relays, sorting, OPC UA, MES, alerts' },
]

const jumpLinks: { href: string; label: string }[] = [
  { href: '#automotive', label: 'Automotive components' },
  { href: '#float-glass', label: 'Float glass' },
  { href: '#assembly', label: 'Assembly & traceability' },
  { href: '#metals', label: 'Metals & process' },
  { href: '#textiles', label: 'Textiles' },
  { href: '#industrial-iot', label: 'Industrial IoT' },
]

const brochureCases: BrochureCase[] = [
  {
    id: 'automotive',
    image: '/images/vision-ai/case01-cell.jpg',
    alt: 'Pencil sketch of the eMARK MICRONS inspection cell measuring a flanged hub',
    caption: 'eMARK MICRONS: a turnkey cell combining 3D metrology, X-ray NDT and AI surface inspection.',
    industry: '01 · Automotive components',
    title: 'Dimensional inspection to micron tolerances',
    metricValue: '16 µm',
    metricLabel: 'dimensional tolerance verified on critical diameters, on every part.',
    picVariant: 'sketch',
    points: [
      {
        lead: 'One-flash 3D capture.',
        text: '405 nm blue-light fringe projection, 100 × 100 mm field, no part rotation.',
      },
      {
        lead: 'Sub-pixel fitting.',
        text: 'Virtual pin fitting checks ID major, ID BPD, OD DOP and hub thickness.',
      },
      {
        lead: 'No re-clamping error.',
        text: 'A precision 3-V block nest holds each part; Gauge R&R validated.',
      },
      {
        lead: 'Below the surface too.',
        text: 'X-ray finds porosity to 50 µm; 360° AI imaging at 15 µm/pixel.',
      },
    ],
    href: '/success-stories/vision-ai-complex-dimension',
    linkLabel: 'See the precision setup →',
  },
  {
    id: 'float-glass',
    image: '/images/vision-ai/case02-zebra.jpg',
    alt: 'Zebra-board distortion signatures in float glass',
    caption: 'Zebra-board distortion signatures read with laser optics.',
    industry: '02 · Float glass',
    title: 'Rule-based to AI, safely',
    metricValue: '98%',
    metricLabel: 'fewer false positives from dust, water spots and flicker.',
    points: [
      {
        lead: 'Hybrid core.',
        text: 'MISRA-C / LabVIEW keeps the line running; AI runs decoupled at the edge.',
      },
      {
        lead: 'Rare defects, covered.',
        text: 'GAN-made defects and cloud MLOps keep the model learning.',
      },
      {
        lead: 'Predictive.',
        text: 'Defect logs plus furnace data flag a failing zone or roller days ahead.',
      },
    ],
    href: '/success-stories/zebra-line-inspection',
    linkLabel: 'Read the Zebra Line Inspection story →',
  },
  {
    id: 'assembly',
    image: '/images/vision-ai/case03-tray.jpg',
    alt: 'Schematic of a tray with a missing part and a mixed model flagged in orange',
    caption: 'Schematic: a missing part and a mixed model flagged (orange).',
    industry: '03 · Assembly & traceability',
    title: 'Every tray, verified',
    metricValue: '11',
    metricLabel: 'automated checks per tray, from missing part to mixed model.',
    points: [
      {
        lead: 'Recipe-driven.',
        text: 'A QR scan loads the recipe; a laser sensor confirms height first.',
      },
      {
        lead: 'Identity, not presence.',
        text: 'Verifies QR data and part numbers; flags mixed parts or models.',
      },
      {
        lead: 'Clear verdict.',
        text: 'Colour-coded PASS / FAIL with the reason, logged and CSV-exported.',
      },
    ],
  },
  {
    id: 'metals',
    image: '/images/vision-ai/case04-thermal.jpg',
    alt: 'Thermal sensor on a foundry line streaming OPC UA to an edge device that sends a WhatsApp alert',
    caption: 'Anomaly caught at the edge; the alert reaches the team on WhatsApp.',
    industry: '04 · Metals & process',
    title: 'Thermal watch, no PC',
    metricValue: '1–32',
    metricLabel: 'Fluke TV30 / T40 thermal sensors per edge gateway, monitored 24/7.',
    points: [
      {
        lead: 'Plug and play.',
        text: 'Streams OPC UA over Ethernet, with Wi-Fi and a mobile app.',
      },
      {
        lead: 'Instant alerts.',
        text: 'On-device anomaly detection pushes WhatsApp alerts, e.g. a hot foundry zone.',
      },
      {
        lead: 'Secure.',
        text: 'Local processing, outbound-only traffic, industrial-hardened build.',
      },
    ],
    href: '/success-stories/fluke-t40',
    linkLabel: 'Read the Fluke T40 story →',
  },
  {
    id: 'textiles',
    image: '/images/vision-ai/case05-pattscan.jpg',
    alt: 'pattSCAN machine with UV lighting, high-resolution cameras, weighing system and a dedicated PC',
    caption: 'pattSCAN: UV lighting, HR cameras, weighing and a dedicated PC.',
    industry: '05 · Textiles · pattSCAN',
    title: 'Yarn shade, caught early',
    metricValue: '2',
    metricLabel: 'views of each package: top-view UV pattern scan and side-view HR area scan.',
    points: [
      {
        lead: 'The flaw.',
        text: 'Shade varies between and within packages, showing up later in dyed fabric.',
      },
      {
        lead: 'The cost.',
        text: 'Rejecting sections, re-dyeing or washing is slow and financially unviable.',
      },
      {
        lead: 'The fix.',
        text: 'UV vision at package delivery stops off-shade yarn before it moves on.',
      },
    ],
    href: '/success-stories/machine-vision',
    linkLabel: 'Read the Machine Vision story →',
  },
  {
    id: 'industrial-iot',
    image: '/images/vision-ai/case06-effluent.jpg',
    alt: 'Effluent treatment plant aeration tank',
    caption: 'mBASE monitors effluent flow at the treatment plant.',
    industry: '06 · Industrial IoT · mBASE',
    title: 'Effluent flow, visible from anywhere',
    metricValue: '2',
    metricLabel: 'flow sensors per device, reported to the cloud from the treatment plant.',
    picVariant: 'cover',
    points: [
      {
        lead: 'No plant network.',
        text: 'SIM-based GPRS sends values straight to the cloud.',
      },
      {
        lead: 'Client-ready.',
        text: 'Custom report formats and user-set warning limits.',
      },
      {
        lead: 'Beyond flow.',
        text: 'The same AI-driven IIoT approach covers water quality monitoring, chemical dosing optimisation and compliance reporting.',
      },
    ],
    href: '/success-stories',
    linkLabel: 'Read the ETP story →',
  },
]

const differenceFlow: string[] = ['Sense', 'Analyze', 'Measure', 'Decide', 'Act']

const differenceSteps: DifferenceStep[] = [
  { num: '1', title: 'Advanced Imaging', desc: '2D · 3D · UV · Thermal · Laser · X-ray' },
  {
    num: '2',
    title: 'AI & Vision Intelligence',
    desc: 'Detection · Classification · Anomaly Detection · Measurement',
  },
  { num: '3', title: 'Precision Engineering', desc: 'Fixtures · Nests · Tooling · Positioning' },
  {
    num: '4',
    title: 'Industrial Automation',
    desc: 'Conveyors · Robots · Pick & Place · PLC · Sorting',
  },
  {
    num: '5',
    title: 'Production Deployment',
    desc: 'Cycle Time · Throughput · Integration · Commissioning',
  },
]

export default function VisionAIPage() {
  return (
    <div className={styles.page}>
      <Header />

      {/* 1. TOP HERO BANNER (STANDARD 450PX HEIGHT) */}
      <section className={styles.sectionHeroBanner}>
        <img
          src="/images/vision_ai_hero_new.png"
          alt="Vision AI Background"
          width={1920}
          height={1080}
          className={styles.heroBgImage}
        />
        <div className={styles.heroDarkOverlay} />
        <div className={styles.heroContainer}>
          <div className={styles.heroCardDark}>
            <p className={styles.kick} style={{ color: '#94c640' }}>
              Vision AI
            </p>
            <h1 className={styles.heroTitle}>Intelligent Vision for Intelligent Manufacturing</h1>
            <p className={styles.heroLead}>
              Transform images into actionable intelligence for quality, production and automated operations.
            </p>
            <p className={styles.heroSub}>
              IdentifYou engineers AI-powered visual intelligence for modern manufacturing, transforming visual data into
              precise, real-time operational decisions.
            </p>
            <div className={styles.ctas}>
              <Link className={`${styles.btn} ${styles.btnLime}`} href="/contact">
                Talk to a Vision AI Expert
              </Link>
              <a className={`${styles.btn} ${styles.btnGhost}`} href="#success-stories">
                Explore Success Stories
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 1.5. HERO STATS BANNER */}
      <section className={styles.statsBanner}>
        <div className={styles.w}>
          <div className={styles.heroStats}>
            {heroStats.map((stat) => (
              <div key={stat.label} className={styles.heroStat}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. INTRO */}
      <section className={`${styles.sec} ${styles.wh} ${styles.intro}`}>
        <div className={styles.w}>
          <h2 className={styles.h2}>AI-Powered Visual Intelligence for Manufacturing</h2>
          <p className={styles.lede}>
            We don&apos;t just develop a vision model or install a camera. We engineer complete Vision AI inspection
            systems, combining advanced imaging, AI, precision measurement, custom fixtures, automation and
            production-line integration.
          </p>
          <p className={styles.lede}>
            From precision inspection and measurement to intelligent process control, we engineer solutions designed for
            real-world manufacturing environments. One discipline behind every one: get the physics right, run the AI
            at the edge, close the loop into the plant.
          </p>
          <p className={styles.introTag}>See better. Decide faster. Operate smarter.</p>
        </div>
      </section>

      {/* 3. COMPLETE INSPECTION CELL */}
      <section className={`${styles.sec} ${styles.dk}`}>
        <div className={`${styles.w} ${styles.split}`}>
          <div>
            <p className={styles.kick}>Production engineering</p>
            <h2 className={styles.h2}>
              We Engineer the Complete <span>Inspection Cell</span>
            </h2>
            <div className={styles.flow}>
              {cellFlow.map((node, idx) => (
                <React.Fragment key={node}>
                  <span>{node}</span>
                  {idx < cellFlow.length - 1 && <i>→</i>}
                </React.Fragment>
              ))}
            </div>
            <div className={styles.chips}>
              {equipmentTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <blockquote className={styles.quote}>
              &ldquo;The objective is not merely to achieve inspection accuracy. It is to achieve that accuracy reliably
              within the production line&apos;s required cycle time and throughput.&rdquo;
            </blockquote>
            <Link className={styles.inlineLink} href="/success-stories/machine-vision">
              Explore More → End to End Inspection Cell
            </Link>
          </div>
          <div className={styles.shot}>
            <img
              src="/images/end_to_end_inspection_cell.png"
              alt="Full inspection cell: part feeder, conveyor, fixture, vision system, robot arm, sorting bins"
              width={1024}
              height={1024}
            />
          </div>
        </div>
      </section>

      {/* 4. PRECISION + PERFORMANCE */}
      <section className={`${styles.sec} ${styles.wh}`}>
        <div className={`${styles.w} ${styles.split} ${styles.splitRev}`}>
          <div>
            <p className={styles.kick}>Precision + performance</p>
            <h2 className={styles.h2}>
              Precision Without Compromising <span>Production Speed</span>
            </h2>
            <p className={styles.lede}>
              Complex manufacturing applications often demand extremely tight tolerances. Our Vision AI systems are
              engineered around the required accuracy, resolution, repeatability and production cycle time, not simply
              around the choice of camera.
            </p>
            <div className={styles.metrics}>
              {precisionMetrics.map((m) => (
                <div key={m.label} className={`${styles.metric} ${m.highlight ? styles.metricNew : ''}`}>
                  <b>{m.value}</b>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
            <div className={styles.flow}>
              {precisionFlow.map((node, idx) => (
                <React.Fragment key={node}>
                  <span>{node}</span>
                  {idx < precisionFlow.length - 1 && <i>→</i>}
                </React.Fragment>
              ))}
            </div>
            <Link className={styles.inlineLink} href="/success-stories/vision-ai-complex-dimension">
              Explore Precision Vision AI Setup →
            </Link>
          </div>
          <div className={styles.shot}>
            <img
              src="/images/precision_mechanical_measurement.png"
              alt="Precision mechanical component with dimensional measurement overlays"
              width={1024}
              height={1024}
            />
          </div>
        </div>
      </section>

      {/* 5. VISION AI IN ACTION: FEATURED STORY */}
      <section className={`${styles.sec} ${styles.lightSec}`}>
        <div className={styles.w}>
          <p className={styles.kick}>Vision AI in action</p>
          <h2 className={styles.h2}>Featured Success Story</h2>
          <div className={styles.feat}>
            <div className={styles.featImg} role="img" aria-label="UV light-based inspection" />
            <div className={styles.featBody}>
              <p className={styles.kick}>Manufacturing · Quality inspection</p>
              <h3>UV Light-Based Inspection</h3>
              <p className={styles.featSubtitle}>
                Transforming Manufacturing Quality with Visual Intelligence, Powered by AI
              </p>
              <div className={styles.facts}>
                <div>
                  <b>Challenge:</b> Micro-crack &amp; surface defect detection at line speed
                </div>
                <div>
                  <b>Solution:</b> UV Camera + AI + Lighting + Fixture + Automation
                </div>
                <div>
                  <b>Outcome:</b> Verified real-time zero-defect inspection
                </div>
              </div>
              <p className={styles.featPara}>
                Specialized ultraviolet illumination coupled with high-resolution vision models for micro-crack
                detection and surface integrity inspection. Quality control moves from a reactive cost centre to a
                proactive capability that improves quality, reduces waste and strengthens process control.
              </p>
              <div className={styles.featChips}>
                <span>Inspection Accuracy</span>
                <span>Cycle Time</span>
                <span>Throughput</span>
                <span>Manual Inspection Reduction</span>
              </div>
              <Link className={styles.inlineLink} href="/success-stories/advanced-vision-inspection-surface">
                View Vision AI Success Story →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SUCCESS STORIES 2026 */}
      <section className={`${styles.sec} ${styles.dk} ${styles.dkDeep}`} id="success-stories">
        <div className={styles.w}>
          <div className={styles.storiesHead}>
            <div>
              <p className={styles.kick}>Success stories 2026</p>
              <h2 className={styles.h2}>
                Vision AI, engineered for the <span>Production Line.</span>
              </h2>
            </div>
            <p className={styles.lede}>
              Customer success stories across automotive, glass, assembly, metals, textiles and effluent treatment.
            </p>
          </div>
          <div className={styles.jump}>
            {jumpLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <div className={styles.stack}>
            {stackLayers.map((layer) => (
              <div key={layer.key} className={styles.stackItem}>
                <b>{layer.key}</b>
                <p>{layer.desc}</p>
              </div>
            ))}
          </div>

          <div className={styles.cases}>
            {brochureCases.map((item) => (
              <article key={item.id} className={styles.caseCard} id={item.id}>
                <div
                  className={`${styles.casePic} ${
                    item.picVariant === 'sketch'
                      ? styles.casePicSketch
                      : item.picVariant === 'cover'
                      ? styles.casePicCover
                      : ''
                  }`}
                >
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
                <p className={styles.caseCap}>{item.caption}</p>
                <div className={styles.caseBody}>
                  <p className={styles.caseInd}>{item.industry}</p>
                  <h3>{item.title}</h3>
                  <div className={styles.caseBig}>
                    <b>{item.metricValue}</b>
                    <span>{item.metricLabel}</span>
                  </div>
                  <ul className={styles.pts}>
                    {item.points.map((pt) => (
                      <li key={pt.lead}>
                        <strong>{pt.lead}</strong> {pt.text}
                      </li>
                    ))}
                  </ul>
                  {item.href && item.linkLabel && (
                    <div className={styles.caseLinkWrap}>
                      <Link className={styles.inlineLink} href={item.href}>
                        {item.linkLabel}
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MORE STORIES */}
      <section className={`${styles.sec} ${styles.lightSec}`} style={{ padding: '64px 0' }}>
        <div className={styles.w}>
          <p className={styles.kick}>More success stories</p>
          <div className={styles.moreGrid}>
            <Link className={styles.moreCard} href="/success-stories">
              <small>RENEWABLE ENERGY · PREDICTIVE AI</small>
              <h4>Transforming Wind Turbine Telemetry into Predictive AI Intelligence</h4>
              <p>
                Real-time predictive AI for failure prevention, gearbox health monitoring and energy yield optimisation.
              </p>
            </Link>
            <Link className={styles.moreCard} href="/success-stories">
              <small>ALL INDUSTRIES</small>
              <h4>Browse every IdentifYou success story →</h4>
              <p>
                Vision AI, industry automation, data engineering and intelligent business, across manufacturing, finance
                and healthcare.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. THE DIFFERENCE */}
      <section className={`${styles.sec} ${styles.dk} ${styles.dkAlt}`}>
        <div className={styles.w}>
          <p className={styles.kick}>The difference</p>
          <h2 className={styles.h2}>
            From Vision Inspection to <span>Production-Ready Automation</span>
          </h2>
          <p className={styles.lede}>
            Industrial inspection is not just about seeing a defect. It is about reliably inspecting the right feature,
            at the right accuracy, at production speed, and automatically acting on the result.
          </p>
          <div className={styles.flow}>
            {differenceFlow.map((node, idx) => (
              <React.Fragment key={node}>
                <span>{node}</span>
                {idx < differenceFlow.length - 1 && <i>→</i>}
              </React.Fragment>
            ))}
          </div>
          <div className={styles.steps5}>
            {differenceSteps.map((step) => (
              <div key={step.num} className={styles.stepCard}>
                <span className={styles.stepNum}>{step.num}</span>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.closing}>
            From a proof-of-concept on the lab bench to a production-ready inspection cell on the factory floor.
          </p>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className={styles.cta}>
        <div className={styles.w}>
          <h2>Ready to See What Your Inspection Process Is Missing?</h2>
          <p>
            Make your line your next intelligent success story. Higher yield, fewer false rejects, real-time quality
            decisions. Share your parts and defect samples; we&apos;ll show you what your line can see, measure and
            automate.
          </p>
          <div className={styles.ctaRow}>
            <Link className={`${styles.btn} ${styles.btnDark}`} href="/contact">
              Talk to a Vision AI Expert
            </Link>
          </div>
          <div className={styles.contact}>
            <a href="mailto:ai.support@identifyyou.in">ai.support@identifyyou.in</a>
            <a href="tel:+919597046682">+91 9597046682</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

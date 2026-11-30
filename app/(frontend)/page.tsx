import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: {
    absolute: 'IdentifYou — Vision AI & Deep Tech Built Around Business',
  },
  description:
    'IdentifYou engineers Vision AI for the production line: inspection, measurement and real-time quality decisions, alongside AI, automation and data engineering.',
  alternates: {
    canonical: '/',
  },
}

interface StatPair {
  value: string
  label: string
}

interface SupportingPillar {
  badge: string
  tag: string
  title: string
  desc: string
  href: string
  image: string
}

interface VisionStoryCard {
  href: string
  image: string
  alt: string
  category: string
  title: string
  num: string
  numDesc: string
  cover?: boolean
}

interface StoryOverlayCard {
  href: string
  image: string
  eyebrow: string
  title: string
  isVisionAI?: boolean
}

interface PartnerItem {
  name: string
  desc: string
  highlight?: boolean
}

interface TestimonialItem {
  quote: string
  company: string
  highlight?: boolean
}

const heroVisionStats: StatPair[] = [
  { value: '16 µm', label: 'Tolerance verified, every part' },
  { value: '98%', label: 'Fewer false positives' },
  { value: '<10 ms', label: 'Edge inference latency' },
  { value: '6 industries', label: 'Live Vision AI deployments' },
]

const visionUses: string[] = [
  '2D · 3D · UV · Thermal · X-ray',
  'Defect detection',
  'Measurement',
  'Traceability',
  'Edge AI',
]

const supportingPillars: SupportingPillar[] = [
  {
    badge: 'DECISION ENGINE',
    tag: 'AI That Thinks',
    title: 'AI & Intelligent Business',
    desc: 'Turn Business Decisions Into Intelligent Decisions.',
    href: '/deep-tech/ai-intelligent-business',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
  },
  {
    badge: 'NO-CODE PLATFORM',
    tag: 'AI That Acts',
    title: 'AI-Powered No-Code + Automation',
    desc: 'Build Intelligent Applications Without Traditional Code.',
    href: '/deep-tech/ai-no-code',
    image: '/images/deep-tech-chip.jpg',
  },
  {
    badge: 'ROBOTICS & PLCs',
    tag: 'AI That Acts',
    title: 'Industry Automation',
    desc: 'Connect. Automate. Optimize.',
    href: '/deep-tech/industry-automation',
    image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?q=80&w=800&auto=format&fit=crop',
  },
  {
    badge: 'DATA PIPELINES',
    tag: 'AI That Acts',
    title: 'Data Engineering',
    desc: 'Turn Data Into a Trusted Business Asset.',
    href: '/deep-tech/data-engineering',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop',
  },
  {
    badge: 'ENTERPRISE SaaS',
    tag: 'AI That Acts',
    title: 'Digital Engineering',
    desc: 'Engineer Digital Products That Solve Real Business Problems.',
    href: '/deep-tech/digital-engineering',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
  },
]

const visionProofStats: StatPair[] = [
  { value: '100%', label: 'zero-miss detection' },
  { value: '<10 ms', label: 'edge inference' },
  { value: '24/7', label: 'closed-loop diagnostics' },
]

const visionStoryCards: VisionStoryCard[] = [
  {
    href: '/deep-tech/vision-ai#automotive',
    image: '/images/vision-ai/case01-cell.jpg',
    alt: 'eMARK MICRONS inspection cell measuring a flanged hub',
    category: '01 · Automotive components',
    title: 'Dimensional inspection to micron tolerances',
    num: '16 µm',
    numDesc: 'tolerance on critical diameters, every part',
    cover: true,
  },
  {
    href: '/deep-tech/vision-ai#float-glass',
    image: '/images/vision-ai/case02-zebra.jpg',
    alt: 'Zebra-board distortion signatures in float glass',
    category: '02 · Float glass',
    title: 'Rule-based to AI, safely',
    num: '98%',
    numDesc: 'fewer false positives from dust, water spots and flicker',
  },
  {
    href: '/deep-tech/vision-ai#assembly',
    image: '/images/vision-ai/case03-tray.jpg',
    alt: 'Tray schematic with a missing part and mixed model flagged',
    category: '03 · Assembly & traceability',
    title: 'Every tray, verified',
    num: '11',
    numDesc: 'automated checks per tray, missing part to mixed model',
  },
  {
    href: '/deep-tech/vision-ai#metals',
    image: '/images/vision-ai/case04-thermal.jpg',
    alt: 'Thermal sensor streaming to an edge device that sends a WhatsApp alert',
    category: '04 · Metals & process',
    title: 'Thermal watch, no PC',
    num: '1–32',
    numDesc: 'thermal sensors per edge gateway, monitored 24/7',
  },
  {
    href: '/deep-tech/vision-ai#textiles',
    image: '/images/vision-ai/case05-pattscan.jpg',
    alt: 'pattSCAN yarn shade inspection machine',
    category: '05 · Textiles · pattSCAN',
    title: 'Yarn shade, caught early',
    num: '2',
    numDesc: 'views per package: UV pattern scan and HR area scan',
  },
  {
    href: '/deep-tech/vision-ai#industrial-iot',
    image: '/images/vision-ai/case06-effluent.jpg',
    alt: 'Effluent treatment plant',
    category: '06 · Industrial IoT · mBASE',
    title: 'Effluent flow, visible from anywhere',
    num: '2',
    numDesc: 'flow sensors per device, reported to the cloud',
    cover: true,
  },
]

const visionStack: { key: string; desc: string }[] = [
  { key: 'SENSE', desc: 'UV, laser, 3D, X-ray and thermal optics' },
  { key: 'DECIDE', desc: 'CNNs, segmentation, GANs, 3D metrology' },
  { key: 'RUN', desc: 'TensorRT / ONNX at the edge, MISRA-C core' },
  { key: 'ACT', desc: 'Relays, sorting, OPC UA, MES, alerts' },
]

const commandCenterChips: { title: string; desc: string; earlyAccess?: boolean; href: string }[] = [
  {
    title: 'Production',
    desc: 'Plan, output, risk',
    href: 'https://deiaaix.ai/production-command-center.html?utm_source=identifyyou.ai&utm_medium=referral&utm_campaign=home_section',
  },
  {
    title: 'Procurement',
    desc: 'Supply risk, suppliers',
    href: 'https://deiaaix.ai/procurement-command-center.html?utm_source=identifyyou.ai&utm_medium=referral&utm_campaign=home_section',
  },
  {
    title: 'Service',
    desc: 'Assets in the field',
    earlyAccess: true,
    href: 'https://deiaaix.ai/service-command-center.html?utm_source=identifyyou.ai&utm_medium=referral&utm_campaign=home_section',
  },
]

const aixPlatformChips: { title: string; desc: string; href: string }[] = [
  {
    title: 'Plant AIX',
    desc: 'Plant-floor execution',
    href: 'https://deiaaix.ai/plant-aix.html?utm_source=identifyyou.ai&utm_medium=referral&utm_campaign=home_section',
  },
  {
    title: 'Machine AIX',
    desc: 'Machine intelligence',
    href: 'https://deiaaix.ai/machine-aix.html?utm_source=identifyyou.ai&utm_medium=referral&utm_campaign=home_section',
  },
  {
    title: 'Viz AIX',
    desc: 'AI visualisation',
    href: 'https://deiaaix.ai/viz-aix.html?utm_source=identifyyou.ai&utm_medium=referral&utm_campaign=home_section',
  },
]

const storyOverlayCards: StoryOverlayCard[] = [
  {
    href: '/success-stories/connected-intelligent-plant',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop',
    eyebrow: 'MANUFACTURING · MES & DIGITAL SHOP FLOOR',
    title: 'Smart Factory',
  },
  {
    href: '/success-stories/risk-insights-finance',
    image: '/images/case-studies/risk-insights-finance.png',
    eyebrow: 'FINANCIAL SERVICES · RISK INTELLIGENCE',
    title: 'Risk Insights Finance',
  },
  {
    href: '/success-stories/zebra-line-inspection',
    image: '/images/case-studies/advanced-vision-inspection-surface.svg',
    eyebrow: 'MANUFACTURING · VISION AI',
    title: 'Zebra Line Inspection',
    isVisionAI: true,
  },
  {
    href: '/success-stories/machine-vision',
    image: '/images/case-studies/vision-ai-bore-measurement.svg',
    eyebrow: 'MANUFACTURING · PRECISION METROLOGY',
    title: 'Machine Vision',
    isVisionAI: true,
  },
  {
    href: '/thinking-factory',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop',
    eyebrow: 'AI & AUTONOMOUS DECISIONS',
    title: 'Thinking Factory',
  },
  {
    href: '/success-stories/advanced-vision-inspection-surface',
    image: '/images/uv_light_defect_detection.png',
    eyebrow: 'MANUFACTURING · VISION AI',
    title: 'UV Light based Defect Detection',
    isVisionAI: true,
  },
]

const mfgIndustries: string[] = [
  'Automotive & Auto Components',
  'Engineering & Industrial',
  'Metal Forming / Forging',
  'Discrete Manufacturing',
  'Process Manufacturing',
  'Quality & Inspection',
]

const noCodeFeatures: string[] = [
  'Visual Drag & Drop Workflows',
  'Native AI Agent Integrations',
  'Enterprise ERP & MES Connectors',
  'Vision AI pipeline blocks',
]

const homeMetrics: StatPair[] = [
  { value: '6+', label: 'YEARS IN BUSINESS' },
  { value: '150+', label: 'CUSTOMERS' },
  { value: '20+', label: 'PLUGINS' },
  { value: '1M+', label: 'CUSTOMER REQUESTS' },
  { value: '6', label: 'VISION AI INDUSTRIES' },
]

const partnerships: PartnerItem[] = [
  {
    name: 'Basler',
    desc: 'Industrial cameras, 2D/3D vision hardware and sensor integration.',
    highlight: true,
  },
  {
    name: 'Vision hardware & software vendors',
    desc: '2D camera, 3D profiler, Vision AI software.',
    highlight: true,
  },
  {
    name: 'Snowflake',
    desc: 'Partner practice. Certified professionals, Cortex AI, Native Apps.',
  },
  {
    name: 'Microsoft',
    desc: 'Power BI, Azure and D365 Business Central.',
  },
  {
    name: 'Freshworks',
    desc: 'Marketplace plugins and integration platforms.',
  },
  {
    name: 'monday.com',
    desc: 'Work management integrations, including Azure DevOps.',
  },
  {
    name: 'Zendesk',
    desc: 'Service platform integrations and apps.',
  },
]

const testimonials: TestimonialItem[] = [
  {
    quote:
      'They understand manufacturing & technology equally well, which makes a big difference when building floor-to-cloud applications.',
    company: 'Leading Auto OEM Supplier',
    highlight: true,
  },
  {
    quote:
      'We recently had the pleasure of working with IdentifYou on an integration project, and the team met all our expectations, from initial consultation to final delivery, with a high level of expertise and dedication.',
    company: 'BW Group',
  },
  {
    quote:
      'Great job done. I was impressed by the way your team got the entire portal done. Sure, will reach out to you in the near future.',
    company: 'Disprz',
  },
  {
    quote: "The app is working as expected. Appreciate you and your team's support on this.",
    company: 'BATA',
  },
]

export default function HomePage() {
  return (
    <div className={styles.page}>
      <Header />

      {/* 1. HERO: VISION AI LEADS */}
      <section className={styles.hero}>
        <img
          src="/images/vision_ai_hero_production_line.png"
          alt=""
          width={1920}
          height={1080}
          className={styles.heroBg}
        />
        <div className={styles.heroOverlay} />
        <div className={`${styles.w} ${styles.heroInner}`}>
          <h1 className={styles.heroTitle}>
            Deep Tech.<span>Built Around Business.</span>
          </h1>
          <p className={styles.heroLead}>
            AI-powered solutions for intelligent manufacturing, connected industries and smarter businesses.
          </p>
          <p className={styles.heroSub}>
            IdentifYou engineers AI-powered, connected and intelligent solutions using Vision AI, Industry Automation,
            AI-Powered No-Code, Data Engineering and Digital Engineering.
          </p>

          <div className={styles.heroVision}>
            <p className={styles.hvLabel}>
              <span className={styles.pill}>VISION AI</span> Engineered for the production line
            </p>
            <div className={styles.heroStats}>
              {heroVisionStats.map((stat) => (
                <div key={stat.label} className={styles.heroStat}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            <div className={styles.ctas}>
              <a className={`${styles.btn} ${styles.btnLime}`} href="#vision-stories">
                Vision AI Success Stories
              </a>
              <Link className={`${styles.btn} ${styles.btnGhost}`} href="/deep-tech/vision-ai">
                Explore Vision AI
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRO */}
      <section className={`${styles.sec} ${styles.wh} ${styles.center}`}>
        <div className={styles.w}>
          <h2 className={styles.h2}>
            Deep Tech That Solves <span>Real Business Problems</span>
          </h2>
          <p className={styles.lede}>
            We don&apos;t start with technology. We start with the business problem, operational challenge or growth
            opportunity, with deep expertise in Manufacturing and Integrated Supply Chain, and extensive experience
            across Financial Services, Investment, FinTech and Healthcare, and engineer the right AI-powered solution
            around it.
          </p>
          <p className={`${styles.lede} ${styles.introHighlight}`}>
            In manufacturing, that starts with{' '}
            <Link href="/deep-tech/vision-ai" className={styles.introInlineLink}>
              Vision AI
            </Link>
            : inspection systems that see, measure and decide on the line, in real time.
          </p>
        </div>
      </section>

      {/* 3. AI THAT SEES, THINKS, AND ACTS */}
      <section className={`${styles.sec} ${styles.dk}`} id="offerings">
        <div className={styles.w}>
          <h2 className={styles.h2}>
            AI that <span>SEES</span>, AI that THINKS and AI that ACTS
          </h2>
          <div className={styles.pillars}>
            <Link className={`${styles.pcard} ${styles.pcardPrimary}`} href="/deep-tech/vision-ai">
              <div
                className={styles.pcardPh}
                style={{ backgroundImage: "url('/images/vision_ai_hero_production_line.png')" }}
              />
              <div className={styles.pcardPb}>
                <small className={styles.pcardSmall}>COMPUTER VISION · OUR PRIMARY FOCUS</small>
                <p className={styles.pcardTag}>AI That Sees</p>
                <h3>Vision AI</h3>
                <p>
                  See. Inspect. Measure. Decide. Complete inspection cells that combine advanced imaging, AI, precision
                  measurement, custom fixtures and production-line automation.
                </p>
                <div className={styles.pstats}>
                  <div>
                    <b>16 µm</b>
                    <span>dimensional tolerance</span>
                  </div>
                  <div>
                    <b>98%</b>
                    <span>fewer false positives</span>
                  </div>
                  <div>
                    <b>11</b>
                    <span>checks per assembly tray</span>
                  </div>
                </div>
                <div className={styles.uses}>
                  {visionUses.map((u) => (
                    <span key={u}>{u}</span>
                  ))}
                </div>
                <span className={styles.pcardPrimaryLink}>Explore Vision AI →</span>
              </div>
            </Link>

            {supportingPillars.map((item) => (
              <Link key={item.title} className={styles.pcard} href={item.href}>
                <div className={styles.pcardPh} style={{ backgroundImage: `url('${item.image}')` }} />
                <div className={styles.pcardPb}>
                  <small className={styles.pcardSmall}>{item.badge}</small>
                  <p className={styles.pcardTag}>{item.tag}</p>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VISION AI BANNER */}
      <section className={`${styles.sec} ${styles.bk}`}>
        <div className={`${styles.w} ${styles.banner}`}>
          <div>
            <p className={styles.kick}>Vision AI</p>
            <h2>Transforming Manufacturing Quality with Visual AI</h2>
            <p className={styles.bannerText}>
              Manufacturing quality is not just about seeing defects. It is about making the right quality decision, at
              the right time, on the production line.
            </p>
            <p className={styles.bannerText}>
              IdentifYou uses Visual Intelligence and AI to help manufacturers continuously understand what is happening
              on the production line, identify quality risks and turn visual information into real-time operational
              decisions: detecting defects, verifying processes, identifying deviations and enabling automated decisions
              in real time.
            </p>
            <div className={styles.proof}>
              {visionProofStats.map((p) => (
                <div key={p.label}>
                  <b>{p.value}</b>
                  <span>{p.label}</span>
                </div>
              ))}
            </div>
            <div className={styles.bannerLinks}>
              <Link className={styles.link} href="/success-stories/advanced-vision-inspection-surface">
                Explore Vision AI Success Story →
              </Link>
              {/* <Link className={styles.link} href="/deep-tech/vision-ai">
                How we engineer the inspection cell →
              </Link> */}
            </div>
          </div>
          <div className={styles.shot}>
            <img
              src="/images/vision_ai_hero_production_line.png"
              alt="Vision AI automated inspection on a production line"
              width={600}
              height={400}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 5. VISION AI SUCCESS STORIES */}
      <section className={`${styles.sec} ${styles.lightSec}`} id="vision-stories">
        <div className={styles.w}>
          <div className={styles.secHead}>
            <div>
              <p className={styles.kick}>Vision AI success stories · 2026</p>
              <h2 className={styles.h2}>
                Vision AI, engineered for the <span>Production Line.</span>
              </h2>
            </div>
            <p className={styles.lede}>
              Get the physics right, run the AI at the edge, close the loop into the plant. Across automotive, glass,
              assembly, metals, textiles and effluent treatment.
            </p>
          </div>
          <div className={styles.vgrid}>
            {visionStoryCards.map((card) => (
              <Link key={card.category} className={styles.vcard} href={card.href}>
                <div className={`${styles.vcardPic} ${card.cover ? styles.vcardPicCover : ''}`}>
                  <img src={card.image} alt={card.alt} loading="lazy" />
                </div>
                <div className={styles.vcardBody}>
                  <small>{card.category}</small>
                  <h3>{card.title}</h3>
                  <div className={styles.vcardNum}>
                    <b>{card.num}</b>
                    <span>{card.numDesc}</span>
                  </div>
                  <span className={styles.vcardMore}>Read the story →</span>
                </div>
              </Link>
            ))}
          </div>
          <div className={styles.stack}>
            {visionStack.map((layer) => (
              <div key={layer.key} className={styles.stackItem}>
                <b>{layer.key}</b>
                <p>{layer.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DATA ENGINEERING BANNER */}
      <section className={`${styles.sec} ${styles.wh}`}>
        <div className={`${styles.w} ${styles.banner} ${styles.bannerRev}`}>
          <div>
            <p className={styles.kick}>Data engineering</p>
            <h2>Precision ABM &amp; Demand Intelligence with Snowflake Cortex AI</h2>
            <p className={styles.bannerText}>
              Enterprise B2B marketing and sales teams often struggle with fragmented intent signals scattered across
              CRM, marketing automation, web telemetry, and ERP data stores.
            </p>
            <p className={styles.bannerText}>
              IdentifYou unified multi-source enterprise data into Snowflake AI Data Cloud, deploying dbt data pipeline
              modeling and Snowflake Cortex AI natural language intelligence for real-time B2B account scoring.
              Delivering a 3.5x boost in high-intent account engagement and unified automated data pipelines.
            </p>
            <div className={styles.bannerLinks}>
              <Link className={styles.link} href="/success-stories/precision-abm-snowflake-cortex">
                Explore ABM Snowflake Cortex Success Story →
              </Link>
            </div>
          </div>
          <div className={styles.shot}>
            <img
              src="/images/case-studies/precision-abm-snowflake-cortex.png"
              alt="Precision ABM Snowflake Cortex AI"
              width={600}
              height={400}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 7. DEIA AIX SECTION */}
      <section className={`${styles.sec} ${styles.aix}`} id="deia-aix">
        <div className={`${styles.w} ${styles.aixGrid}`}>
          <div>
            <p className={styles.kick}>Our product family · DEIA AIX</p>
            <h2 className={styles.h2}>
              Data to Knowledge to <span>Intelligence.</span>
            </h2>
            <p className={styles.lede}>
              DEIA AIX is IdentifYou’s AI-native product family for manufacturing. It turns the data already in your ERP,
              MES and IIoT into knowledge every team shares, and that knowledge into intelligence that acts, with people
              in control.
            </p>
            <div className={styles.flow}>
              <span>Sense</span>
              <span>Predict</span>
              <span>Recommend</span>
              <span>Automate</span>
              <span>Monitor</span>
            </div>
            <div className={styles.aixCtas}>
              <Link className={`${styles.btn} ${styles.btnLime}`} href="/deep-tech/deia-aix">
                Explore DEIA AIX →
              </Link>
              <a
                className={`${styles.btn} ${styles.btnGhost}`}
                href="https://deiaaix.ai/?utm_source=identifyyou.ai&utm_medium=referral&utm_campaign=home_section"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit deiaaix.ai ↗
              </a>
            </div>
            <p className={styles.note}>
              Vision AI inspection results feed DEIA AIX: quality signals from the line flow into Plant AIX and the
              Production Command Center.{' '}
              <a
                className={styles.noteLink}
                href="https://deiaaix.ai/vision-ai.html?utm_source=identifyyou.ai&utm_medium=referral&utm_campaign=home_section"
                target="_blank"
                rel="noopener noreferrer"
              >
                Vision AI on deiaaix.ai ↗
              </a>
            </p>
            <p className={styles.note}>
              Private AI inside your environment · Works on top of SAP, Dynamics 365, MES and IIoT · No
              rip-and-replace
            </p>
          </div>
          <div>
            <div className={styles.layer}>
              <div className={styles.layerHead}>
                <h3>Command Centers</h3>
                <small>DECISION LAYER</small>
              </div>
              <div className={styles.chips3}>
                {commandCenterChips.map((chip) => (
                  <a
                    key={chip.title}
                    className={styles.chip}
                    href={chip.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <b>{chip.title}</b>
                    <span>{chip.desc}</span>
                    {chip.earlyAccess && <span className={styles.chipEa}>EARLY ACCESS</span>}
                  </a>
                ))}
              </div>
            </div>
            <div className={styles.layer}>
              <div className={styles.layerHead}>
                <h3>AIX Platforms</h3>
                <small>INTELLIGENCE LAYER</small>
              </div>
              <div className={styles.chips3}>
                {aixPlatformChips.map((chip) => (
                  <a
                    key={chip.title}
                    className={styles.chip}
                    href={chip.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <b>{chip.title}</b>
                    <span>{chip.desc}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INDUSTRY AUTOMATION BANNER */}
      <section className={`${styles.sec} ${styles.wh}`}>
        <div className={`${styles.w} ${styles.banner}`}>
          <div>
            <p className={styles.kick}>Industry automation · Vision AI &amp; thermal sensing</p>
            <h2>Industrial Edge Gateway for Fluke Thermalert® T40 Pyrometer</h2>
            <p className={styles.bannerText}>
              Undetected thermal spikes in extreme manufacturing processes can cause sudden catastrophic machinery
              failures and expensive unpredicted downtime.
            </p>
            <p className={styles.bannerText}>
              We engineered an IP65 industrial edge gateway running Raspberry Pi 4 ARM hardware with RS485 pyrometer
              polling, local sub-second anomaly detection, and automated rich WhatsApp alerts. Achieving 99.4% equipment
              uptime, continuous 24/7 thermal assurance, and zero unpredicted critical failures.
            </p>
            <div className={styles.bannerLinks}>
              <Link className={styles.link} href="/success-stories/fluke-t40">
                Explore Fluke T40 Success Story →
              </Link>
            </div>
          </div>
          <div className={styles.shot}>
            <img
              src="/images/case-studies/fluke-t40.png"
              alt="Fluke Thermalert T40 Edge Gateway"
              width={600}
              height={400}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 9. SUCCESS STORIES IN INTELLIGENT BUSINESS */}
      <section className={`${styles.sec} ${styles.wh}`} id="case-studies" style={{ paddingTop: '24px' }}>
        <div className={styles.w}>
          <p className={styles.kick}>AI &amp; intelligent business</p>
          <h2 className={styles.h2}>Success Stories in Intelligent Business</h2>
          <div className={styles.scards}>
            {storyOverlayCards.map((card) => (
              <Link
                key={card.title}
                className={`${styles.scard} ${card.isVisionAI ? styles.scardVision : ''}`}
                href={card.href}
                style={{ backgroundImage: `url('${card.image}')` }}
              >
                {card.isVisionAI && <span className={`${styles.pill} ${styles.scardVtag}`}>VISION AI</span>}
                <div className={styles.scardIn}>
                  <small>{card.eyebrow}</small>
                  <h3>{card.title}</h3>
                  <span>Read Success Story →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INDUSTRIES */}
      <section className={`${styles.sec} ${styles.ind}`}>
        <div className={styles.w}>
          <h2 className={styles.h2}>
            Deep Tech Across <span>Industries</span>
          </h2>
          <div className={styles.indGrid}>
            <div className={styles.icard}>
              <h3>Manufacturing</h3>
              <ul>
                {mfgIndustries.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className={styles.icardVbox}>
                <b>Led by Vision AI:</b> dimensional inspection, surface and UV defect detection, assembly verification
                and thermal monitoring. <Link href="/deep-tech/vision-ai">Explore →</Link>
              </div>
            </div>
            <div className={styles.icard}>
              <h3>Healthcare</h3>
              <p>Digital workflows, data engineering, AI, automation, enterprise applications and analytics.</p>
            </div>
            <div className={styles.icard}>
              <h3>Financial Services &amp; FinTech</h3>
              <p>
                Data platforms, AI, analytics, intelligent decision support, digital engineering and enterprise
                integration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. NO-CODE PLATFORM */}
      <section className={`${styles.sec} ${styles.dk}`}>
        <div className={styles.w}>
          <p className={styles.kick}>AI-powered no-code platform</p>
          <h2 className={styles.h2}>
            Build &amp; Run with <span>No-Code Enterprise AI</span>
          </h2>
          <p className={styles.lede}>
            Build automated workflows, <b style={{ color: '#ffffff' }}>Vision AI pipelines</b> and intelligent
            operational tools 10x faster, with zero traditional coding overhead.
          </p>
          <div className={styles.feats}>
            {noCodeFeatures.map((feat) => (
              <span key={feat}>{feat}</span>
            ))}
          </div>
          <Link className={styles.link} href="/deep-tech/ai-no-code">
            Explore No-Code Platform →
          </Link>
        </div>
      </section>

      {/* 12. BUSINESS CTA */}
      <section className={`${styles.sec} ${styles.bcta} ${styles.center}`}>
        <div className={styles.w}>
          <h2 className={styles.h2}>
            Let&apos;s Solve a <span>Business Problem</span>
          </h2>
          <p className={styles.lede}>
            Tell us what you&apos;re trying to improve. We&apos;ll help identify where Deep Tech can create measurable
            business value. On the production line? Share your parts and defect samples; we&apos;ll show you what your
            line can see, measure and automate.
          </p>
          <div className={styles.bctaRow}>
            <Link className={`${styles.btn} ${styles.btnDark}`} href="/contact">
              Talk to a Vision AI Expert
            </Link>
            <Link className={`${styles.btn} ${styles.btnLine}`} href="/contact">
              Talk to a Deep Tech Expert
            </Link>
          </div>
        </div>
      </section>

      {/* 13. METRICS */}
      <section className={styles.metrics}>
        <div className={`${styles.w} ${styles.mgrid}`}>
          {homeMetrics.map((m) => (
            <div key={m.label}>
              <b>{m.value}</b>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 14. PARTNERSHIPS */}
      <section className={`${styles.sec} ${styles.partners}`}>
        <div className={styles.w}>
          <p className={styles.kick}>Partnerships</p>
          <h2 className={styles.h2}>Partnership summary</h2>
          <div className={styles.pgrid}>
            {partnerships.map((p) => (
              <div key={p.name} className={`${styles.pt} ${p.highlight ? styles.ptV : ''}`}>
                <b>{p.name}</b>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15. TESTIMONIALS */}
      <section className={`${styles.sec} ${styles.dk}`}>
        <div className={styles.w}>
          <p className={styles.kick}>Why people work with us</p>
          <h2 className={styles.h2}>Testimonials</h2>
          <div className={styles.tgrid}>
            {testimonials.map((t) => (
              <div key={t.company} className={`${styles.tq} ${t.highlight ? styles.tqV : ''}`}>
                <p>&ldquo;{t.quote}&rdquo;</p>
                <b>{t.company}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

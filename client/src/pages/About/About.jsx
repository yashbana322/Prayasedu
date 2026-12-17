import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Lottie from 'lottie-react'
import gsap from 'gsap'
import { motion, useScroll, useTransform, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { useLenisInstance } from '../../components/SmoothScroll/SmoothScroll'
import LazyFloatPool from '../../components/ui/lazy-float-pool'
import introAnimation from '../../assets/about-intro.json'
import './About.css'

const LottiePlayer = Lottie?.default || Lottie
const EASE = [0.22, 1, 0.36, 1]
const LOTTIE_LAST_FRAME = 639

const HIGHLIGHTS = [
  { num: '2017', label: 'Established in Chimbli', tone: 'lavender' },
  { num: 'English', label: 'Medium of instruction', tone: 'aqua' },
  { num: 'Co-ed', label: 'Day school format', tone: 'butter' },
  { num: 'Nursery–5+', label: 'Pre-school & primary', tone: 'lavender-soft' },
]

const TIMELINE = [
  {
    year: '2017',
    chapter: 'Chapter 01',
    tone: 'lavender',
    title: 'Founded in Chimbli, Pune',
    desc: 'Prayas Public School was established around 2017 as an English-medium, co-educational day school in Medankarwadi, Chimbli.',
    detail: 'Located at Gat No 393, Barge Vasti Road, serving families across Chimbli and Medankarwadi with accessible schooling.',
  },
  {
    year: 'Pre-school',
    chapter: 'Chapter 02',
    tone: 'aqua',
    title: 'Chimbli Preschool & Nursery',
    desc: 'Welcomed young learners into our pre-school and Nursery wing with an emphasis on joyful early-years discovery.',
    detail: 'Focused on spoken English comfort, hands-on play, storytelling, and gentle social confidence.',
  },
  {
    year: 'Primary',
    chapter: 'Chapter 03',
    tone: 'butter',
    title: 'Growing from Nursery to Class 5+',
    desc: 'Built a structured primary program from pre-school and Nursery through Class 5 and higher primary classes.',
    detail: 'Blends everyday academics with experiential learning so students understand concepts by doing.',
  },
  {
    year: 'Community',
    chapter: 'Chapter 04',
    tone: 'lavender',
    title: 'Prayas Educational Foundation',
    desc: 'Guided by Prayas Educational Foundation with a focus on accessible education and community support.',
    detail: 'Includes pre-school access and dedicated support initiatives for local and underprivileged children.',
  },
]

const VALUES = [
  {
    num: '01',
    title: 'Wonder',
    tag: 'Ask & explore',
    tone: 'butter',
    hook: 'Every lesson leaves room for questions and discovery.',
    practice: 'Morning question boards, hands-on science tables, and outdoor nature walks where no question is too small.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
    art: (
      <svg className="about-deck__art" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="76" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="100" cy="100" r="48" stroke="currentColor" strokeWidth="1.5" />
        <path d="M100 16v24M100 160v24M16 100h24M160 100h24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M100 66l9 25 25 9-25 9-9 25-9-25-25-9 25-9 9-25z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Kindness',
    tag: 'Care & listen',
    tone: 'coral',
    hook: 'Children learn best when they feel safe and heard.',
    practice: 'Daily morning check-in circles, buddy reading pairs across grades, and calm conflict resolution.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
    art: (
      <svg className="about-deck__art" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <circle cx="82" cy="96" r="46" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="118" cy="96" r="46" stroke="currentColor" strokeWidth="1.5" />
        <path d="M100 148c28-20 52-42 52-68a28 28 0 0 0-52-14 28 28 0 0 0-52 14c0 26 24 48 52 68z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Honesty',
    tag: 'Fair & steady',
    tone: 'sky',
    hook: 'We take pride in fairness and steady effort.',
    practice: 'Self-paced reflection journals, fair-play sports afternoons, and celebrating effort over quick shortcuts.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      </svg>
    ),
    art: (
      <svg className="about-deck__art" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <path d="M100 24l56 22v46c0 42-24 68-56 84-32-16-56-42-56-84V46l56-22z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M100 46l38 15v31c0 30-16 49-38 61-22-12-38-31-38-61V61l38-15z" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
        <path d="M84 98l12 12 24-26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Making',
    tag: 'Build & grow',
    tone: 'sage',
    hook: 'Students learn by building, planting, and trying.',
    practice: 'Clay modelling, school vegetable patches, cardboard engineering, and simple circuit workshops.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 20h10" />
        <path d="M10 20c5.5-2.5.8-6.4 3-10" />
        <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8Z" />
        <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2Z" />
      </svg>
    ),
    art: (
      <svg className="about-deck__art" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <path d="M56 156h88" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M100 156V84" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M100 116c-28 0-46-18-46-46 28 0 46 18 46 46z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M100 94c28 0 46-18 46-46-28 0-46 18-46 46z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="100" cy="48" r="14" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
    ),
  },
  {
    num: '05',
    title: 'Belonging',
    tag: 'Together always',
    tone: 'lilac',
    hook: 'Every pace and talent is welcomed in class.',
    practice: 'Small-group learning stations, open-stage assemblies, and mixed-ability group projects.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    art: (
      <svg className="about-deck__art" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <circle cx="100" cy="72" r="36" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="72" cy="118" r="36" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="128" cy="118" r="36" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="68" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
      </svg>
    ),
  },
  {
    num: '06',
    title: 'Reading',
    tag: 'Stories & books',
    tone: 'mint',
    hook: 'Storytime and quiet books grow big imaginations.',
    practice: 'Daily 20-minute reading verandas, student book swaps, and afternoon storytelling corners.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    art: (
      <svg className="about-deck__art" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <path d="M36 52h46a18 18 0 0 1 18 18v84a14 14 0 0 0-14-14H36V52z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M164 52h-46a18 18 0 0 0-18 18v84a14 14 0 0 1 14-14h50V52z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M52 78h28M52 96h28M52 114h20M120 78h28M120 96h28M128 114h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
]

const SCHOOL_INFO = [
  {
    label: 'Address',
    title: 'Gat No 393, Barge Vasti Road, Gaon, Medankarwadi, Chimbli',
    detail: 'Pune, Maharashtra 410505',
  },
  {
    label: 'Run by',
    title: 'Prayas Educational Foundation',
    detail: 'English-medium, co-educational day school (est. 2017)',
  },
  {
    label: 'Email',
    title: 'info@prayasedu.org',
    href: 'mailto:info@prayasedu.org',
    detail: 'Official school & preschool inquiries',
  },
  {
    label: 'Phone',
    title: '+91 84129 73733 · 096578 16657',
    detail: 'Chimbli Preschool / Institute & Prayas Educational Foundation',
  },
  {
    label: 'Preschool',
    title: 'Chimbli Preschool Portal',
    href: 'https://prayasedu.org/chimbli-preschool/',
    detail: 'prayasedu.org/chimbli-preschool',
  },
]

export default function About() {
  const prefersReducedMotion = useReducedMotion()
  const [introDone, setIntroDone] = useState(() => !!prefersReducedMotion)
  const [showCaption, setShowCaption] = useState(false)
  const [activeYear, setActiveYear] = useState(0)
  const [activeValue, setActiveValue] = useState(0)

  const lottieRef = useRef(null)
  const skyOverlayRef = useRef(null)
  const poolTrackRef = useRef(null)
  const valuesTrackRef = useRef(null)
  const userInteractedRef = useRef(false)
  const lenis = useLenisInstance()

  const { scrollYProgress } = useScroll({
    target: poolTrackRef,
    offset: ['start 90px', 'end end'],
  })

  const { scrollYProgress: valuesProgress } = useScroll({
    target: valuesTrackRef,
    offset: ['start 90px', 'end end'],
  })

  useMotionValueEvent(valuesProgress, 'change', (latest) => {
    const idx = Math.min(VALUES.length - 1, Math.max(0, Math.floor(latest * VALUES.length)))
    setActiveValue(idx)
  })

  // GPU-only transforms (no border-radius animation on live WebGL canvas)
  const poolScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.68])
  const poolY = useTransform(scrollYProgress, [0, 0.7], [0, -76])
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setShowCaption(latest >= 0.48)
  })

  // Track if user manually scrolls so auto-scroll never fights them
  useEffect(() => {
    const markInteracted = () => {
      userInteractedRef.current = true
    }
    window.addEventListener('wheel', markInteracted, { passive: true, once: true })
    window.addEventListener('touchstart', markInteracted, { passive: true, once: true })
    return () => {
      window.removeEventListener('wheel', markInteracted)
      window.removeEventListener('touchstart', markInteracted)
    }
  }, [])

  // Start right where the artwork enters (skip ~1.5s lead-in frames) or freeze on last frame for reduced motion
  useEffect(() => {
    if (!lottieRef.current) return
    if (prefersReducedMotion) {
      lottieRef.current.goToAndStop(LOTTIE_LAST_FRAME, true)
    } else {
      lottieRef.current.goToAndPlay(90, true)
    }
  }, [prefersReducedMotion])

  // GSAP word-by-word + character-masked choreography for "About Us"
  useEffect(() => {
    if (!introDone || prefersReducedMotion || !skyOverlayRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      const underline = skyOverlayRef.current.querySelector('.about-sky-underline-path')
      const len = underline ? underline.getTotalLength() : 260

      if (underline) {
        gsap.set(underline, { strokeDasharray: len, strokeDashoffset: len })
      }

      tl.from('.about-sky-kicker', {
        y: 18,
        opacity: 0,
        scale: 0.94,
        duration: 0.45,
      })
        .from(
          '.about-sky-word--1 .about-sky-char',
          {
            yPercent: 120,
            rotateX: -40,
            opacity: 0,
            duration: 0.65,
            stagger: 0.045,
          },
          '-=0.2'
        )
        .from(
          '.about-sky-word--2 .about-sky-char',
          {
            yPercent: 120,
            rotateX: -40,
            opacity: 0,
            duration: 0.65,
            stagger: 0.055,
          },
          '-=0.32'
        )

      if (underline) {
        tl.to(
          underline,
          {
            strokeDashoffset: 0,
            duration: 0.6,
            ease: 'power3.out',
          },
          '-=0.25'
        )
      }

      tl.from(
        '.about-sky-scroll',
        {
          y: 12,
          opacity: 0,
          duration: 0.45,
        },
        '-=0.25'
      )
    }, skyOverlayRef)

    return () => ctx.revert()
  }, [introDone, prefersReducedMotion])

  // After "About Us" finishes writing word-by-word, smoothly scroll to the pool via Lenis
  useEffect(() => {
    if (!introDone || prefersReducedMotion) return
    const timer = window.setTimeout(() => {
      if (!userInteractedRef.current && window.scrollY < 20 && poolTrackRef.current) {
        const targetTop = Math.max(
          0,
          poolTrackRef.current.getBoundingClientRect().top + window.scrollY - 90
        )
        if (lenis) {
          lenis.scrollTo(targetTop, { duration: 1.25 })
        } else {
          window.scrollTo({ top: targetTop, behavior: 'smooth' })
        }
      }
    }, 2200)
    return () => window.clearTimeout(timer)
  }, [introDone, prefersReducedMotion, lenis])

  const handleLottieDomLoaded = () => {
    if (!lottieRef.current) return
    if (prefersReducedMotion) {
      lottieRef.current.goToAndStop(LOTTIE_LAST_FRAME, true)
    } else {
      lottieRef.current.goToAndPlay(150, true)
    }
  }

  const finishIntro = () => {
    if (introDone) return
    if (lottieRef.current) {
      lottieRef.current.goToAndStop(LOTTIE_LAST_FRAME, true)
    }
    setIntroDone(true)
  }

  const activeMilestone = TIMELINE[activeYear]

  const revealUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-48px' },
          transition: { duration: 0.4, delay, ease: EASE },
        }

  return (
    <main className="about-page">
      {/* ===== 0. LOTTIE SKY STAGE + ANIMATED "ABOUT US" ===== */}
      <section className="about-sky-stage" aria-label="About Us introduction">
        <LottiePlayer
          lottieRef={lottieRef}
          animationData={introAnimation}
          renderer="svg"
          loop={false}
          autoplay={!prefersReducedMotion}
          rendererSettings={{ preserveAspectRatio: 'xMidYMid slice' }}
          onDOMLoaded={handleLottieDomLoaded}
          onComplete={finishIntro}
          className="about-sky-player"
        />

        {!introDone && (
          <button
            type="button"
            className="about-lottie-intro__skip"
            onClick={finishIntro}
          >
            Skip intro
          </button>
        )}

        {introDone && (
          <div ref={skyOverlayRef} className="about-sky-overlay">
            <span className="about-sky-kicker">Prayas Public School</span>
            <h1 className="about-sky-title" aria-label="About Us">
              <span className="about-sky-word about-sky-word--1" aria-hidden="true">
                {'About'.split('').map((ch, idx) => (
                  <span key={idx} className="about-sky-char">
                    {ch}
                  </span>
                ))}
              </span>
              <span className="about-sky-space" aria-hidden="true">
                {' '}
              </span>
              <span className="about-sky-word about-sky-word--2" aria-hidden="true">
                {'Us'.split('').map((ch, idx) => (
                  <span key={idx} className="about-sky-char">
                    {ch}
                  </span>
                ))}
              </span>
              <svg className="about-sky-underline" viewBox="0 0 280 18" fill="none" aria-hidden="true">
                <path
                  className="about-sky-underline-path"
                  d="M4 12.5C68 3.5 148 14.5 276 5.5"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </h1>
            <span className="about-sky-scroll">Scroll to explore</span>
          </div>
        )}
      </section>

      {/* ===== 1. FULL-SCREEN SCROLLABLE POOL HERO ===== */}
      <div ref={poolTrackRef} className="about-pool-track">
        <div className="about-pool-sticky">
          <motion.div
            className={`about-pool-frame ${showCaption ? 'is-rounded' : ''}`}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    scale: poolScale,
                    y: poolY,
                  }
            }
          >
            <LazyFloatPool height="100%" resolution={256} touch="scroll" />

            <motion.div
              className="about-pool-hint"
              style={prefersReducedMotion ? undefined : { opacity: scrollHintOpacity }}
              aria-hidden="true"
            >
              Scroll to explore · Move cursor to ripple
            </motion.div>
          </motion.div>

          <div
            className={`about-pool-caption ${showCaption || prefersReducedMotion ? 'is-visible' : ''}`}
          >
            <h2 className="about-display-hero">
              <span className="about-display-hero__primary">Let’s Make</span>
              <span className="about-display-hero__muted">Learning Fun.</span>
            </h2>
          </div>
        </div>
      </div>

      {/* ===== 2. SCHOOL STORY INTRO BAND ===== */}
      <section className="about-hero" aria-labelledby="about-story-title">
        <div className="container">
          <div className="about-hero__grid">
            <motion.div className="about-hero__copy" {...revealUp(0)}>
              <span className="about-pill-tag">About Prayas Public School</span>
              <h2 id="about-story-title" className="about-hero__title">
                A joyful home for{' '}
                <span className="about-hero__accent">curious minds</span>
              </h2>
              <p className="about-hero__lead">
                Located in Chimbli / Medankarwadi, Pune, Prayas Public School is an English-medium,
                co-educational day school run by Prayas Educational Foundation — dedicated to
                accessible education, experiential learning, and supporting local families.
              </p>
            </motion.div>

            <div className="about-hero__pebbles" aria-label="School highlights">
              {HIGHLIGHTS.map((item, i) => (
                <motion.div
                  key={item.label}
                  className={`about-pebble about-pebble--${item.tone}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.35, delay: i * 0.06, ease: EASE }}
                >
                  <span className="about-pebble__num">{item.num}</span>
                  <span className="about-pebble__label">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. VISION & MISSION ===== */}
      <section className="about-section about-section--cream" aria-labelledby="vision-heading">
        <div className="container">
          <motion.header className="about-section__header" {...revealUp(0)}>
            <span className="about-kicker">What guides us</span>
            <h2 id="vision-heading">Our vision and mission</h2>
          </motion.header>

          <div className="about-spread">
            <motion.article
              className="about-spread__page about-spread__page--lavender"
              initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-48px' }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <span className="about-spread__num">01</span>
              <h3>Our vision</h3>
              <p>
                To make joyful, English-medium education accessible in Chimbli and Medankarwadi —
                helping every child build curiosity, confidence, and strong everyday foundations.
              </p>
            </motion.article>

            <motion.article
              className="about-spread__page about-spread__page--aqua"
              initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-48px' }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.4, delay: 0.06, ease: EASE }}
            >
              <span className="about-spread__num">02</span>
              <h3>Our mission</h3>
              <p>
                Run by Prayas Educational Foundation, we focus on experiential learning from
                pre-school and Nursery upward, alongside support initiatives for local and
                underprivileged children.
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* ===== 4. INTERACTIVE SCHOOL JOURNEY ===== */}
      <section className="about-section about-section--lavender" aria-labelledby="timeline-title">
        <div className="container">
          <motion.header className="about-section__header" {...revealUp(0)}>
            <span className="about-kicker">Our journey</span>
            <h2 id="timeline-title">Growing with Chimbli since 2017</h2>
            <p>Select any stage to read how Prayas Public School serves our community.</p>
          </motion.header>

          <div className="about-journey">
            <div className="about-journey__tabs" role="tablist" aria-label="School milestones by year">
              {TIMELINE.map((item, idx) => {
                const isActive = idx === activeYear
                return (
                  <button
                    key={item.year}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`about-year-btn ${isActive ? `is-active is-${item.tone}` : ''}`}
                    onClick={() => setActiveYear(idx)}
                  >
                    <span className="about-year-btn__year">{item.year}</span>
                    <span className="about-year-btn__title">{item.title}</span>
                  </button>
                )
              })}
            </div>

            <div className={`about-journey__stage about-journey__stage--${activeMilestone.tone}`} role="tabpanel">
              <div className="about-journey__progress" aria-hidden="true">
                <div
                  className="about-journey__progress-fill"
                  style={{ transform: `scaleX(${(activeYear + 1) / TIMELINE.length})` }}
                />
              </div>

              <div key={activeMilestone.year} className="about-journey__content">
                <div className="about-journey__meta">
                  <span className="about-journey__chapter">{activeMilestone.chapter}</span>
                  <time className="about-journey__year-big" dateTime={activeMilestone.year}>
                    {activeMilestone.year}
                  </time>
                </div>
                <h3 className="about-journey__title">{activeMilestone.title}</h3>
                <p className="about-journey__desc">{activeMilestone.desc}</p>
                <p className="about-journey__detail">{activeMilestone.detail}</p>
              </div>

              <div className="about-journey__nav">
                <button
                  type="button"
                  className="about-journey__nav-btn"
                  disabled={activeYear === 0}
                  onClick={() => setActiveYear((prev) => Math.max(0, prev - 1))}
                >
                  Previous chapter
                </button>
                <button
                  type="button"
                  className="about-journey__nav-btn"
                  disabled={activeYear === TIMELINE.length - 1}
                  onClick={() => setActiveYear((prev) => Math.min(TIMELINE.length - 1, prev + 1))}
                >
                  Next chapter
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 5. CORE VALUES (One-by-One Scroll Story Deck) ===== */}
      <section
        ref={valuesTrackRef}
        className="about-values-track"
        id="values"
        aria-labelledby="values-title"
      >
        <div className={`about-values-sticky about-values-sticky--${VALUES[activeValue].tone}`}>
          <div className="container">
            <div className="about-values-stage">
              {/* Left: Circular Stacked Card Deck (always keeps a full tactile stack) */}
              <div className="about-deck" aria-hidden="true">
                {VALUES.map((v, idx) => {
                  const pos = (idx - activeValue + VALUES.length) % VALUES.length
                  const isCurrent = pos === 0
                  const stackDepth = Math.min(pos, 4)

                  return (
                    <motion.div
                      key={v.num}
                      className={`about-deck__card about-deck__card--${v.tone} ${isCurrent ? 'is-current' : ''}`}
                      initial={false}
                      animate={{
                        y: isCurrent ? 0 : stackDepth * 12,
                        x: isCurrent ? 0 : stackDepth * 10,
                        rotate: isCurrent ? -1.5 : stackDepth * 2.2,
                        scale: 1 - stackDepth * 0.045,
                        opacity: pos > 4 ? 0 : 1,
                        zIndex: VALUES.length - pos + 10,
                      }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.45, ease: EASE }
                      }
                    >
                      <div className="about-deck__top">
                        <span className="about-deck__icon">{v.icon}</span>
                        <span className="about-deck__tag">{v.tag}</span>
                        <span className="about-deck__num">{v.num}</span>
                      </div>

                      <div className="about-deck__center">
                        {v.art}
                      </div>

                      <div className="about-deck__bottom">
                        <span className="about-deck__word">{v.title}</span>
                        <span className="about-deck__sub">Prayas classroom habit</span>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Right: Active Card Info + Progress */}
              <div className="about-deck-info">
                <span className="about-kicker">What we practice in every classroom</span>
                <h2 id="values-title" className="about-deck-info__heading">
                  Six habits, one at a time
                </h2>

                <div className="about-deck-dots" role="tablist" aria-label="Classroom values">
                  {VALUES.map((v, idx) => (
                    <button
                      key={v.num}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeValue}
                      aria-label={`${v.num} ${v.title}`}
                      className={`about-deck-dot ${idx === activeValue ? 'is-active' : ''}`}
                      onClick={() => setActiveValue(idx)}
                    >
                      <span>{v.num}</span>
                    </button>
                  ))}
                </div>

                <div key={VALUES[activeValue].num} className="about-deck-info__body">
                  <div className="about-deck-info__title-row">
                    <span className={`about-deck-badge about-deck-badge--${VALUES[activeValue].tone}`}>
                      {VALUES[activeValue].num} / 06
                    </span>
                    <h3 className="about-deck-info__title">{VALUES[activeValue].title}</h3>
                  </div>
                  <p className="about-deck-info__hook">{VALUES[activeValue].hook}</p>
                  <div className="about-deck-info__practice">
                    <span className="about-deck-info__label">In our classrooms</span>
                    <p>{VALUES[activeValue].practice}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 6. CAMPUS DETAILS & VISIT CTA ===== */}
      <section className="about-section about-section--aqua" id="achievements" aria-labelledby="achievements-title">
        <div className="container">
          <motion.header className="about-section__header" {...revealUp(0)}>
            <span className="about-kicker">Campus & contact</span>
            <h2 id="achievements-title">Where to find us in Pune</h2>
          </motion.header>

          <ol className="about-awards">
            {SCHOOL_INFO.map((item, i) => (
              <motion.li
                key={item.label}
                className="about-awards__row"
                initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: i * 0.05, ease: EASE }}
              >
                <span className="about-awards__year">{item.label}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="about-awards__title about-awards__link"
                  >
                    {item.title}
                  </a>
                ) : (
                  <span className="about-awards__title">{item.title}</span>
                )}
                <span className="about-awards__org">{item.detail}</span>
              </motion.li>
            ))}
          </ol>

          <motion.div className="about-cta" {...revealUp(0.05)}>
            <div>
              <h3>Visit Prayas Public School in Chimbli</h3>
              <p>Gat No 393, Barge Vasti Road, Medankarwadi, Chimbli, Pune 410505.</p>
            </div>
            <div className="about-cta__actions">
              <Link to="/admissions" className="about-btn about-btn--primary">
                Explore admissions
              </Link>
              <Link to="/reach-out" className="about-btn about-btn--secondary">
                Schedule a visit
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

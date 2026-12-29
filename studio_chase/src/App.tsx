import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Project data

const projects = [
  {
    title: 'High tech low life',
    description: 'A sneak peak into our work on the novel',
    video: '/Hightech.mp4',
  },
  {
    title: 'Story Time',
    description:
      'Dive into deep and detailed world building and character design with us',
    video: '/Storytime.mp4',
  },
  {
    title: '',
    description:
      'Illustrating how we merge complex motion, backgrounds, and sound to match various character designs and plots.',
    video: '/Complexmotion.mp4',
  },
]

// Loader

function Loader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 900)

    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="loader">
      <div className="loader-line" />
    </div>
  )
}

// Header

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = document.querySelector('.hero')

    if (!hero || !headerRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        headerRef.current?.classList.toggle(
          'show',
          entry.intersectionRatio < 0.3
        )
      },
      { threshold: [0, 0.3, 1] }
    )

    observer.observe(hero)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menuOpen)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.documentElement.classList.remove('menu-open')
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header ref={headerRef} className="site-header">
        <a href="#top" className="brand">
          STUDIO CHASE
        </a>

        <button
          className={`orb ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="cMenu"
          type="button"
        />
      </header>

      <nav
        id="cMenu"
        className={`circle-menu ${menuOpen ? 'open' : ''}`}
        aria-label="Main menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div>
          <a href="#work" onClick={closeMenu}>WORK</a>
          <a href="#about" onClick={closeMenu}>ABOUT</a>
          <a href="#lab" onClick={closeMenu}>LAB</a>
          <a href="#contact" onClick={closeMenu}>CONTACT</a>
        </div>
      </nav>
    </>
  )
}

// Hero

function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    const content = contentRef.current
    const video = videoRef.current

    if (!hero || !content || !video) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const context = gsap.context(() => {
      gsap.to(content, {
        opacity: 0,
        y: -80,
        scale: 0.94,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '70% top',
          scrub: true,
        },
      })

      gsap.to(video, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, hero)

    return () => context.revert()
  }, [])

  return (
    <section ref={heroRef} className="hero" id="top">
      <video
        ref={videoRef}
        className="hero-video"
        src="/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div ref={contentRef} className="hero-inner">
        <h1>
          Studio
          <br />
          Chase
        </h1>

        <p>HIGH QUALITY ANIMATION STUDIO</p>

        <a href="#work" className="hero-btn">
          Explore Collection
        </a>
      </div>
    </section>
  )
}

// Project card

type ProjectCardProps = {
  title: string
  description: string
  video: string
  index: number
}

function ProjectCard({
  title,
  description,
  video,
  index,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const card = cardRef.current

    if (!card) return

    card.style.transitionDelay = `${index * 0.07}s`

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          card.classList.add('active')
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(card)

    return () => observer.disconnect()
  }, [index])

  return (
    <div ref={cardRef} className="project-card">
      <video
        className="card-video"
        src={video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />

      <b>{title}</b>

      <p>{description}</p>
    </div>
  )
}

// Work section

function Work() {
  return (
    <section className="section" id="work">
      <h2>Work</h2>

      <div className="project-grid grid grid-cols-1 gap-5 max-w-[800px] mx-auto w-full">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.video}
            {...project}
            index={index}
          />
        ))}
      </div>
    </section>
  )
}

// About

function About() {
  return (
    <section className="section" id="about">
      <h2>About</h2>

      <p className="statement">
        Studio Chase is an animation studio.
        We design and animate title sequences,
        characters and product films, from first
        sketch to final frame.
      </p>
    </section>
  )
}

// Lab

function Lab() {
  return (
    <section className="section" id="lab">
      <h2>Lab</h2>

      <p className="statement">
        Tests, prototypes and small experiments
        we make between projects.
      </p>
    </section>
  )
}

// Contact

function Contact() {
  return (
    <section className="section" id="contact">
      <h2>Contact</h2>

      <div className="contact-content">
        <h3>Have a project in mind?</h3>

        <p>
          Let's bring your ideas to life.
          Whether it's animation, character design,
          storytelling or a creative collaboration,
          we'd love to hear from you.
        </p>

        <a
          href="https://www.instagram.com/studio__chase/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn"
        >
          Contact us on Instagram ↗
        </a>

        <p>@studio__chase</p>
      </div>
    </section>
  )
}

// Footer

function Footer() {
  return (
    <footer>
      &copy; {new Date().getFullYear()} Studio Chase
    </footer>
  )
}

// Main application

function App() {
  return (
    <>
      <Loader />

      <Header />

      <main>
        <Hero />
        <Work />
        <About />
        <Lab />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
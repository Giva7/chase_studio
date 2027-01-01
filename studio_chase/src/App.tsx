import { useEffect, useRef, useState, type CSSProperties } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Shared class strings

const section =
  'mx-auto grid max-w-[1280px] gap-x-12 gap-y-6 px-(--pad) pt-[clamp(72px,12vw,144px)] min-[800px]:grid-cols-[1fr_3fr]'
const heading = 'text-[20px] font-normal'
const statement =
  'max-w-[24em] text-[clamp(26px,4vw,44px)] leading-[1.2] tracking-[-.02em]'
const pillBase =
  'inline-block rounded-full border px-7 py-4 font-sans text-[11px] uppercase tracking-[.2em] transition-colors duration-300'
const pill = `${pillBase} border-ink hover:bg-ink hover:text-bg`
const pillLight = `${pillBase} border-white hover:bg-white hover:text-ink focus-visible:outline-white`
const reduceMotion =
  'motion-reduce:duration-[.01ms]! motion-reduce:delay-0!'

// Project data

const projects = [
  
  {
    id: 'story-time',
    title: 'Story Time',
    description: 'Dive into deep and detailed world building and character design with us',
    video: '/Storytime.mp4',
  },
  {
    id: 'complex-motion',
    title: 'kaizen',
    description: 'Illustrating how we merge complex motion, backgrounds, and sound to match various character designs and plots.',
    video: '/Complexmotion.mp4',
  },
  {
    id: 'AppleBlack',
    title: 'Apple Black',
    description: '',
    video: '/appleblack.mp4',
  },
  {
    id: 'high-tech-low-life',
    title: 'High tech low life',
    description: 'A sneak peak into our work on the novel',
    video: '/Hightech.mp4',
  },
  {
    id: 'dental-ad',
    title: 'Dental advertisment',
    description: '',
    video: '/dentalad.mp4',
  },
]

// Shuffle a copy of the list, then keep the first few
function pickRandom<T>(items: T[], count: number) {
  const copy = [...items]

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }

  return copy.slice(0, count)
}

const menuLinks = [
  { label: 'WORK', href: '#/work', delay: '.25s' },
  { label: 'ABOUT', href: '#about', delay: '.35s' },
  { label: 'LAB', href: '#lab', delay: '.45s' },
  { label: 'CONTACT', href: '#contact', delay: '.55s' },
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
    <div className="fixed inset-0 z-999 grid place-items-center bg-bg">
      <div className="h-px w-30 origin-left animate-grow bg-ink motion-reduce:animate-none" />
    </div>
  )
}

// Header

function Header({ onWork }: { onWork: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const show = onWork || pastHero

  useEffect(() => {
    const hero = document.querySelector('#top')

    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(entry.intersectionRatio < 0.3),
      { threshold: [0, 0.3, 1] }
    )

    observer.observe(hero)

    return () => observer.disconnect()
  }, [onWork])

  useEffect(() => {
    document.documentElement.classList.toggle('overflow-hidden', menuOpen)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.documentElement.classList.remove('overflow-hidden')
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-60 flex items-center justify-between border-b px-(--pad) py-4 ${reduceMotion} ${
          menuOpen
            ? 'border-transparent bg-transparent'
            : 'border-ink/8 bg-bg/85 backdrop-blur-[14px]'
        } ${
          show
            ? 'visible translate-y-0 opacity-100 [transition:translate_.7s_var(--ease),opacity_.5s,visibility_0s]'
            : 'invisible -translate-y-full opacity-0 [transition:translate_.7s_var(--ease),opacity_.5s,visibility_0s_.7s]'
        }`}
      >
        <a href="#top" className="font-sans text-[13px] font-bold tracking-[.25em]">
          STUDIO CHASE
        </a>

        <button
          className={`relative size-11 cursor-pointer rounded-full bg-ink text-bg [transition:rotate_.6s_var(--ease)] before:absolute before:top-1/2 before:left-1/2 before:-mt-[.75px] before:-ml-2 before:h-[1.5px] before:w-4 before:bg-current before:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-mt-[.75px] after:-ml-2 after:h-[1.5px] after:w-4 after:rotate-90 after:bg-current after:content-[''] ${
            menuOpen ? 'rotate-45' : ''
          }`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="cMenu"
          type="button"
        />
      </header>

      <nav
        id="cMenu"
        className={`fixed inset-0 z-55 grid place-items-center bg-white text-center ${reduceMotion} ${
          menuOpen
            ? 'visible [clip-path:circle(150vmax_at_var(--ox)_38px)] [transition:clip-path_.9s_var(--ease),visibility_0s]'
            : 'invisible [clip-path:circle(0px_at_var(--ox)_38px)] [transition:clip-path_.9s_var(--ease),visibility_0s_.9s]'
        }`}
        aria-label="Main menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div>
          {menuLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{ '--d': link.delay } as CSSProperties}
              className={`block text-[clamp(48px,13vw,112px)] leading-[1.05] tracking-[-.04em] hover:text-[#8a8478] ${reduceMotion} ${
                menuOpen
                  ? 'translate-y-0 opacity-100 [transition:opacity_.6s_var(--d),translate_.9s_var(--ease)_var(--d),color_.3s]'
                  : 'translate-y-10 opacity-0 [transition:opacity_.3s,translate_.3s,color_.3s]'
              }`}
            >
              {link.label}
            </a>
          ))}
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
  const [videoEnded, setVideoEnded] = useState(false)

  useEffect(() => {
    const hero = heroRef.current
    const content = contentRef.current
    const video = videoRef.current

    if (!hero || !content || !video) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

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
    <section
      ref={heroRef}
      id="top"
      className={`relative grid h-svh min-h-[520px] place-items-center overflow-hidden p-(--pad) transition-colors duration-1000 ${
        videoEnded ? 'bg-black text-white' : 'bg-bg text-ink'
      }`}
    >
      <video
        ref={videoRef}
        className={`absolute inset-0 size-full object-cover will-change-transform transition-opacity duration-1000 ${
          videoEnded ? 'opacity-0' : 'opacity-100'
        }`}
        src="/hero.mp4"
        autoPlay
        muted
        playsInline
        onEnded={() => setVideoEnded(true)}
      />

      <img
        src="/logo3.png"
        alt=""
        className={`absolute inset-0 size-full object-contain transition-opacity duration-1000 ${
          videoEnded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        ref={contentRef}
        className="relative z-1 text-center will-change-[transform,opacity]"
      >
        <h1 className="text-[clamp(56px,16vw,140px)] leading-[.85] font-normal tracking-[-.04em]">
          Studio
          <br />
          Chase
        </h1>

        <p className="mt-6 font-sans text-[11px] tracking-[.3em] opacity-60">
          HIGH QUALITY ANIMATION STUDIO
        </p>

        <a href="#work" className={`${videoEnded ? pillLight : pill} mt-9`}>
          Explore Collection
        </a>
      </div>
    </section>
  )
}

// Project card

type ProjectCardProps = {
  id: string
  title: string
  description: string
  video: string
  index: number
}

function ProjectCard({ id, title, description, video, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const card = cardRef.current

    if (!card) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(card)

    return () => observer.disconnect()
  }, [])

  return (
    <a
      href={`#/work/${id}`}
      aria-label={`Watch ${title || 'complex motion'}`}
      ref={cardRef}
      style={{ transitionDelay: `${index * 0.07}s` }}
      className={`relative flex h-[200px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#222] bg-[#1c1c1c] p-6 transition-all duration-800 ease-(--ease) ${
        active
          ? 'translate-y-0 scale-100 opacity-100 hover:-translate-y-1 hover:scale-[1.02] hover:[transform:perspective(600px)_rotateX(6deg)_rotateY(-8deg)]'
          : 'translate-y-10 scale-[.97] opacity-0'
      }`}
    >
      <video
        className="pointer-events-none absolute inset-0 size-full object-cover"
        src={video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />

      <div className="absolute inset-0 z-1 bg-linear-to-t from-black/80 to-black/10" />

      <b className="relative z-2 text-white">{title}</b>

      <p className="relative z-2 text-white">{description}</p>
    </a>
  )
}

// Work section

function Work() {
  // Picked once when the section appears, so re-renders don't reshuffle
  const [featured] = useState(() => pickRandom(projects, 3))

  return (
    <section className={section} id="work">
      <h2 className={heading}>Work</h2>

      <div className="grid w-full max-w-[800px] grid-cols-1 gap-5 min-[700px]:grid-cols-2">
        {featured.map((project, index) => (
          <ProjectCard key={project.id} {...project} index={index} />
        ))}
      </div>

      <a href="#/work" className={`${pill} w-fit min-[800px]:col-start-2`}>
        View all work
      </a>
    </section>
  )
}

// Work page

function WorkPage() {
  // Only one video plays at a time
  const pauseOthers = (current: HTMLVideoElement) => {
    document.querySelectorAll<HTMLVideoElement>('video').forEach(video => {
      if (video !== current) video.pause()
    })
  }

  return (
    <section className="mx-auto flex max-w-[1000px] flex-col gap-16 px-(--pad) pt-28">
      <div>
        <a href="#top" className="font-sans text-sm opacity-60">
          ← Back home
        </a>
        <h1 className="mt-4 text-[clamp(48px,10vw,96px)] leading-none font-normal tracking-[-.04em]">
          Work
        </h1>
      </div>

      {projects.map(project => (
        <article
          key={project.id}
          id={`project-${project.id}`}
          className="flex scroll-mt-6 flex-col gap-3"
        >
          <video
            className="aspect-video w-full rounded-[20px] bg-black"
            src={project.video}
            controls
            playsInline
            preload="metadata"
            onPlay={event => pauseOthers(event.currentTarget)}
          />
          {project.title && (
            <h2 className="text-2xl font-normal">{project.title}</h2>
          )}
          <p className="font-sans text-sm leading-[1.8] opacity-60">
            {project.description}
          </p>
        </article>
      ))}
    </section>
  )
}

// About

function About() {
  return (
    <section className={section} id="about">
      <h2 className={heading}>About</h2>

      <p className={statement}>
        Studio Chase is an animation studio. We design and animate title
        sequences, characters and product films, from first sketch to final
        frame.
      </p>
    </section>
  )
}

// Lab

function Lab() {
  return (
    <section className={section} id="lab">
      <h2 className={heading}>Lab</h2>

      <p className={statement}>
        Tests, prototypes and small experiments we make between projects.
      </p>
    </section>
  )
}

// Contact

function Contact() {
  const body = 'max-w-[420px] font-sans text-sm leading-[1.8] opacity-60'

  return (
    <section className={section} id="contact">
      <h2 className={heading}>Contact</h2>

      <div className="flex flex-col gap-6">
        <h3 className="text-[clamp(36px,7vw,76px)] leading-none font-normal tracking-[-.04em]">
          Have a project in mind?
        </h3>

        <p className={body}>
          Let's bring your ideas to life. Whether it's animation, character
          design, storytelling or a creative collaboration, we'd love to hear
          from you.
        </p>

        <a
          href="https://www.instagram.com/studio__chase/"
          target="_blank"
          rel="noopener noreferrer"
          className={`${pill} w-fit`}
        >
          Contact us on Instagram ↗
        </a>

        <p className={body}>@studio__chase</p>
      </div>
    </section>
  )
}

// Footer

function Footer() {
  return (
    <footer className="mx-auto max-w-[1280px] px-(--pad) pt-[clamp(72px,12vw,144px)] pb-8 font-sans text-sm opacity-60">
      &copy; {new Date().getFullYear()} Studio Chase
    </footer>
  )
}

// Main application

function App() {
  const [hash, setHash] = useState(window.location.hash)
  const onWork = /^#\/work(\/|$)/.test(hash)
  const wasOnWork = useRef(false)

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash)

    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Scroll to the right place after switching pages
  useEffect(() => {
    if (onWork) {
      const id = hash.split('/')[2]
      const target = id ? document.getElementById(`project-${id}`) : null

      if (target) target.scrollIntoView({ behavior: 'instant' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    } else if (wasOnWork.current) {
      const target = document.getElementById(hash.slice(1))

      if (target) target.scrollIntoView({ behavior: 'instant' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    }

    wasOnWork.current = onWork
  }, [hash, onWork])

  return (
    <>
      <Loader />

      <Header onWork={onWork} />

      <main>
        {onWork ? (
          <WorkPage />
        ) : (
          <>
            <Hero />
            <Work />
            <About />
            <Lab />
            <Contact />
          </>
        )}
      </main>

      <Footer />
    </>
  )
}

export default App

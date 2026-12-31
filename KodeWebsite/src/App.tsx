import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowDown, ArrowUp, Menu, X } from 'lucide-react'
import kodeLogo from './assets/company_images/kode-logo-light-720.png'
import { Showcase } from './components/Showcase'
import { Contact } from './components/Contact'
import { Fold } from './components/Fold'
import { wall } from './data/projects'
import { LensBar } from './glass/LensBar'
import { Sheet } from './glass/Sheet'
import { useAdaptiveTone, useLiquidGlass } from './glass/useGlass'
import './App.css'

const navLinks = [
  { label: 'Проекти', href: '#clients' },
  { label: 'За нас', href: '#about' },
  { label: 'Какво правим', href: '#services' },
]

const services = [
  {
    title: 'Уебсайтове с характер.',
    text: 'Вашият бизнес заслужава собствено място в интернет. Създаваме сайтове и платформи с обмислен дизайн, ясна структура и лесно управление.',
    points: ['Бизнес сайтове', 'Уеб платформи', 'Индивидуални решения'],
  },
  {
    title: 'Магазини, които вдъхновяват.',
    text: 'От първия поглед към колекцията до завършената поръчка. Изграждаме онлайн магазини, в които продуктите ви са на преден план.',
    points: ['Shopify магазини', 'Продуктови каталози', 'Онлайн търговия'],
  },
  {
    title: 'Приложения, които остават в джоба.',
    text: 'Когато клиентите ви са в телефона си, отиваме при тях. Проектираме и разработваме мобилни приложения — от първия екран до публикуването в магазините.',
    points: ['iPhone и Android', 'App Store и Google Play', 'Общи данни със сайта ви'],
  },
  {
    title: 'Рутината на автопилот.',
    text: 'Имейли, оферти, обяви и данни. Свързваме повтарящите се задачи в работещ процес за туризма, автомобилния бизнес и онлайн търговията.',
    points: ['Бизнес автоматизации', 'Свързване на системи', 'Обработка на данни'],
  },
]

const steps = [
  ['Говорим.', 'За вашата идея, бизнеса и хората, които ще използват решението.'],
  ['Измисляме.', 'Правилния подход, дизайна и ясен план за реализация.'],
  ['Създаваме.', 'Разработваме, тестваме и превръщаме плана в работещ продукт.'],
]

const faqs = [
  {
    question: 'Как започва един проект?',
    answer: 'С разговор за вашия бизнес. Изясняваме какво искате да постигнете, как работите сега и къде има място за подобрение. След това подготвяме решение с конкретен обхват и стъпки за реализация.',
  },
  {
    question: 'Можете ли да подобрите съществуващ сайт?',
    answer: 'Да. Разглеждаме настоящия сайт, структурата и начина му на работа. Обсъждаме какво да запазим и какво да преработим — от дизайна до функционалностите и управлението на съдържанието.',
  },
  {
    question: 'Какво може да бъде автоматизирано?',
    answer: 'Повтарящи се задачи като обработка на запитвания, имейли по шаблон, подготовка на оферти, качване на автомобилни обяви и синхронизация на данни. Започваме с процесите, които отнемат най-много време на вашия екип.',
  },
  {
    question: 'За какви бизнеси работите?',
    answer: 'Изграждаме решения за автомобилния сектор, туризма, онлайн търговията и услугите. Важното е да разберем вашата конкретна задача и да намерим подходящото решение за нея.',
  },
]

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Kode.bg — начало">
      <img src={kodeLogo} alt="Kode.bg" width="720" height="247" />
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileNavigation, setMobileNavigation] = useState(() => window.matchMedia('(max-width: 760px)').matches)
  const [pointed, setPointed] = useState<string | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 760px)')
    const onChange = () => {
      if (media.matches && headerRef.current?.querySelector('nav')?.contains(document.activeElement)) {
        menuButton.current?.focus({ preventScroll: true })
      } else if (!media.matches && document.activeElement === menuButton.current) {
        headerRef.current?.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true })
      }
      setMobileNavigation(media.matches)
      setMenuOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false)
    }
    window.addEventListener('pointerdown', onPointerDown)
    return () => window.removeEventListener('pointerdown', onPointerDown)
  }, [menuOpen])

  const navigateTo = (href: string) => {
    setMenuOpen(false)
    document.querySelector<HTMLElement>(href)?.focus({ preventScroll: true })
  }

  return (
    <header ref={headerRef} className="site-header" onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus() }
    }}>
      <div className="shell header-row">
        <div className="header-brand glass" data-adaptive data-lens="control"><Brand /></div>
        <button ref={menuButton} className="menu-toggle glass" data-adaptive data-lens="control" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? 'Затвори' : 'Меню'}<span className="menu-toggle-icon" aria-hidden="true"><Menu /><X /></span>
        </button>
        <nav id="main-navigation" className={`main-navigation${menuOpen ? ' is-open' : ''}`} data-adaptive aria-label="Основна навигация" inert={mobileNavigation && !menuOpen} aria-hidden={mobileNavigation && !menuOpen ? true : undefined}>
          <LensBar target={mobileNavigation ? null : pointed} className="nav-links">
            <div className="lensbar-items">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  className="lensbar-item"
                  data-key={link.href}
                  href={link.href}
                  onClick={() => navigateTo(link.href)}
                  onPointerEnter={() => setPointed(link.href)}
                  onPointerLeave={() => setPointed(null)}
                  onFocus={() => setPointed(link.href)}
                  onBlur={() => setPointed(null)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </LensBar>
          <a href="#contact" className="nav-contact btn glass glass--brand" onClick={() => navigateTo('#contact')}>Да поговорим</a>
        </nav>
      </div>
    </header>
  )
}

/** The room every sheet of glass hangs in: a pale wall, and daylight falling on it through a window. */
function Daylight() {
  return (
    <div className="daylight" aria-hidden="true">
      <div className="daylight-window"><i /><i /><i /><i /><i /><i /></div>
    </div>
  )
}

/** The page opens on a wall of the real screens, with the first sheet of glass laid over it. */
function Hero() {
  const wallRef = useRef<HTMLDivElement>(null)

  // A screen that does not arrive leaves the wall, instead of standing in it as an empty frame.
  useEffect(() => {
    const wallElement = wallRef.current
    if (!wallElement) return
    const drop = (image: HTMLImageElement) => { image.hidden = true }
    // "error" does not bubble, so it is caught on its way down to the image.
    const onError = (event: Event) => { if (event.target instanceof HTMLImageElement) drop(event.target) }
    wallElement.addEventListener('error', onError, true)
    // One that failed before this ran has already had its event.
    wallElement.querySelectorAll('img').forEach((image) => { if (image.complete && image.naturalWidth === 0) drop(image) })
    return () => wallElement.removeEventListener('error', onError, true)
  }, [])

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div ref={wallRef} className="hero-wall" aria-hidden="true">
        {wall.map((row, r) => (
          <div key={r} className="hero-row">
            {row.map((tile, i) => (
              <img
                key={`${tile.src}-${i}`}
                className={`tile tile--${tile.shape}`}
                src={tile.src}
                alt=""
                width={tile.shape === 'wide' ? 800 : 258}
                height={tile.shape === 'wide' ? 500 : 560}
                decoding="async"
              />
            ))}
          </div>
        ))}
      </div>
      <div className="shell hero-inner">
        <Sheet className="hero-slab" data-glint>
          <h1 id="hero-title">Идеи, които<br />работят.</h1>
          <p>Създаваме сайтове, онлайн магазини, мобилни приложения и автоматизации. С характер. И с мисъл за бизнеса.</p>
          <a className="btn glass glass--tint" href="#clients">Вижте проектите<ArrowDown aria-hidden="true" /></a>
        </Sheet>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section about" tabIndex={-1} aria-labelledby="about-title">
      <div className="shell">
        <h2 id="about-title"><span>Мислим като партньори.</span> <span>Създаваме като екип.</span></h2>
        <Sheet className="about-pane" data-glint>
          <p className="about-intro">Ние сме Kode. Превръщаме сложните задачи в ясни дигитални решения — от първата скица до софтуера, с който работите всеки ден.</p>
          <div className="about-detail">
            <p>Първо разбираме бизнеса ви. Какво искате да промените? Къде губите време? Какво още може да прави сайтът ви? После намираме отговорите с дизайн и код.</p>
            <a className="btn glass" data-glint href="#contact">Да се запознаем</a>
          </div>
        </Sheet>
      </div>
    </section>
  )
}

/** One line that opens to show more. Services and questions share it. */
function Row({ id, title, open, onToggle, children }: { id: string; title: string; open: boolean; onToggle: () => void; children: ReactNode }) {
  return (
    <article className={`row${open ? ' is-open' : ''}`}>
      <h3>
        <button type="button" id={`${id}-trigger`} aria-expanded={open} aria-controls={`${id}-panel`} onClick={onToggle}>
          <span>{title}</span>
          <span className="row-toggle glass" aria-hidden="true"><i /><i /></span>
        </button>
      </h3>
      <Fold id={`${id}-panel`} labelledBy={`${id}-trigger`} open={open}>
        <div className="row-panel">{children}</div>
      </Fold>
    </article>
  )
}

function Services() {
  const [activeService, setActiveService] = useState(0)
  return (
    <section id="services" className="section services" tabIndex={-1} aria-labelledby="services-title">
      <div className="shell split">
        <div className="split-intro">
          <h2 id="services-title">Красиво отвън. Умно отвътре.</h2>
          <p>Дизайнът и технологията работят най-добре заедно. Ние се грижим и за двете.</p>
          <a className="btn glass" data-lens="control" data-glint href="#contact">Да намерим вашето решение</a>
        </div>
        <Sheet className="rows" data-glint>
          {services.map((service, index) => (
            <Row key={service.title} id={`service-${index}`} title={service.title} open={activeService === index} onToggle={() => setActiveService(activeService === index ? -1 : index)}>
              <p>{service.text}</p>
              <ul className="row-points">{service.points.map(point => <li key={point}>{point}</li>)}</ul>
              <a href="#contact" className="text-link">Имам такъв проект<span className="sr-only">: {service.title}</span></a>
            </Row>
          ))}
        </Sheet>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="shell">
        <div className="process-heading">
          <h2 id="process-title">Заедно, на всяка стъпка.</h2>
          <p>От „Ами ако…“ до „Готово.“</p>
        </div>
        <Sheet className="process-pane" data-glint>
          <ol className="process-list">
            {steps.map(([title, text], index) => (
              <li key={title}>
                <span className="process-number" aria-hidden="true">{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </Sheet>
      </div>
    </section>
  )
}

function FAQ() {
  const [openQuestions, setOpenQuestions] = useState<ReadonlySet<number>>(() => new Set())
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) }
  const toggle = (index: number) => setOpenQuestions((previous) => {
    const next = new Set(previous)
    if (!next.delete(index)) next.add(index)
    return next
  })
  return (
    <section id="faq" className="section faq" tabIndex={-1} aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="shell split">
        <div className="split-intro">
          <h2 id="faq-title">Преди да започнем.</h2>
          <a className="btn glass" data-lens="control" data-glint href="#contact">Попитайте ни още</a>
        </div>
        <Sheet className="rows" data-glint>
          {faqs.map((faq, index) => (
            <Row key={faq.question} id={`faq-${index}`} title={faq.question} open={openQuestions.has(index)} onToggle={() => toggle(index)}>
              <p>{faq.answer}</p>
            </Row>
          ))}
        </Sheet>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <Sheet className="footer-bar">
          <Brand />
          <p>Идея. Дизайн. Код. <span>Нещата се получават.</span></p>
          <span className="footer-year">© {new Date().getFullYear()} Kode.bg</span>
          <a href="#top" className="footer-top">Към началото<ArrowUp aria-hidden="true" /></a>
        </Sheet>
      </div>
    </footer>
  )
}

function App() {
  const pageRef = useRef<HTMLDivElement>(null)
  useLiquidGlass(pageRef)
  useAdaptiveTone(pageRef)
  return (
    <div id="top" ref={pageRef}>
      <Daylight />
      <a href="#main" className="skip-link">Към съдържанието</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Showcase lead={<Hero />} />
        <About />
        <Services />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App

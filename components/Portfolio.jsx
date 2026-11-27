'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import GalaxyBackground from './GalaxyBackground'

const cx = (...a) => a.filter(Boolean).join(' ')
const RV =
  'opacity-0 translate-y-[30px] transition-[opacity,translate] duration-[800ms] ease-[cubic-bezier(.2,.8,.2,1)] data-[in=true]:translate-y-0 data-[in=true]:opacity-100'
const PLAY = {
  safsaf: 'https://play.google.com/store/apps/details?id=com.safsafaiwala.partnerapp',
  rentper: 'https://play.google.com/store/apps/details?id=com.rentper',
}

/* ---------- wireframe pieces (accent comes from --acc on the phone) ---------- */
const Ln = ({ s, t }) => (
  <i className={cx('block rounded-sm', t ? 'h-2.5 w-[70%] bg-ink/75' : 'h-[7px] bg-line', s && 'w-[55%]')} />
)
const Img = ({ h = 60 }) => <div className="cross rounded-lg border-[1.5px] border-line" style={{ height: h }} />
const Chip = () => (
  <div className="h-3 rounded-md bg-[var(--acc)] opacity-40 transition-opacity duration-500 group-data-[sel=true]:opacity-90" />
)
const Row = ({ children, grow }) => <div className={cx('flex gap-[5px] [&>*]:flex-1', grow && 'flex-1')}>{children}</div>
const Chips = () => (
  <Row>
    <Chip />
    <Chip />
    <Chip />
  </Row>
)
const Card = ({ children, none }) => (
  <div
    className={cx(
      'flex flex-col gap-1 rounded-lg border-[1.5px] border-line p-1.5 transition-colors duration-500 group-data-[sel=true]:border-[var(--acc)]',
      none ? 'flex-none' : 'flex-1'
    )}
  >
    {children}
  </div>
)
const Hd = ({ h = 46 }) => (
  <div style={{ height: h }} className="rounded-lg bg-[var(--acc)] opacity-30 transition-opacity duration-500 group-data-[sel=true]:opacity-60" />
)
const Item = () => (
  <Card>
    <Ln />
    <Ln s />
    <Chip />
  </Card>
)
const Tile = () => (
  <Card>
    <Img h={44} />
    <Ln />
    <Ln s />
  </Card>
)
const Listings = () => (
  <>
    <Card none>
      <Ln s />
    </Card>
    <Chips />
    <Row grow>
      <Tile />
      <Tile />
    </Row>
    <Row grow>
      <Tile />
      <Tile />
    </Row>
  </>
)
function Phone({ tone = 'kt', as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag
      className={cx(
        'relative flex aspect-[9/18.5] w-[150px] flex-none flex-col gap-[7px] overflow-hidden rounded-[26px] border-2 border-ink bg-surface px-2.5 pb-2.5 pt-6 text-inherit no-underline shadow-[6px_6px_0_var(--acc)] before:absolute before:left-1/2 before:top-2 before:h-1.5 before:w-[36%] before:-translate-x-1/2 before:rounded-full before:bg-ink before:content-[""]',
        tone === 'fl' ? '[--acc:var(--fl)]' : '[--acc:var(--kt)]',
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* ---------- content ---------- */
const projects = [
  {
    name: 'Safsafaiwala Partner App',
    tone: 'kt',
    tag: 'Kotlin, Jetpack Compose',
    desc: 'A native Android app that partners use to receive and manage incoming leads.',
    chips: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Retrofit', 'Firebase'],
    link: PLAY.safsaf,
    bullets: [
      'Built the app in Kotlin with Jetpack Compose, MVVM and Material Design.',
      'Added secure partner login with Firebase Authentication and phone-number OTP.',
      'Delivered real-time push notifications with Firebase Cloud Messaging.',
      'Connected the backend REST APIs with Retrofit and OkHttp, and tested endpoints in Postman.',
      'Built lead management so partners can view and handle leads inside the app.',
      'Added address search and coordinate lookup with Google Places Autocomplete and Geocoding.',
    ],
    shots: [
      ['Partner leads', '/safsafaiwala/saf1webp.webp'],
      ['SOS support', '/safsafaiwala/saf2.webp'],
      ['Exclusive leads', '/safsafaiwala/saf3.webp'],
      ['Partner registration', '/safsafaiwala/saf4.webp'],
    ],
  },
  {
    name: 'Rentper',
    tone: 'fl',
    tag: 'Flutter, Dart',
    desc: 'A rental marketplace for customers and vendors, with separate rental and vehicle flows.',
    chips: ['Flutter', 'Riverpod', 'GoRouter', 'Dio', 'Cashfree', 'Google Maps'],
    link: PLAY.rentper,
    bullets: [
      'Structured the code in layered MVVM: endpoint, model, service, provider and UI.',
      'Built customer features: listings by category, search with suggestions and history, product and vehicle details, cart, order tracking, coupons and refunds.',
      'Integrated Cashfree payments, wallet recharge and withdrawal, and a step-by-step KYC flow.',
      'Built a native vendor module for registration, listings, orders and wallet, replacing an external web flow.',
      'Added Google Maps and Places for address selection, shimmer loading states and in-app updates.',
      'Enabled R8/ProGuard for release builds and resolved Gradle and Kotlin version conflicts.',
    ],
    shots: [
      ['Listings and search', '/rentper/1st.png'],
      ['Rental plans', '/rentper/2nd.png'],
      ['Order placement', '/rentper/3rd.png'],
      ['KYC verification', '/rentper/4th.png'],
      ['Delivery tracking', '/rentper/5th.png'],
      ['Rental extension', '/rentper/6th.png'],
    ],
  },
]

const logoBox =
  'relative z-10 grid size-[104px] place-items-center rounded-[26px] border-2 border-ink bg-surface shadow-[7px_7px_0_var(--acc)] max-[520px]:size-[76px] max-[520px]:rounded-[20px] max-[520px]:shadow-[5px_5px_0_var(--acc)] after:absolute after:-inset-0.5 after:animate-sp-ring after:rounded-[inherit] after:border-2 after:border-[var(--acc)] after:content-[""]'

const CODE = [
  ['fun main() {', 'kt', 'top-[12%] left-[6%] md:top-[14%] md:left-[9%]', 1.1],
  ['void main() {', 'fl', 'top-[19%] right-[5%] md:top-[18%] md:right-[9%]', 1.25],
  ['@Composable', 'kt', 'bottom-[14%] left-[7%] md:bottom-[15%] md:left-[10%]', 1.4],
  ['StatelessWidget', 'fl', 'bottom-[21%] right-[5%] md:bottom-[18%] md:right-[10%]', 1.55],
  ['viewModelScope.launch {', 'kt', 'top-[4%] left-[38%] md:top-[7%] md:left-[42%]', 1.2],
  ['runApp(const MyApp())', 'fl', 'bottom-[6%] left-[36%] md:bottom-[8%] md:left-[42%]', 1.7],
  ['Retrofit.Builder()', 'kt', 'hidden min-[900px]:block top-[44%] left-[5%]', 1.35],
  ['ref.watch(provider)', 'fl', 'hidden min-[900px]:block top-[50%] right-[5%]', 1.5],
]

const TECH = [
  {
    name: 'Kotlin',
    animation: 'animate-sp-k [--acc:var(--kt)]',
    icon: (
      <svg viewBox="0 0 24 24" className="size-14 max-[520px]:size-11">
        <defs>
          <linearGradient id="kotlin-gradient" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#7F52FF" />
            <stop offset=".5" stopColor="#C811E1" />
            <stop offset="1" stopColor="#E54857" />
          </linearGradient>
        </defs>
        <path fill="url(#kotlin-gradient)" d="M24 24H0V0h24L12 12z" />
      </svg>
    ),
  },
  {
    name: 'Flutter',
    animation: 'animate-sp-f [--acc:var(--fl)]',
    icon: (
      <svg viewBox="0 0 24 24" className="size-14 max-[520px]:size-11">
        <path fill="#54C5F8" d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z" />
      </svg>
    ),
  },
  {
    name: 'Dart',
    animation: 'animate-sp-k [--acc:#13B9FD]',
    icon: <Image src="/rentper/dart.png" alt="" width={56} height={56} className="size-14 object-contain max-[520px]:size-11" />,
  },
  {
    name: 'Android',
    animation: 'animate-sp-f [--acc:#3DDC84]',
    icon: <Image src="/safsafaiwala/android-studio-icon.webp" alt="" width={56} height={56} className="size-14 rounded-xl object-contain max-[520px]:size-11" />,
  },
]

function Splash() {
  return (
    <div
      id="splash"
      aria-hidden="true"
      className="splash-bg fixed inset-0 z-[100] flex animate-sp-out flex-col items-center justify-center gap-7 overflow-hidden p-6 text-center before:absolute before:-left-[14vmax] before:-top-[14vmax] before:size-[46vmax] before:animate-drift-a before:rounded-full before:bg-kt before:opacity-45 before:blur-[70px] before:content-[''] after:absolute after:-bottom-[14vmax] after:-right-[14vmax] after:size-[46vmax] after:animate-drift-b after:rounded-full after:bg-fl after:opacity-45 after:blur-[70px] after:content-['']"
    >
      {CODE.map(([text, tone, pos, d]) => (
        <span
          key={text}
          style={{ '--d': `${d}s` }}
          className={cx(
            'absolute z-10 animate-code rounded-lg border-[1.5px] bg-surface px-2.5 py-1 font-mono text-[.85rem] font-semibold max-[520px]:text-xs [@media(max-height:560px)]:!hidden',
            tone === 'kt' ? 'border-kt text-kt' : 'border-fl text-fl',
            pos
          )}
        >
          {text}
        </span>
      ))}

      <div className="relative z-10 grid grid-cols-4 gap-5 max-[520px]:grid-cols-2 max-[520px]:gap-4">
        {TECH.map(({ name, animation, icon }) => (
          <div key={name} className={cx(logoBox, animation)}>
            {icon}
          </div>
        ))}
      </div>

      <div className="relative z-10 animate-sp-name bg-[linear-gradient(100deg,var(--ink)_38%,var(--kt)_48%,var(--fl)_58%,var(--ink)_68%)] bg-[length:260%_100%] bg-clip-text font-display text-[clamp(2rem,7vw,3.4rem)] font-extrabold leading-[1.1] tracking-[-.02em] text-transparent">
        Vaishnavi Jadhav
      </div>
      <div className="relative z-10 -mt-6 animate-sp-sub text-muted">Kotlin and Flutter mobile developer</div>
      <div className="relative z-10 h-[3px] w-[180px] overflow-hidden rounded-full bg-line after:block after:h-full after:origin-left after:animate-sp-bar after:bg-linear-to-r after:from-kt after:to-fl after:content-['']" />
      <div className="relative z-10 animate-sp-term rounded-[10px] border-[1.5px] border-ink bg-surface px-3.5 py-2 text-left font-mono text-[.9rem] font-semibold shadow-[4px_4px_0_var(--fl)]">
        <span className="inline-block w-0 animate-typing overflow-hidden whitespace-nowrap border-r-2 border-ink align-bottom">
          $ flutter run &amp;&amp; gradlew build
        </span>
        <span className="block animate-ok text-[#7BE0A4]">BUILD SUCCESSFUL</span>
      </div>
    </div>
  )
}

/* ---------- page ---------- */
const btn =
  'relative inline-block overflow-hidden rounded-full border-2 border-ink px-5 py-3 font-semibold no-underline transition duration-200 hover:-translate-y-0.5 active:scale-[.97]'
const h2 = cx('mb-8 font-display text-[clamp(1.8rem,4vw,2.5rem)] font-bold leading-[1.1] tracking-[-.02em]', RV)
const section = 'border-t border-line py-14'

export default function Portfolio() {
  const [sel, setSel] = useState(null)
  const barRef = useRef(null)

  const pick = (i, e) => {
    if (sel !== i) e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    setSel((p) => (p === i ? null : i))
  }
  useEffect(() => {
    // scroll reveal
    const els = document.querySelectorAll('[data-rv]')
    let io
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.setAttribute('data-in', 'true')
              io.unobserve(en.target)
            }
          }),
        { threshold: 0.12 }
      )
      els.forEach((el) => io.observe(el))
    } else {
      els.forEach((el) => el.setAttribute('data-in', 'true'))
    }

    // click ripple
    const onClick = (e) => {
      const b = e.target.closest('[data-ripple]')
      if (!b) return
      const rc = b.getBoundingClientRect()
      const z = Math.max(rc.width, rc.height) * 2
      const p = document.createElement('span')
      p.className = 'rip'
      p.style.cssText = `width:${z}px;height:${z}px;left:${e.clientX - rc.left - z / 2}px;top:${e.clientY - rc.top - z / 2}px`
      b.appendChild(p)
      setTimeout(() => p.remove(), 700)
    }
    document.addEventListener('click', onClick)

    // scroll progress bar
    let tick = false
    const prog = () => {
      tick = false
      const h = document.documentElement.scrollHeight - window.innerHeight
      barRef.current?.style.setProperty('--p', h > 0 ? Math.min(1, window.scrollY / h) : 0)
    }
    const onScroll = () => {
      if (!tick) {
        tick = true
        requestAnimationFrame(prog)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    prog()

    return () => {
      io?.disconnect()
      document.removeEventListener('click', onClick)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      <Splash />
      <GalaxyBackground />

      <div className="relative z-10 mx-auto max-w-[1040px] px-6">
        <header className="flex flex-wrap items-center justify-between gap-y-3 py-6">
          <div className="flex flex-wrap items-center gap-3">
            <a href="#top" className="font-display text-[1.15rem] font-extrabold no-underline">
              Vaishnavi Jadhav
            </a>
            <a
              href="/Vaishnavi_Jadhav_Resume.pdf"
              download="Vaishnavi_Jadhav_Resume.pdf"
              className="rounded-full border-2 border-ink bg-kt px-3 py-0.5 text-[.85rem] font-semibold text-[#2B1033] no-underline"
            >
              Download Resume
            </a>
          </div>
          <nav aria-label="Main">
            {[['#work', 'Work'], ['#skills', 'Skills'], ['#contact', 'Contact']].map(([h, t]) => (
              <a key={h} href={h} className="ml-5 font-medium text-muted no-underline hover:text-ink max-md:ml-4">
                {t}
              </a>
            ))}
          </nav>
        </header>

        <main id="top">
          {/* hero */}
          <div className="hero-bg mb-12 grid items-center gap-12 rounded-[28px] border-[1.5px] border-ink bg-surface px-10 py-14 max-md:px-6 max-md:pt-6 md:grid-cols-[1.1fr_.9fr]">
            <div>
              <div className="mb-5 inline-flex animate-hero-pill items-center gap-2.5 rounded-full border-[1.5px] border-ink bg-surface px-4 py-1.5 text-[.9rem] font-semibold">
                <span className="relative size-[9px] rounded-full bg-[#1FA463] after:absolute after:inset-0 after:animate-dot after:rounded-full after:bg-[#1FA463] after:content-['']" />
                2 apps live on Google Play
              </div>
              <h1 className="mb-5 animate-hero-h1 font-display text-[clamp(2.6rem,6.5vw,4.6rem)] font-extrabold leading-none tracking-[-.03em]">
                I build mobile apps that people actually install.
              </h1>
              <p className="mb-7 max-w-[34rem] animate-hero-lead text-[1.2rem] text-muted">
                Mobile app developer in Pune. I write native Android in Kotlin and cross-platform apps in Flutter, and I have two apps live on Google Play.
              </p>
              <p className="mb-7 animate-hero-role font-display text-[1.4rem] font-bold leading-[1.6]">
                Shipping{' '}
                <span className="inline-block h-[1.6em] overflow-hidden align-bottom">
                  {['Android', 'Flutter', 'Android'].map((w, i) => (
                    <b key={i} className={cx('block h-[1.6em] animate-swap', i === 1 ? 'text-fl' : 'text-kt')}>
                      {w}
                    </b>
                  ))}
                </span>{' '}
                apps
              </p>
              <div className="flex animate-hero-btns flex-wrap gap-3">
                <a href="#work" data-ripple className={cx(btn, 'bg-kt text-[#2B1033] [&_.rip]:bg-ink')}>
                  See my apps
                </a>
                <a href="mailto:vaishnavijadhav34.vj@gmail.com" data-ripple className={cx(btn, 'hover:bg-ink hover:text-bg')}>
                  Email me
                </a>
              </div>
            </div>

            <div className="relative flex items-center justify-center gap-6" aria-label="My apps on Google Play">
              <Phone
                as="a"
                tone="kt"
                href={PLAY.safsaf}
                target="_blank"
                rel="noopener"
                data-ripple
                aria-label="Safsafaiwala Partner on Google Play"
                className="w-[176px] -rotate-[4deg] animate-phone-a transition-[rotate,scale,box-shadow] duration-500 hover:rotate-0 hover:shadow-[10px_10px_0_var(--acc)] hover:[animation-play-state:running,paused] active:scale-95"
              >
                <div className="flex items-center gap-2">
                  <Image src="/safsafaiwala/logo.webp" alt="" width={28} height={28} className="size-7 object-contain" />
                  <Ln t />
                </div>
                <Hd h={38} />
                <Item />
                <Item />
                <Item />
              </Phone>
              <Phone
                as="a"
                tone="fl"
                href={PLAY.rentper}
                target="_blank"
                rel="noopener"
                data-ripple
                aria-label="Rentper on Google Play"
                className="mt-10 w-[176px] rotate-[4deg] animate-phone-b transition-[rotate,scale,box-shadow] duration-500 hover:rotate-0 hover:shadow-[10px_10px_0_var(--acc)] hover:[animation-play-state:running,paused] active:scale-95"
              >
                <div className="flex items-center gap-2">
                  <Image src="/rentper/app_logo.png" alt="" width={28} height={28} className="size-7 rounded-md object-contain" />
                  <Ln t />
                </div>
                <Listings />
              </Phone>
            </div>
          </div>

          {/* apps */}
          <section id="work" className={section}>
            <h2 data-rv className={h2}>
              Apps on Google Play
            </h2>
            {projects.map((p, pi) => {
              const offset = projects.slice(0, pi).reduce((total, project) => total + project.shots.length, 0)
              const has = sel !== null && sel >= offset && sel < offset + p.shots.length
              return (
                <article
                  key={p.name}
                  data-rv
                  className={cx(
                    'group/p grid gap-10 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[.8fr_1.2fr]',
                    RV
                  )}
                >
                  <div>
                    <span className={cx('mb-3.5 inline-block rounded-full px-3 py-0.5 text-[.9rem] font-semibold text-[#2B1033]', p.tone === 'kt' ? 'bg-kt' : 'bg-fl')}>
                      {p.tag}
                    </span>
                    <h3 className="mb-2 font-display text-[1.6rem] font-bold leading-[1.15]">{p.name}</h3>
                    <p className="mb-4 mt-2 text-muted">{p.desc}</p>
                    <ul className="mt-4 flex list-none flex-wrap gap-1.5 p-0">
                      {p.chips.map((c) => (
                        <li key={c} className="rounded-lg border border-line bg-surface px-2.5 py-0.5 text-[.85rem] transition duration-200 hover:-translate-y-[3px] hover:border-ink">
                          {c}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener"
                      className="mt-5 inline-block bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-[position:0_100%] bg-no-repeat font-semibold transition-[background-size] duration-300 hover:bg-[length:100%_2px]"
                    >
                      View on Google Play
                    </a>
                  </div>
                  <ul className="list-disc pl-5 [&>li]:mb-2">
                    {p.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>

                  <div className="col-span-full flex snap-x snap-proximity gap-6 overflow-x-auto px-5 pb-7 pt-5">
                    {p.shots.map(([cap, src], si) => {
                      const id = offset + si
                      const on = sel === id
                      return (
                        <figure key={cap} className="m-0">
                          <button
                            type="button"
                            aria-pressed={on}
                            title="Tap to preview"
                            data-sel={on}
                            onClick={(e) => pick(id, e)}
                            style={{ transitionDelay: `${si * 110 + 200}ms` }}
                            className={cx(
                              'group flex shrink-0 cursor-pointer snap-center flex-col items-center rounded-[20px] border-0 bg-transparent p-0 text-center opacity-0 translate-y-6 transition-[opacity,translate] duration-[600ms] group-data-[in=true]/p:translate-y-0',
                              has && !on ? 'group-data-[in=true]/p:opacity-45' : 'group-data-[in=true]/p:opacity-100'
                            )}
                          >
                            <span
                              className={cx(
                                'relative block overflow-hidden rounded-[20px] border-2 border-ink bg-surface shadow-[6px_6px_0_var(--acc)] transition-[transform,box-shadow] duration-[350ms] group-hover:-translate-y-1.5 group-data-[sel=true]:-translate-y-2.5 group-data-[sel=true]:scale-[1.04] group-data-[sel=true]:shadow-[11px_11px_0_var(--acc)]',
                                p.tone === 'kt' ? 'aspect-[9/18.5] w-[150px] [--acc:var(--kt)]' : 'aspect-[1480/1600] w-[220px] [--acc:var(--fl)]'
                              )}
                            >
                              <Image src={src} alt={cap} fill sizes={p.tone === 'kt' ? '150px' : '220px'} className="object-contain" />
                            </span>
                            <span className="mt-3 text-[.9rem] text-muted group-data-[sel=true]:font-semibold group-data-[sel=true]:text-ink">
                              {cap}
                            </span>
                          </button>
                        </figure>
                      )
                    })}
                  </div>
                </article>
              )
            })}
          </section>

          {/* skills */}
          <section id="skills" className={section}>
            <h2 data-rv className={h2}>
              What I work with
            </h2>
            <div data-rv className={cx('grid gap-10 md:grid-cols-2', RV)}>
              <div>
                <h3 className="mb-2.5 font-display text-xl font-bold text-kt">Native Android</h3>
                <p className="text-muted">
                  Kotlin, Java, Jetpack Compose, Android Jetpack, MVVM, Material Design, Room, Retrofit, OkHttp, Firebase (Auth, FCM, Firestore, Realtime Database), Google Places API.
                </p>
              </div>
              <div>
                <h3 className="mb-2.5 font-display text-xl font-bold text-fl">Flutter</h3>
                <p className="text-muted">Dart, Riverpod, GoRouter, Dio, Google Maps API, Cashfree payments, REST API clients with cookie authentication.</p>
              </div>
            </div>
            <p className="mt-8 text-muted">
              Tools: Android Studio, Gradle, Git and GitHub, Postman, Agile/Scrum. Currently learning Kotlin Coroutines and Flow, Hilt, WorkManager, testing with JUnit and Mockito, and CI/CD.
            </p>
          </section>

          {/* experience */}
          <section id="experience" className={section}>
            <h2 data-rv className={h2}>
              Experience and education
            </h2>
            {[
              ['Mobile Application Developer', 'March 2025 to present', 'Codiastic Soft Pvt. Ltd., Pune. Started as an intern and was promoted to developer. Works in Agile sprints with Git-based code reviews.'],
              ['MCA', '2023 to 2025', 'Master of Computer Applications, CGPA 7.46.'],
              ['BBA (Computer Applications)', '2020 to 2023', 'CGPA 9.16.'],
            ].map(([t, d, text]) => (
              <div key={t} data-rv className={cx('mb-7 last:mb-0', RV)}>
                <div className="flex flex-wrap justify-between gap-4">
                  <h3 className="font-display text-xl font-bold">{t}</h3>
                  <span className="text-muted">{d}</span>
                </div>
                <p className="mt-1 text-muted">{text}</p>
              </div>
            ))}
          </section>

          {/* contact */}
          <section id="contact" className={section}>
            <h2 data-rv className={h2}>
              Let’s talk
            </h2>
            <p className="-mt-4 mb-4 text-muted">Open to Android and Flutter roles and freelance projects.</p>
            {[
              ['mailto:vaishnavijadhav34.vj@gmail.com', 'vaishnavijadhav34.vj@gmail.com'],
              ['https://github.com/vaishjadhav03', 'github.com/vaishjadhav03'],
              ['https://linkedin.com/in/vaishnavi-jadhav-2a4a1b206', 'LinkedIn'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                data-rv
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                className={cx('block break-words font-display text-[clamp(1.4rem,4vw,2.2rem)] font-bold leading-[1.3] no-underline hover:translate-x-3 hover:text-kt', RV)}
              >
                {label}
              </a>
            ))}
          </section>
        </main>

        <footer className="pb-12 pt-8 text-[.9rem] text-muted">© 2026 Vaishnavi Jadhav. Pune, India.</footer>
      </div>

      <div
        ref={barRef}
        aria-hidden="true"
        className="fixed left-0 top-[env(safe-area-inset-top,0px)] z-20 h-[3px] w-full origin-left bg-linear-to-r from-kt to-fl [transform:scaleX(var(--p,0))]"
      />
    </>
  )
}
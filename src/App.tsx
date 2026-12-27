import { useState } from 'react'

const icons = {
  phone: <path d="M5 3h4l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  diagonal: <path d="M5 19 19 5M8 5h11v11"/>,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/></>,
  car: <><path d="m4 11 2-6h12l2 6M3 17v2m18-2v2M3 17h18v-5l-2-2H5l-2 2v5ZM6 14h2m8 0h2"/></>,
  oil: <><path d="M9 8V4h5v4m-9 4-3-3h5m5-1H8L4 13l3 4h8l6-7-5 1-2-3h-2Z"/><path d="M21 15c0 1-2 2.7-2 4a2 2 0 1 0 4 0c0-1.3-2-3-2-4Z"/></>,
  diagnostics: <><rect x="4" y="4" width="16" height="14" rx="2"/><path d="M7 11h2l2-4 2 7 2-3h2m-5 7v3m-4 0h8"/></>,
  brakes: <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="m17 3 4 4-3 3-4-4 3-3ZM7 12h.01M12 17h.01M17 12h.01M12 7h.01"/></>,
  battery: <><path d="M6 6V4h3v2m6 0V4h3v2"/><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M6 12h5m-2.5-2.5v5m6.5-2.5h3"/></>,
  electrical: <path d="m13 2-8 12h6l-1 8 9-12h-7l1-8Z"/>,
  suspension: <><path d="m6 18 2 2 3-3m2-10 3-3 4 4-3 3M6 6l12 12M6 14l8-8m-6 10 8-8m-6 10 8-8M8 4 4 8m16 8-4 4"/></>,
  transmission: <><path d="M6 5v14m6-14v14m6-14v7H6"/><circle cx="6" cy="4" r="1"/><circle cx="12" cy="4" r="1"/><circle cx="18" cy="4" r="1"/><circle cx="6" cy="20" r="1"/><circle cx="12" cy="20" r="1"/></>,
  filter: <><path d="m7 4-4 16h14l4-16H7Zm3 3L7 17m7-10-3 10m7-10-3 10"/></>,
  star: <path d="m12 2 3 6 7 .9-5 4.9 1.2 7L12 17.5 5.8 21 7 13.8 2 9l7-.9 3-6Z" fill="currentColor" stroke="none"/>,
  menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
}

type IconName = keyof typeof icons
const services: { icon: IconName; title: string; copy: string }[] = [
  { icon: 'oil', title: 'Oil Changes', copy: 'Routine oil changes to keep your engine running smoothly.' },
  { icon: 'diagnostics', title: 'Engine Diagnostics', copy: 'Find out what’s behind a warning light or a change in performance.' },
  { icon: 'brakes', title: 'Brake Repairs', copy: 'Inspections and repairs for worn, noisy, or poorly performing brakes.' },
  { icon: 'battery', title: 'Battery Service', copy: 'Battery testing and replacement when your vehicle won’t start reliably.' },
  { icon: 'electrical', title: 'Auto Electrical', copy: 'Fault finding and repairs for vehicle electrical issues.' },
  { icon: 'suspension', title: 'Steering & Suspension', copy: 'Checks and repairs for uneven handling, noise, or a rough ride.' },
  { icon: 'transmission', title: 'Transmission', copy: 'Diagnosis and repair for shifting problems and transmission faults.' },
  { icon: 'filter', title: 'Air & Cabin Filters', copy: 'Replace worn filters to keep clean air flowing to the engine and cabin.' },
]

const phone = '011 440 7952'
const call = 'tel:+27114407952'
const address = '55 2nd Ave, Kew, Johannesburg, 2090'
const place = `Ilan Motors cc, ${address}`
const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`
const listing = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`

const links = [['Home', '#home'], ['Services', '#services'], ['Our Workshop', '#workshop'], ['Contact', '#contact']]
const highlights: { icon: IconName; title: string; note: string; href: string }[] = [
  { icon: 'car', title: 'All vehicle makes', note: 'Servicing and mechanical repairs', href: '#services' },
  { icon: 'pin', title: 'Based in Kew', note: '55 2nd Avenue, Johannesburg', href: directions },
  { icon: 'star', title: 'Customer reviews', note: 'Read the reviews on Google', href: listing },
]
const photos = [
  { file: 'ilan-workshop', alt: 'The Ilan Motors workshop floor with several cars on lifts', caption: 'Inside the workshop' },
  { file: 'ilan-exterior', alt: 'The white Ilan Motors building and its entrance signage', caption: 'Find us on 2nd Avenue' },
  { file: 'ilan-service', alt: 'A silver convertible inside the Ilan Motors workshop', caption: 'On the workshop floor' },
]

const container = 'mx-auto w-full max-w-[1392px] px-5 sm:px-9 lg:px-14'
const eyebrow = 'inline-flex items-center gap-3 text-sm font-bold tracking-[0.16em] uppercase'
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm px-5 text-sm font-bold transition-colors'
const primary = `${button} bg-signal text-ink hover:bg-[#ff896f]`
const sectionTitle = 'font-display text-[clamp(3rem,5vw,4.75rem)] leading-[0.97] font-bold uppercase'

function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
}

function Stripe() {
  return <span aria-hidden="true" className="inline-flex shrink-0 gap-[3px] pl-0.5"><span className="h-3 w-[4px] -skew-x-[23deg] bg-current"/><span className="h-3 w-[4px] -skew-x-[23deg] bg-current"/></span>
}

function Brand() {
  return <a href="#home" className="inline-flex min-h-12 items-center gap-2.5 text-white" aria-label="Ilan Motors CC home">
    <svg className="h-9 w-10 shrink-0 text-signal" aria-hidden="true" viewBox="0 0 44 36" fill="none"><path fill="currentColor" d="M1 2h9l10 16-10 16H1l10-16L1 2Z"/><path fill="currentColor" d="M15 2h9l10 16-10 16h-9l10-16L15 2Z"/><path fill="currentColor" opacity=".45" d="M29 2h5l10 16-10 16h-5l10-16L29 2Z"/></svg>
    <span className="font-display text-[29px] leading-none font-bold tracking-[0.025em] italic uppercase">Ilan Motors <small className="text-sm not-italic text-signal">CC</small></span>
  </a>
}

function Photo({ file, alt, className, eager = false }: { file: string; alt: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role={alt ? 'img' : undefined} aria-label={alt ? `${alt}. Photo unavailable.` : undefined} className={`grid place-items-center bg-[#292a29] text-white ${className}`}>{alt && <span className="rounded bg-ink px-3 py-2 text-sm">Photo unavailable</span>}</div>
    : <img src={`/images/${file}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} className={`object-cover ${className}`} onError={() => setFailed(true)}/>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div id="home">
      <a href="#main" className="sr-only z-30 bg-paper px-4 py-3 focus:not-sr-only focus:absolute focus:top-2 focus:left-2">Skip to content</a>
      <header className="relative z-10 border-b border-white/15 bg-[#141515] text-white">
        <div className={`${container} flex min-h-[78px] items-center justify-between gap-5`}>
          <Brand/>
          <nav className="hidden items-center gap-7 md:flex lg:gap-9" aria-label="Main navigation">
            {links.map(([label, href]) => <a href={href} key={href} className="flex min-h-11 items-center text-sm font-semibold hover:text-signal">{label}</a>)}
          </nav>
          <a href={call} className={`${button} hidden border border-[#585958] hover:border-signal hover:text-signal md:inline-flex`}><Icon name="phone" className="size-[17px] text-signal"/>{phone}</a>
          <button type="button" className="grid size-11 place-items-center rounded-sm border border-white/35 md:hidden" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'}/></button>
        </div>
        <nav id="mobile-menu" aria-label="Mobile navigation" hidden={!menuOpen} className="absolute inset-x-0 top-full border-t border-white/15 bg-ink px-5 py-3 shadow-lg md:hidden">
          {links.map(([label, href]) => <a href={href} key={href} className="flex min-h-11 items-center px-2 text-sm font-semibold hover:text-signal" onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
      </header>

      <main id="main">
        <section className="relative isolate overflow-hidden bg-ink text-white" aria-labelledby="hero-title">
          <Photo file="ilan-hero" alt="" className="absolute inset-0 -z-20 h-full w-full object-[64%_55%] lg:object-[center_55%]" eager/>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,16,16,.93),rgba(15,16,16,.83)_42%,rgba(15,16,16,.22)_100%)] lg:bg-[linear-gradient(90deg,rgba(15,16,16,.98),rgba(15,16,16,.84)_28%,rgba(15,16,16,.18)_70%,transparent)]"/>
          <div className={`${container} flex min-h-[530px] flex-col justify-center py-14 lg:min-h-[550px]`}>
            <p className={`${eyebrow} mb-5 text-signal`}><Stripe/> Independent auto workshop</p>
            <h1 id="hero-title" className="font-display text-[clamp(3.4rem,7vw,7.25rem)] leading-[0.88] font-bold tracking-[-0.018em] uppercase">Back on<br/>the <span className="text-signal">road.</span></h1>
            <p className="mt-6 max-w-[390px] text-base leading-relaxed text-[#e5e3e0] sm:text-lg">Vehicle servicing, diagnostics and repairs for all makes in Kew, Johannesburg.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={call} className={primary}><Icon name="phone" className="size-[17px]"/> Call the workshop</a>
              <a href="#services" className={`${button} border border-white/55 bg-[#171818]/55 hover:bg-white hover:text-ink`}>Explore services <Icon name="arrow" className="size-[17px]"/></a>
            </div>
          </div>
          <div className="absolute right-8 bottom-6 hidden items-center gap-3 text-sm font-bold tracking-[0.13em] text-white uppercase lg:flex"><span className="h-px w-8 bg-signal"/><span className="bg-ink/80 px-2 py-1">Kew · Johannesburg</span></div>
        </section>

        <div className="border-y border-line bg-[#eeede7]">
          <div className={`${container} grid sm:grid-cols-3 sm:divide-x sm:divide-line`}>
            {highlights.map(({ icon, title, note, href }, i) => <a key={title} href={href} className={`flex min-h-[82px] items-center gap-3 py-3 hover:text-stamp ${i !== 0 ? 'border-t border-line sm:border-t-0 sm:pl-5 lg:pl-9' : ''}`}>
              <span className="grid size-10 shrink-0 place-items-center rounded-sm border border-line bg-paper text-stamp"><Icon name={icon} className="size-[22px]"/></span>
              <span><strong className="block text-base">{title}</strong><span className="block text-sm text-[#514f4b]">{note}</span></span>
            </a>)}
          </div>
        </div>

        <section id="services" aria-labelledby="services-title" className={`${container} scroll-mt-6 py-14 sm:py-16`}>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
            <div><p className={`${eyebrow} mb-2.5 text-stamp`}><Stripe/> What we do</p><h2 id="services-title" className={sectionTitle}>Workshop services</h2></div>
            <p className="max-w-[335px] text-base leading-relaxed text-[#514f4b]">From routine maintenance to fault finding, here’s what we can help with.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => <article key={service.title} className="rounded-sm border border-line bg-[#fcfbf8] p-5 lg:p-6">
              <div className="mb-4 flex items-center justify-between"><span className="grid size-11 place-items-center rounded-sm bg-[#f6e6e0] text-stamp"><Icon name={service.icon} className="size-6"/></span><span aria-hidden="true" className="font-mono text-sm text-[#615b55]">{String(index + 1).padStart(2, '0')}</span></div>
              <h3 className="font-display text-[27px] leading-tight font-bold uppercase">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#514f4b]">{service.copy}</p>
            </article>)}
          </div>
        </section>

        <section id="workshop" aria-labelledby="workshop-title" className="scroll-mt-6 bg-[#1d1e1e] text-white">
          <div className={`${container} py-14 sm:py-16`}>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <div><p className={`${eyebrow} mb-2.5 text-signal`}><Stripe/> Ilan Motors CC</p><h2 id="workshop-title" className={sectionTitle}>Inside the workshop</h2></div>
              <p className="max-w-[335px] text-base leading-relaxed text-[#dfddd8]">A look at our Kew workshop, from the front entrance to the service bays.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {photos.map(photo => <figure key={photo.file} className="overflow-hidden rounded-sm border border-white/20"><Photo file={photo.file} alt={photo.alt} className="block aspect-[4/3] w-full"/><figcaption className="px-4 py-3 text-sm font-semibold">{photo.caption}</figcaption></figure>)}
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className={`${container} scroll-mt-6 py-14 sm:py-16`}>
          <div className="grid gap-8 rounded-sm border border-line bg-[#eeede7] p-6 sm:p-10 lg:grid-cols-[1.25fr_1fr] lg:p-12">
            <div><p className={`${eyebrow} mb-2.5 text-stamp`}><Stripe/> Visit or call</p><h2 id="contact-title" className={sectionTitle}>Talk to the workshop</h2><p className="mt-4 max-w-lg text-base leading-relaxed text-[#514f4b]">Call to discuss what your car needs and arrange a time to bring it in.</p></div>
            <div className="flex flex-col justify-center gap-3">
              <a href={call} className="flex min-h-14 items-center gap-3 rounded-sm bg-ink p-3 font-bold text-white hover:bg-[#373737]"><Icon name="phone" className="size-5 shrink-0 text-signal"/>{phone}<Icon name="arrow" className="ml-auto size-5 shrink-0"/></a>
              <a href={directions} className="flex min-h-14 items-center gap-3 rounded-sm border border-line bg-paper p-3 hover:border-stamp"><Icon name="pin" className="size-5 shrink-0 text-stamp"/><span><strong className="block text-sm">Get directions</strong><span className="block text-sm text-[#514f4b]">{address}</span></span><Icon name="diagonal" className="ml-auto size-5 shrink-0"/></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#141515] text-white"><div className={`${container} flex flex-wrap items-center justify-between gap-3 py-5`}><Brand/><p className="text-sm text-[#dfddd8]">Vehicle servicing &amp; repairs · Kew, Johannesburg</p><a href="#home" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-signal">Back to top <Icon name="diagonal" className="size-4"/></a></div></footer>
    </div>
  )
}

import { useRef, useState } from 'react'

const guides = [
  { name: 'Kyoto', country: 'Japan', region: 'Asia', image: 'kyoto', alt: 'A historic pagoda above a quiet Kyoto lane', intro: 'Quiet lanes, temple gardens, and the ritual of slowing down.', tips: ['Start in Higashiyama before the shops open and walk the stone lanes toward Kiyomizu-dera.', 'Spend an unhurried afternoon along the Philosopher’s Path and stop for tea nearby.', 'Explore the small riverside streets around the Kamo River at dusk.'], season: 'Spring or late autumn', days: '4–5 days' },
  { name: 'Madeira', country: 'Portugal', region: 'Europe', image: 'madeira', alt: 'Green mountain cliffs overlooking the Atlantic in Madeira', intro: 'Ocean cliffs, cloud forests, and trails that reward the early riser.', tips: ['Walk the coastal trail at Ponta de São Lourenço and give yourself time for the viewpoints.', 'Choose an open levada trail in the laurel forest; check trail notices before leaving.', 'Set aside a morning for Funchal’s old town and a long lunch by the water.'], season: 'April to June', days: '5–7 days' },
  { name: 'Marrakech', country: 'Morocco', region: 'Africa', image: 'marrakech', alt: 'A terracotta courtyard and ornamental arch in Marrakech', intro: 'Earth-toned courtyards, lively souks, and afternoons on the rooftop.', tips: ['Get oriented with an early walk through the medina and pause for mint tea.', 'Visit the Bahia Palace and take time to notice the carved wood and painted ceilings.', 'End the day on a rooftop terrace as the city cools down.'], season: 'March to May', days: '3–4 days' },
]

const feature = { name: 'The Dolomites', country: 'Italy', region: 'Europe', image: 'dolomites', alt: 'Jagged Dolomite peaks above green meadows and drifting clouds', intro: 'A slower kind of adventure in Italy’s most dramatic mountains.', tips: ['Start in Val Gardena and spend your first day walking the broad meadows of Alpe di Siusi.', 'Head for Seceda on a clear morning and leave room in your plans for changing mountain weather.', 'Make time for a rifugio lunch and an evening stroll through Ortisei.'], season: 'June to September', days: '5–7 days' }

const regions = ['All places', 'Europe', 'Asia', 'Africa']
type Guide = typeof feature

function Icon({ name, className = 'size-5' }: { name: 'compass' | 'arrow' | 'diagonal' | 'pin' | 'close' | 'menu'; className?: string }) {
  const paths = {
    compass: <><path d="M12 1.5v3m0 15v3M1.5 12h3m15 0h3"/><circle cx="12" cy="12" r="7.5"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" fill="currentColor" strokeWidth="1"/></>,
    arrow: <path d="M3.5 12h16m-6-6 6 6-6 6"/>,
    diagonal: <path d="M6 18 18 6M8 6h10v10"/>,
    pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    menu: <path d="M4 8h16M4 16h16"/>,
  }
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Photo({ guide, className = '' }: { guide: Guide; className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={`Photo unavailable: ${guide.alt}`} className={`grid place-items-center bg-[#384639] text-white ${className}`}><span className="rounded bg-pine px-3 py-2 text-sm">Photo unavailable</span></div>
    : <img className={`object-cover ${className}`} src={`/images/${guide.image}.webp`} alt={guide.alt} onError={() => setFailed(true)} />
}

const action = 'inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-5 text-sm font-bold transition-colors'
const eyebrow = 'flex items-center gap-2.5 text-sm font-bold tracking-[0.18em] uppercase'
const nav = [{ label: 'Destinations', href: '#destinations' }, { label: 'Field Notes', href: '#field-notes' }, { label: 'About', href: '#about' }]

function Brand() {
  return <a href="#top" className="inline-flex min-h-11 items-center gap-2.5" aria-label="Roam Journal home"><Icon name="compass" className="size-8 text-rust"/><span className="font-editorial text-[27px] leading-none font-bold tracking-[-0.065em]">Roam Journal<span className="text-rust">.</span></span></a>
}

function App() {
  const [region, setRegion] = useState(regions[0])
  const [menuOpen, setMenuOpen] = useState(false)
  const [selected, setSelected] = useState<Guide>(feature)
  const dialog = useRef<HTMLDialogElement>(null)
  const visibleGuides = region === 'All places' ? guides : guides.filter(guide => guide.region === region)

  function openGuide(guide: Guide) {
    setSelected(guide)
    dialog.current?.showModal()
  }

  return (
    <div id="top">
      <header className="relative z-10 mx-auto flex min-h-[80px] max-w-[1600px] items-center justify-between px-5 sm:px-9 lg:grid lg:grid-cols-3 lg:px-12">
        <div><Brand /></div>
        <nav aria-label="Main navigation" className="hidden items-center justify-center gap-8 md:flex lg:gap-10">
          {nav.map(item => <a key={item.href} className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-semibold hover:text-rust" href={item.href}>{item.label}</a>)}
        </nav>
        <div className="hidden justify-end md:flex"><a href="#destinations" className={`${action} border border-pine hover:bg-pine hover:text-white`}>Start exploring <Icon name="diagonal" className="size-4"/></a></div>
        <button type="button" className="grid size-11 place-items-center rounded-full border border-line md:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'}/></button>
        {menuOpen && <nav id="mobile-nav" aria-label="Mobile navigation" className="absolute top-full right-5 left-5 grid rounded-xl border border-line bg-paper p-3 shadow-lg md:hidden">
          {nav.map(item => <a key={item.href} className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold hover:bg-white" href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        </nav>}
      </header>

      <main className="mx-auto max-w-[1600px] px-5 sm:px-9 lg:px-12">
        <section aria-labelledby="hero-title" className="relative isolate flex min-h-[530px] items-center overflow-hidden rounded-[14px] bg-pine text-white sm:min-h-[545px] lg:min-h-[560px]">
          <Photo guide={feature} className="absolute inset-0 -z-20 h-full w-full object-[61%_49%]"/>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(14,26,24,.88),rgba(14,26,24,.68)_35%,rgba(14,26,24,.13)_76%),linear-gradient(0deg,rgba(14,26,24,.56),transparent_32%)]" />
          <div className="w-full px-6 pt-4 pb-16 sm:px-12 lg:px-[5.2%]">
            <p className={`${eyebrow} mb-5 text-[#ffe2ca]`}><span className="h-px w-7 bg-[#f2ac82]"/> A travel journal</p>
            <h1 id="hero-title" className="font-editorial text-[clamp(3.2rem,7vw,7rem)] leading-[0.99] font-medium tracking-[-0.06em]">Go somewhere<br/><em className="font-medium text-[#ffe0bd]">worth getting lost.</em></h1>
            <p className="mt-6 max-w-[375px] text-base leading-relaxed text-[#fff9ef] sm:text-lg">Thoughtful guides and field notes for travelers who like to take the long way.</p>
            <button type="button" onClick={() => openGuide(feature)} className={`${action} mt-7 bg-[#f4bd98] text-[#29251f] hover:bg-[#ffdbbd]`}>Discover the Dolomites <Icon name="arrow" className="size-4"/></button>
          </div>
          <div className="absolute right-5 bottom-5 flex items-center gap-2 rounded-full border border-white/35 bg-[#1e2a23]/85 px-3 py-2 text-sm font-medium sm:right-7 sm:bottom-7"><Icon name="pin" className="size-4 text-[#f4bd98]"/> Dolomites, Italy</div>
        </section>

        <section id="destinations" aria-labelledby="destination-title" className="scroll-mt-6 pt-14 pb-16 sm:pt-[62px] sm:pb-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div>
              <p className={`${eyebrow} mb-2 text-rust`}><span className="size-1.5 rounded-full bg-rust"/> The destination edit</p>
              <h2 id="destination-title" className="font-editorial text-[clamp(2.35rem,4.3vw,4.2rem)] leading-[1.12] font-medium tracking-[-0.045em]">Find your next elsewhere.</h2>
            </div>
            <div role="group" aria-label="Filter destinations by region" className="flex flex-wrap gap-2">
              {regions.map(item => <button type="button" key={item} aria-pressed={region === item} onClick={() => setRegion(item)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${region === item ? 'border-pine bg-pine text-white' : 'border-line hover:border-pine hover:bg-white'}`}>{item}</button>)}
            </div>
          </div>
          <p className="sr-only" role="status">{visibleGuides.length} {visibleGuides.length === 1 ? 'destination' : 'destinations'} shown.</p>
          <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {visibleGuides.map(guide => (
              <article key={guide.name} className="group relative">
                <div className="relative isolate aspect-[1.45] overflow-hidden rounded-[11px] bg-pine">
                  <Photo guide={guide} className="h-full w-full object-[50%_32%] transition-transform duration-500 group-hover:scale-[1.04]"/>
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-paper px-3 py-1.5 text-xs font-bold tracking-[0.08em] uppercase">{guide.country}</span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3">
                  <h3 className="font-editorial text-[32px] leading-tight tracking-tight"><button type="button" className="min-h-11 text-left after:absolute after:inset-0 after:rounded-[11px] focus-visible:after:outline-2 focus-visible:after:outline-offset-4" onClick={() => openGuide(guide)}>{guide.name}<span className="sr-only"> travel guide</span></button></h3>
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:bg-pine group-hover:text-white"><Icon name="diagonal" className="size-4"/></span>
                </div>
                <p className="mt-1 text-base leading-relaxed text-[#4b554b]">{guide.intro}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="field-notes" aria-labelledby="notes-title" className="grid scroll-mt-6 gap-8 rounded-[14px] border border-line bg-[#eceee4] p-6 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:p-14">
          <div>
            <p className={`${eyebrow} mb-3 text-rust`}><span className="size-1.5 rounded-full bg-rust"/> Field notes</p>
            <h2 id="notes-title" className="font-editorial text-4xl font-medium tracking-tight sm:text-5xl">The art of going slow.</h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4b554b]">A few practical reminders for getting to know a place instead of just passing through it.</p>
          </div>
          <div className="divide-y divide-[#c8cec3] border-y border-[#c8cec3]">
            {[
              ['Leave a day unplanned', 'Pick one anchor for the day, then let the rest happen around it. A cafe, a park, or an unexpected conversation can be as memorable as a landmark.'],
              ['Take the train when you can', 'Build the journey into the trip. A window seat and a little extra time can show you more than another stop on the itinerary.'],
              ['Learn a few local words', 'Start with hello, please, and thank you. Listening for how people use them is an easy way to begin paying attention.'],
            ].map(([title, text]) => <details key={title} className="group"><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:content-none">{title}<span aria-hidden="true" className="text-xl font-normal group-open:hidden">+</span><span aria-hidden="true" className="hidden text-xl font-normal group-open:inline">−</span></summary><p className="max-w-prose pb-4 leading-relaxed text-[#4b554b]">{text}</p></details>)}
          </div>
        </section>
      </main>

      <footer id="about" className="mx-auto mt-16 max-w-[1600px] scroll-mt-6 px-5 sm:px-9 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line py-7">
          <div><Brand/><p className="mt-1 max-w-md text-sm leading-relaxed text-[#4b554b]">An independent collection of travel guides for curious people with time to wander.</p></div>
          <a href="#top" className={`${action} border border-line hover:border-pine`}>Back to top <Icon name="diagonal" className="size-4"/></a>
        </div>
      </footer>

      <dialog ref={dialog} aria-labelledby="guide-title" className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl bg-paper text-pine backdrop:bg-[#172019]/75" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
        <div className="relative">
          <Photo key={selected.image} guide={selected} className="h-48 w-full sm:h-60"/>
          <button type="button" autoFocus aria-label="Close guide" onClick={() => dialog.current?.close()} className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-paper hover:bg-white"><Icon name="close" /></button>
        </div>
        <div className="p-6 sm:p-8">
          <p className={`${eyebrow} text-rust`}>{selected.country} · {selected.region}</p>
          <h2 id="guide-title" className="mt-2 font-editorial text-4xl tracking-tight sm:text-5xl">{selected.name}</h2>
          <p className="mt-3 leading-relaxed">{selected.intro}</p>
          <dl className="my-6 grid grid-cols-2 gap-4 rounded-xl bg-[#eceee4] p-4 text-sm"><div><dt className="font-bold">When to go</dt><dd className="mt-1">{selected.season}</dd></div><div><dt className="font-bold">Time to spend</dt><dd className="mt-1">{selected.days}</dd></div></dl>
          <h3 className="font-editorial text-2xl">A few things to do</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-rust">{selected.tips.map(tip => <li key={tip}>{tip}</li>)}</ul>
        </div>
      </dialog>
    </div>
  )
}

export default App

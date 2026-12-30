const logos = [
  { name: 'Humana', src: '/logos/humana.svg', h: 28 },
  { name: 'FPL', src: '/logos/fpl.svg', h: 44 },
  { name: 'NextEra Energy', src: '/logos/nextera-energy.svg', h: 44 },
  // The only logo file Hotwire Communications publishes is white, so it is inverted.
  { name: 'Hotwire Communications', src: '/logos/hotwire-communications.png', h: 38, invert: true },
  { name: 'ABC News', src: '/logos/abc-news.svg', h: 30 },
  { name: 'Fox News', src: '/logos/fox-news.svg', h: 44 },
  { name: 'Kaiser Permanente', src: '/logos/kaiser-permanente.svg', h: 26 },
  { name: 'IBM', src: '/logos/ibm.svg', h: 30 },
  { name: 'Salesforce', src: '/logos/salesforce.svg', h: 44 },
]

export default function LogoMarquee() {
  return (
    <section
      aria-label="Companies I have built for"
      className="py-10 border-b-2 border-[var(--color-ink)] overflow-hidden"
    >
      <p className="text-center font-mono text-xs uppercase tracking-widest text-[var(--color-ink-muted)] mb-8">
        Built for teams at
      </p>
      {/* Four copies so half the track always covers wide screens; the animation shifts by half. */}
      <div className="flex w-max items-center animate-marquee" style={{ animationDuration: '120s' }}>
        {[0, 1, 2, 3].map((copy) =>
          logos.map((logo) => (
            <img
              key={`${copy}-${logo.name}`}
              src={logo.src}
              alt={copy === 0 ? logo.name : ''}
              aria-hidden={copy !== 0}
              height={logo.h}
              style={{ height: logo.h }}
              loading="lazy"
              className={`mx-10 w-auto shrink-0 grayscale opacity-60 ${'invert' in logo ? 'invert' : ''}`}
            />
          ))
        )}
      </div>
    </section>
  )
}

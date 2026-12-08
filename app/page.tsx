import type { CSSProperties } from 'react'
import Header from './components/Header'
import ContactForm from './components/ContactForm'
import Reveal from './components/Reveal'
import {
  contact,
  hero,
  services,
  included,
  process,
  projects,
  reels,
  placeholderCategories,
} from './data/site'
import styles from './page.module.css'

const pad = (n: number, len = 2) => String(n).padStart(len, '0')

function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function isVideo(src: string) {
  return /\.(mp4|webm|mov)$/i.test(src)
}

export default function Home() {
  // Fill the grid to five tiles (one wide row + one row of three) with empty slots.
  const slots = Math.max(0, 5 - projects.length)

  return (
    <>
      <Header />
      <Reveal />

      <main id="top">
        {/* ── Hero ───────────────────────────────────────────── */}
        <section className={styles.hero}>
          {hero.video ? (
            <video
              className={styles.heroMedia}
              src={hero.video}
              poster={hero.poster ?? undefined}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : hero.poster ? (
            <img className={styles.heroMedia} src={hero.poster} alt="" />
          ) : (
            <div className={styles.heroPlaceholder} aria-hidden="true" />
          )}
          <div className={styles.heroShade} aria-hidden="true" />
          <div className={styles.grain} aria-hidden="true" />

          <div className={styles.heroInner}>
            <h1 className={styles.heroTitle}>
              Creative
              <br />
              Studio
            </h1>
            <p className={styles.heroLead}>
              Brand films, campaigns, photography and content for companies that want to be seen the way they deserve.
            </p>
            <div className={styles.heroActions}>
              <a href="#contact" className={styles.btnLight}>
                Request a quote
              </a>
              <a href="#work" className={styles.btnOutline}>
                See our work
              </a>
            </div>
          </div>

        </section>

        {/* ── What we do (index) ─────────────────────────────── */}
        <section className={styles.index} aria-labelledby="what-we-do">
          <div className={styles.indexBand}>
            <h2 id="what-we-do" className={styles.display}>
              What we do
            </h2>
          </div>
          <ol className={styles.indexList}>
            {services.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <span className={styles.indexNum}>{pad(i + 1)}</span>
                  <span className={styles.indexLabel}>{s.title}</span>
                  <Arrow className={styles.indexArrow} />
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Studio intro ───────────────────────────────────── */}
        <section id="studio" className={styles.studio}>
          <div className={styles.studioMedia}>
            <div className={styles.slot}>
              <span>Studio image</span>
            </div>
          </div>
          <div className={styles.studioText}>
            <h2 className={styles.display} data-reveal>
              We are a<br />
              creative studio
            </h2>
            <div className={styles.cols} data-reveal>
              <div>
                <p className={styles.tag}>(001)</p>
                <p>
                  Script Collective makes films, photos and content for companies. Brand films and campaigns,
                  testimonials and interviews, graphics, and everything your website needs to feel alive. One team
                  from idea to final file.
                </p>
              </div>
              <div>
                <p className={styles.tag}>(002)</p>
                <p>
                  We started out building software, and we still do. That mix is our edge: we think about where every
                  frame will live, on a website, in a feed or in an ad, and we deliver it ready to use there.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Services ───────────────────────────────────────── */}
        <section id="services" className={styles.section}>
          <div className={styles.sectionHead} data-reveal>
            <h2 className={styles.display}>Services</h2>
            <p className={styles.sectionLead}>
              Pick one, or combine them. A single production day can give you a brand film, a hero loop for your
              website and an image bank.
            </p>
          </div>
          <div className={styles.serviceStack}>
            {services.map((s, i) => (
              <article
                key={s.id}
                id={s.id}
                className={styles.servicePanel}
                style={{ '--i': i } as CSSProperties}
              >
                <img className={styles.serviceImage} src={s.image} alt="" loading="lazy" />
                <div className={styles.serviceShade} aria-hidden="true" />
                <div className={styles.serviceBody}>
                  <span className={styles.serviceNum}>
                    {pad(i + 1)} / {pad(services.length)}
                  </span>
                  <h3 className={styles.serviceTitle}>{s.title}</h3>
                  <div className={styles.serviceText}>
                    <p>{s.summary}</p>
                    <ul>
                      {s.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Selected work ──────────────────────────────────── */}
        <section id="work" className={`${styles.section} ${styles.work}`}>
          <div className={styles.sectionHead} data-reveal>
            <h2 className={styles.display}>Selected work</h2>
            <p className={styles.sectionLead}>A selection of films, photos and content we have made for companies.</p>
          </div>
          <div className={styles.workGrid}>
            {projects.map((p) => {
              const inner = (
                <>
                  <div className={styles.workMedia}>
                    {p.media ? (
                      isVideo(p.media) ? (
                        <video src={p.media} poster={p.poster} muted loop playsInline autoPlay preload="metadata" />
                      ) : (
                        <img src={p.media} alt={`${p.title} for ${p.client}`} loading="lazy" />
                      )
                    ) : (
                      <div className={styles.slot} />
                    )}
                  </div>
                  <div className={styles.workMeta}>
                    <h3>{p.client}</h3>
                    <p>
                      {p.title} · {p.category}
                      {p.year ? ` · ${p.year}` : ''}
                    </p>
                  </div>
                </>
              )
              return p.href ? (
                <a key={p.title + p.client} href={p.href} className={styles.workCard}>
                  {inner}
                </a>
              ) : (
                <div key={p.title + p.client} className={styles.workCard}>
                  {inner}
                </div>
              )
            })}
            {Array.from({ length: slots }).map((_, i) => (
              <div key={`slot-${i}`} className={`${styles.workCard} ${styles.workPlaceholder}`}>
                <div className={styles.workMedia}>
                  <div className={styles.slot}>
                    <span>Project {pad(projects.length + i + 1)}</span>
                  </div>
                </div>
                <div className={styles.workMeta}>
                  <h3>Coming soon</h3>
                  <p>{placeholderCategories[(projects.length + i) % placeholderCategories.length]}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.reels}>
            <div className={styles.reelsHead}>
              <h3>{reels.client}</h3>
              <p>{reels.title}</p>
            </div>
            <div className={styles.reelsRow}>
              {reels.items.map((r) => (
                <figure key={r.media} className={styles.reel}>
                  <video src={r.media} poster={r.poster} muted loop playsInline autoPlay preload="metadata" aria-label={r.title} />
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ── Always included ────────────────────────────────── */}
        <section className={styles.included}>
          <div className={styles.grain} aria-hidden="true" />
          <div className={styles.includedInner}>
            <h2 className={styles.display}>Always included</h2>
            <div className={styles.includedGrid}>
              {included.map((item, i) => (
                <div
                  key={item.title}
                  className={styles.includedItem}
                  data-reveal
                  style={{ '--reveal-delay': `${i * 0.08}s` } as CSSProperties}
                >
                  <p className={styles.tag}>({pad(i + 1, 3)})</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Process ────────────────────────────────────────── */}
        <section className={styles.section}>
          <div className={styles.sectionHead} data-reveal>
            <h2 className={styles.display}>How we work</h2>
            <p className={styles.sectionLead}>
              Every quote is split into clear parts, each with a maximum price. We bill the time we actually spend,
              never more than the max without your approval.
            </p>
          </div>
          <ol className={styles.steps}>
            {process.map((step, i) => (
              <li
                key={step.title}
                data-reveal
                style={{ '--reveal-delay': `${i * 0.08}s` } as CSSProperties}
              >
                <span className={styles.stepNum}>{pad(i + 1)}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Storyset ───────────────────────────────────────── */}
        <section id="storyset" className={styles.storyset}>
          <div className={styles.storysetCard}>
            <div>
              <p className={styles.kicker}>Software by Script Collective</p>
              <h2 className={styles.displaySm}>
                We build <span className={styles.brandName}>storyset.io</span>
              </h2>
            </div>
            <div className={styles.storysetBody}>
              <p>
                <a href="https://storyset.io" target="_blank" rel="noopener noreferrer">
                  storyset.io
                </a>{' '}
                is a product built and run by Script Collective AB. Storytelling is what we do in film and photo, and
                storyset.io is where we put it into software.
              </p>
              <p className={styles.note}>
                <strong>Here because of a storyset.io invoice or receipt?</strong> You&apos;re in the right place.
                Script Collective AB is the company behind storyset.io and appears as the seller on its invoices. For
                billing questions, email{' '}
                <a href={`mailto:${contact.email}?subject=storyset.io%20invoice`}>{contact.email}</a>.
              </p>
              <a href="https://storyset.io" target="_blank" rel="noopener noreferrer" className={styles.textLink}>
                Visit storyset.io <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* ── Contact ────────────────────────────────────────── */}
        <section id="contact" className={styles.contact}>
          <div className={styles.grain} aria-hidden="true" />
          <div className={styles.contactInner}>
            <div className={styles.contactIntro}>
              <h2 className={styles.display}>
                Let&apos;s make
                <br />
                something
              </h2>
              <p>
                Tell us what you need and we&apos;ll come back with questions or a first estimate, with a max price
                for every part.
              </p>
              <dl className={styles.contactList}>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href={contact.phoneHref}>{contact.phone}</a>
                  </dd>
                </div>
                <div>
                  <dt>Studio</dt>
                  <dd>{contact.city}</dd>
                </div>
              </dl>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <div className={styles.footerCols}>
          <div>
            <p>{contact.company}</p>
            <p>Org.nr {contact.orgNr}</p>
            <p>{contact.city}</p>
          </div>
          <div>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.phoneHref}>{contact.phone}</a>
          </div>
          <div>
            <a href="https://storyset.io" target="_blank" rel="noopener noreferrer">
              storyset.io
            </a>
            <a href="/projects">Software projects</a>
          </div>
          <p className={styles.copy}>© {new Date().getFullYear()} Script Collective AB</p>
        </div>
        <img
          src="/brand/logo-2026-blue.png"
          alt="Script Collective, Creative Studio, Est. 2025"
          className={styles.footerLogo}
          data-reveal
        />
      </footer>
    </>
  )
}

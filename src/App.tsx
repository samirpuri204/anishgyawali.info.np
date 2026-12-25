import type { CSSProperties } from 'react';
import {
  ABOUT_HEADLINE,
  ABOUT_MORE,
  ABOUT_STATEMENT,
  EXPERIENCE_STOPS,
  HERO_NAME,
  PROJECTS,
  SITE,
} from './data/portfolio';
import { BrandMark, Icon, SkillIcon } from './components/Icons';
import { HeroYoyo } from './components/HeroYoyo';
import { HeadingReveal } from './components/HeadingReveal';
import { AboutStatement } from './components/AboutStatement';
import { DisciplinePillars } from './components/DisciplinePillars';
import { ProjectPostcards } from './components/ProjectPostcards';
import { PracticeAreas } from './components/PracticeAreas';
import { SkillsBoard } from './components/SkillsBoard';
import { ServicesList } from './components/ServicesList';
import { ConnectDirectory } from './components/ConnectDirectory';
import { FaqSection } from './components/FaqSection';
import { FallingCharacter } from './components/FallingCharacter';
import { BackToTop } from './components/BackToTop';
import { DinoRunner } from './components/DinoRunner';
import { AnimatedFavicon } from './components/AnimatedFavicon';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="nav-home" href="#top" aria-label={`${SITE.name}, back to top`}>
            <Icon name="code" />
          </a>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <div className="hero-shell" id="top" tabIndex={-1}>
          <div className="hero-sky" aria-hidden="true">
            <div className="sky-clouds hero-clouds">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>

          <section className="hero wrap" aria-labelledby="hero-title">
            <div className="hero-title-layers">
              <h1 className="hero-heading" id="hero-title" data-text-reveal="replay">
                <span className="hero-name" aria-hidden="true">
                  {[...HERO_NAME].map((letter, idx) => (
                    <span className="hero-letter" key={idx}>
                      {letter}
                    </span>
                  ))}
                </span>{' '}
                <span className="sr-only">
                  {SITE.name} — Official Website | Digital Creator and Engineering Student in Nepal
                </span>
              </h1>
            </div>

            <div className="hero-character">
              <div className="character-frame" style={{ aspectRatio: '1146 / 1372' }}>
                <img
                  src="/images/character-seated.webp"
                  alt="Illustrated portrait of Anish Gyawali seated in a black office chair, playing with a yo-yo"
                  width={1146}
                  height={1372}
                  draggable={false}
                  fetchPriority="high"
                  decoding="async"
                  className="hero-seated-art"
                />
                <img
                  src="/images/character-empty-chair.webp"
                  alt=""
                  width={720}
                  height={861}
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  className="hero-empty-chair"
                />
                <HeroYoyo />
              </div>
            </div>

            <div className="hero-end">
              <p>
                <Icon name="bolt" />
                <span>
                  {SITE.name} <span aria-hidden="true">·</span> {SITE.role}{' '}
                  <span aria-hidden="true">·</span> Nepal
                </span>
              </p>
            </div>
          </section>
        </div>

        <div className="sky-descent">
          <div className="sky-backdrop" aria-hidden="true">
            <div className="sky-clouds sky-clouds-distant">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="sky-clouds sky-clouds-near">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>

          <section className="about wrap" id="about" aria-labelledby="about-title">
            <div className="about-copy">
              <p className="section-label" data-text-reveal="copy">
                About me
              </p>
              <HeadingReveal
                id="about-title"
                label={ABOUT_HEADLINE.label}
                lines={ABOUT_HEADLINE.lines}
              />

              <div className="about-story">
                <AboutStatement text={ABOUT_STATEMENT} />

                <div className="code-sketches" aria-hidden="true">
                  <span
                    className="code-sketch sketch-branch"
                    data-about-cue="Electrical &amp; Electronics Engineering"
                    style={{ opacity: 0, transform: 'translate(0px, 10px) scale(0.7, 0.7)' }}
                  >
                    <svg
                      viewBox="0 0 105 112"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 42h22M71 42h17v45H20V42" />
                      <path d="M42 42l3.5-8 5.5 16 5.5-16 5.5 16 3.5-8" />
                      <path d="M20 87h24M56 87h26M44 79v16M56 73v28" />
                      <circle cx="20" cy="42" r="5.5" fill="var(--about-accent)" stroke="none" />
                      <circle cx="88" cy="87" r="5.5" fill="var(--about-accent)" stroke="none" />
                      <path d="m97 28 6-4m-3 15h7M12 101l-5 4m8-1-1 6" />
                    </svg>
                  </span>
                  <span
                    className="code-sketch sketch-chip"
                    data-about-cue="Hospitality"
                    style={{ opacity: 0, transform: 'translate(0px, 10px) scale(0.7, 0.7)' }}
                  >
                    <svg
                      viewBox="0 0 100 96"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path
                        d="M22 32h48l-5 39q-1 8-9 8H36q-8 0-9-8z"
                        fill="var(--about-accent)"
                      />
                      <ellipse cx="46" cy="32" rx="24" ry="6" fill="#fff5d1" />
                      <ellipse cx="46" cy="32" rx="16" ry="3.4" fill="#b0763a" stroke="none" />
                      <path d="M71 43c9 1 13 6 12 12-1 5-7 8-14 8" />
                      <path d="M35 19c4-5-2-8 1-13M50 19c4-5-2-8 1-13" />
                      <path d="M12 88h64M8 88q38 9 72 0" />
                      <path d="m87 24 6-4M13 26l-6-3" />
                    </svg>
                  </span>
                  <span
                    className="code-sketch sketch-terminal"
                    data-about-cue="Web &amp; Technology"
                    style={{ opacity: 0, transform: 'translate(0px, 10px) scale(0.7, 0.7)' }}
                  >
                    <svg
                      viewBox="0 0 110 92"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17 21 95 18l-2 55-77 2-2-50Z" fill="var(--about-accent)" />
                      <path
                        d="m12 15 76-3q5 0 5 5l-1 49-78 3q-5 0-5-5V21q0-5 3-6Z"
                        fill="#fff5d1"
                      />
                      <path d="m10 28 82-3M22 41l12 7-11 8m18-1 15-1" />
                      <path d="m18 21 2-.1m6 0 2-.1m6 0 2-.1M101 10l3-5m-4 14 7-2" />
                    </svg>
                  </span>
                </div>
              </div>

              <p className="about-more" data-text-reveal="copy">
                {ABOUT_MORE}
              </p>

              <DisciplinePillars />

              <a className="inline-link" href="#work">
                See what I’ve built <Icon name="down" />
              </a>
            </div>
          </section>

          <section className="work" id="work" aria-labelledby="work-title">
            <div className="wrap">
              <header className="section-heading">
                <HeadingReveal
                  id="work-title"
                  label="Selected work."
                  lines={[{ words: [{ text: 'Selected' }, { text: 'work.', accent: true }] }]}
                />
                <p data-text-reveal="copy">
                  Laboratory exercises, training practice and creative work — nine of thirteen entries.
                </p>
              </header>
              <ProjectPostcards projects={PROJECTS} />
            </div>
          </section>

          <PracticeAreas />

          <SkillsBoard />

          <ServicesList />

          <section className="experience wrap" id="experience" aria-labelledby="experience-title">
            <header>
              <p className="section-label" data-text-reveal="copy">
                Study &amp; training
              </p>
              <HeadingReveal
                id="experience-title"
                label="Background."
                lines={[{ words: [{ text: 'Background.', accent: true }] }]}
              />
            </header>

            <div className="experience-map">
              <svg
                className="experience-map-svg"
                viewBox="0 0 1000 1080"
                preserveAspectRatio="none"
                aria-hidden="true"
                fill="none"
              >
                <defs>
                  <mask id="experience-route-mask">
                    <path className="experience-route-reveal" d="" />
                  </mask>
                  <clipPath id="experience-mobile-clip">
                    <rect className="experience-mobile-reveal" width="350" height="0" />
                  </clipPath>
                </defs>
                <path className="experience-track" d="" vectorEffect="non-scaling-stroke" />
                <path
                  className="experience-trace"
                  d=""
                  vectorEffect="non-scaling-stroke"
                  mask="url(#experience-route-mask)"
                />
              </svg>

              <div className="experience-plane" aria-hidden="true">
                <svg viewBox="0 0 32 32" strokeLinecap="round" strokeLinejoin="round">
                  <path
                    fill="#fffdf3"
                    d="M29 14.2a2 2 0 0 1 0 3.6l-8 .5-7 11.2h-3l3.8-11-7-.4-3.3 4.4H2l1.8-6.5L2 9.5h2.5l3.3 4.4 7-.4-3.8-11h3l7 11.2Z"
                  />
                  <path fill="none" d="M26.3 15.3v1.4" />
                </svg>
              </div>

              <ol className="experience-stops">
                {EXPERIENCE_STOPS.map((stop) => (
                  <li
                    key={stop.id}
                    className="experience-stop"
                    data-flight-stop="true"
                    style={{ '--stop-offset': stop.offset } as CSSProperties}
                  >
                    <span className="experience-waypoint" aria-hidden="true" />
                    <article className="experience-entry">
                      <p className="experience-period">{stop.period}</p>
                      <h3 aria-label={stop.title}>
                        {stop.title.split(' ').map((word, wIdx) => (
                          <span className="experience-word" aria-hidden="true" key={wIdx}>
                            <span style={{ '--word-index': wIdx } as CSSProperties}>{word} </span>
                          </span>
                        ))}
                      </h3>
                      <p className="experience-place">{stop.place}</p>
                      <p className="experience-detail">{stop.detail}</p>
                      <ul className="experience-skills" aria-label="Skills">
                        {stop.skills.map((skill, sIdx) => (
                          <li key={skill.name} style={{ '--skill-index': sIdx } as CSSProperties}>
                            <span className="experience-skill">
                              <SkillIcon skill={skill} />
                              <span>{skill.name}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <FaqSection />
        </div>
      </main>

      <footer className="footer" id="contact" aria-labelledby="contact-title">
        <div className="sky-backdrop sky-footer" aria-hidden="true">
          <div className="sky-clouds sky-clouds-twilight">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="wrap">
          <header>
            <p className="section-label" data-text-reveal="copy">
              Get in touch
            </p>
            <HeadingReveal
              id="contact-title"
              label="Let’s build something."
              lines={[
                { words: [{ text: 'Let’s' }, { text: 'build' }] },
                { words: [{ text: 'something.', accent: true, underline: true }] },
              ]}
            />
            <p className="footer-lede" data-text-reveal="copy">
              For collaborations, creative work, social-media support, hospitality opportunities or
              simply to say hello.
            </p>
          </header>

          <ConnectDirectory />

          <div className="fall-landing" aria-hidden="true" hidden>
            <div className="fall-ground" />
            <svg className="fall-splash" viewBox="0 0 260 80" focusable="false">
              <path
                d="M9 48c19 1 31-10 57-11 21 0 29 4 43-1 13-5 9-13 21-12 8 1 12 11 24 13 20 4 36-3 60 2 15 3 24 8 39 8-12 5-32 5-57 7-30 4-49 1-65 5-24 5-45-1-62-1-21 0-43-4-60-10Z"
                fill="#841e25"
              />
              <path
                d="M38 36c-6-4-13-3-17-1 5 4 11 5 17 1Zm47-12c-9-8-16-10-20-8 1 5 12 10 20 8Zm32-12c-4-5-10-8-14-6 1 4 9 7 14 6Zm34 5c2-7 8-12 12-10 0 6-7 11-12 10Zm39 10c3-7 12-12 18-10-2 5-13 10-18 10Zm24 33c-8 1-11 5-9 7 4 3 13 1 16-3-1-2-3-4-7-4ZM57 63c-10 0-15 5-12 7 4 2 10-1 12-7Z"
                fill="#ab3037"
              />
              <path
                d="M77 48c19-4 33 1 52-4 20-4 45 0 63 1-23 1-37 1-61 8-17 4-38-2-54-5Z"
                fill="#5a141c"
              />
            </svg>
          </div>

          <nav className="footer-pages" aria-label="Site pages">
            <a href="/about/">About Anish Gyawali</a>
            <a href="/portfolio/">Portfolio</a>
            <a href="/video-editing/">Video editing</a>
            <a href="/web-design/">Web design</a>
            <a href="/content-creation/">Content creation</a>
            <a href="/contact/">Contact</a>
          </nav>
          <p className="footer-official">
            Official website of Anish Gyawali — written and maintained by him.
          </p>

          <div className="footer-end">
            <a href={`mailto:${SITE.email}`}>
              {SITE.email} <Icon name="diagonal" />
            </a>
            <div className="footer-socials">
              {SITE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="me noreferrer"
                  style={{ '--social': social.color } as CSSProperties}
                >
                  <BrandMark id={social.id} /> {social.label}
                </a>
              ))}
              <a href="/share/">Share kit</a>
            </div>
            <BackToTop />
            <DinoRunner />
          </div>
        </div>
      </footer>

      <FallingCharacter />
      <AnimatedFavicon />
    </>
  );
}

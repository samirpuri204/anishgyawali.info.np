import { useLayoutEffect, useRef, useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolio';
import type { SkillGroup } from '../data/portfolio';
import { SKILL_DETAILS } from '../data/skillDetails';
import type { SkillDetailSection } from '../data/skillDetails';
import { HeadingReveal } from './HeadingReveal';
import { Icon } from './Icons';

interface ActiveSkill {
  group: SkillGroup;
  trigger: HTMLButtonElement;
}

function getFlipTransform(dialog: HTMLElement, trigger: HTMLElement): string {
  const from = trigger.getBoundingClientRect();
  const to = dialog.getBoundingClientRect();
  if (!to.width || !to.height) return 'none';
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  const sx = Math.max(0.25, from.width / to.width);
  const sy = Math.max(0.25, from.height / to.height);
  return `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
}

function RichText({ text }: { text: string }) {
  const parts = text.split('**');
  return (
    <>
      {parts.map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </>
  );
}

function DetailItems({ section }: { section: SkillDetailSection }) {
  const items = section.items ?? [];

  if (section.kind === 'gallery') {
    return (
      <div className="skill-detail-gallery" data-count={items.length}>
        {items.map((item) => (
          <figure key={item.title}>
            <span className="skill-detail-gallery-frame">
              <img src={item.image} alt={item.imageAlt ?? item.title} loading="lazy" />
            </span>
            <figcaption>
              <strong>{item.title}</strong>
              {item.caption && <span>{item.caption}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  if (section.kind === 'tools') {
    return (
      <ul className="skill-detail-tools" aria-label="Tools and technologies">
        {items.map((item) => (
          <li key={item.title}>{item.title}</li>
        ))}
      </ul>
    );
  }

  return (
    <ol
      className={`skill-detail-cards skill-detail-cards--${section.kind}`}
      data-columns={section.columns ?? 2}
    >
      {items.map((item) => (
        <li key={item.title} className="skill-detail-card">
          {item.image && (
            <span className="skill-detail-card-picture">
              <img src={item.image} alt={item.imageAlt ?? ''} loading="lazy" />
            </span>
          )}
          <div className="skill-detail-card-body">
            {(item.index || item.kind || item.area) && (
              <p className="skill-detail-card-meta">
                {item.index && <span className="skill-detail-card-index">{item.index}</span>}
                {item.kind && <span>{item.kind}</span>}
                {item.area && <span>{item.area}</span>}
              </p>
            )}
            <h5>{item.title}</h5>
            <p>{item.description}</p>
            {item.tags && (
              <ul className="skill-detail-tags">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

function DetailSection({
  section,
  index,
}: {
  section: SkillDetailSection;
  index: number;
}) {
  return (
    <section
      className="skill-detail-section"
      data-kind={section.kind}
      id={`skill-section-${index}`}
    >
      {(section.label || section.heading || section.intro) && (
        <header className="skill-detail-section-head">
          {section.label && (
            <p className="skill-detail-label">
              <span className="skill-detail-label-index">
                {String(index + 1).padStart(2, '0')}
              </span>
              {section.label}
            </p>
          )}
          {section.heading && <h4>{section.heading}</h4>}
          {section.intro && <p className="skill-detail-intro">{section.intro}</p>}
        </header>
      )}

      {section.paragraphs && (
        <div className="skill-detail-prose">
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
      )}

      {section.chips && (
        <ul className="skill-detail-chips">
          {section.chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
      )}

      {section.rows && (
        <dl className="skill-detail-rows">
          {section.rows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {section.groups && (
        <div className="skill-detail-groups">
          {section.groups.map((group) => (
            <div key={group.title}>
              <h5>{group.title}</h5>
              <ul>
                {group.items.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {section.items && <DetailItems section={section} />}

      {section.footnote && <p className="skill-detail-note">{section.footnote}</p>}
    </section>
  );
}

export function SkillsBoard() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLElement>(null);
  const animRef = useRef<Animation | null>(null);
  const [active, setActive] = useState<ActiveSkill | null>(null);
  const [section, setSection] = useState(0);
  const detail = active ? SKILL_DETAILS[active.group.id] : undefined;

  function closeDialog() {
    const dialog = dialogRef.current;
    if (!dialog?.open || !active || dialog.hasAttribute('data-closing')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dialog.close();
      return;
    }
    dialog.setAttribute('data-closing', '');
    const { transform, opacity } = getComputedStyle(dialog);
    animRef.current?.cancel();
    animRef.current = dialog.animate(
      [
        { transform, opacity },
        { transform: getFlipTransform(dialog, active.trigger), opacity: 0 },
      ],
      { duration: 260, easing: 'cubic-bezier(.4, 0, .55, 1)', fill: 'forwards' }
    );
    animRef.current.onfinish = () => dialog.close();
  }

  function openSkill(group: SkillGroup, trigger: HTMLButtonElement) {
    setSection(0);
    setActive({ group, trigger });
  }

  function goToSection(index: number) {
    setSection(index);
    const target = scrollRef.current?.querySelector<HTMLElement>(`#skill-section-${index}`);
    target?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    });
  }

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !active) return;
    dialog.showModal();
    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      animRef.current = dialog.animate(
        [
          { transform: getFlipTransform(dialog, active.trigger), opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 420, easing: 'cubic-bezier(.2, .75, .23, 1)' }
      );
    }
    return () => {
      animRef.current?.cancel();
      if (dialog.open) dialog.close();
    };
  }, [active]);

  // Keyboard shortcuts inside the open dialog: [ / ] move between sections.
  useLayoutEffect(() => {
    if (!active || !detail) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== '[' && event.key !== ']') return;
      const total = detail!.sections.length;
      setSection((current) => {
        const next = Math.min(total - 1, Math.max(0, current + (event.key === ']' ? 1 : -1)));
        const target = scrollRef.current?.querySelector<HTMLElement>(`#skill-section-${next}`);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return next;
      });
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, detail]);

  return (
    <section className="skills wrap" id="skills" aria-labelledby="skills-title">
      <header className="section-heading">
        <HeadingReveal
          id="skills-title"
          label="What I work with."
          lines={[
            { words: [{ text: 'What' }, { text: 'I' }, { text: 'work' }] },
            { words: [{ text: 'with.', accent: true }] },
          ]}
        />
        <p data-text-reveal="copy">
          Not four separate careers — one person building across engineering, service, web and
          creative work.
        </p>
      </header>

      <ul className="skill-board">
        {SKILL_GROUPS.map((group, index) => {
          const preview = SKILL_DETAILS[group.id];
          return (
            <li key={group.id}>
              <button
                className="skill-group"
                type="button"
                data-tone={group.tone}
                aria-haspopup="dialog"
                onClick={(e) => openSkill(group, e.currentTarget)}
              >
                <span className="skill-art">
                  <img src={preview.cover} alt="" loading="lazy" />
                  <span className="skill-art-num" aria-hidden="true">
                    {group.number}
                  </span>
                  <span className="skill-art-total" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')} / {String(SKILL_GROUPS.length).padStart(2, '0')}
                  </span>
                </span>
                <span className="skill-group-head">
                  <span className="skill-group-title">{group.title}</span>
                  <span className="skill-sub">{group.subtitle}</span>
                </span>
                <span className="skill-desc">{group.description}</span>
                <span className="skill-group-foot">
                  <span className="skill-status">{group.status}</span>
                  <span className="skill-open">
                    Open area <Icon name="diagonal" />
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        className="skill-dialog"
        ref={dialogRef}
        aria-labelledby="skill-detail-title"
        onCancel={(e) => {
          e.preventDefault();
          closeDialog();
        }}
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;
          const rect = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < rect.left ||
            e.clientX > rect.right ||
            e.clientY < rect.top ||
            e.clientY > rect.bottom
          ) {
            closeDialog();
          }
        }}
        onClose={() => {
          if (dialogRef.current?.open) return;
          animRef.current?.cancel();
          dialogRef.current?.removeAttribute('data-closing');
          active?.trigger.focus({ preventScroll: true });
          setActive(null);
        }}
      >
        {active && detail && (
          <>
            <button
              type="button"
              className="project-close"
              onClick={closeDialog}
              aria-label={`Close ${active.group.title}`}
            >
              <Icon name="close" />
            </button>
            <article className="skill-detail" data-tone={active.group.tone} ref={scrollRef}>
              <header className="skill-detail-hero">
                <img className="skill-detail-cover" src={detail.cover} alt="" />
                <div className="skill-detail-hero-copy">
                  <p className="skill-detail-eyebrow">
                    <span className="skill-detail-chip">{active.group.number}</span>
                    {detail.eyebrow}
                  </p>
                  <h3 id="skill-detail-title">
                    {detail.headline[0]}
                    <br />
                    {detail.headline[1]}
                  </h3>
                  <p className="skill-detail-lede">{detail.lede}</p>
                  <dl className="skill-detail-facts">
                    {detail.facts.map((fact) => (
                      <div key={fact.label}>
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </header>

              <nav className="skill-detail-index" aria-label={`${active.group.title} sections`}>
                <span className="skill-detail-index-label">In this area</span>
                <ul>
                  {detail.sections.map((entry, idx) => (
                    <li key={`${entry.label}-${idx}`}>
                      <button
                        type="button"
                        aria-current={section === idx ? 'true' : undefined}
                        onClick={() => goToSection(idx)}
                      >
                        <span aria-hidden="true">{String(idx + 1).padStart(2, '0')}</span>
                        {entry.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="skill-detail-body">
                {detail.sections.map((entry, idx) => (
                  <DetailSection
                    key={`${entry.kind}-${entry.label}-${idx}`}
                    section={entry}
                    index={idx}
                  />
                ))}

                <footer className="skill-detail-signoff">
                  <span className="skill-detail-signoff-mark" aria-hidden="true">
                    AG
                  </span>
                  <p>
                    {active.group.title} — {active.group.status}. Part of four connected areas.
                  </p>
                </footer>
              </div>
            </article>
          </>
        )}
      </dialog>
    </section>
  );
}

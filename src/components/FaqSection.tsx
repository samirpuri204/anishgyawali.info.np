import type { CSSProperties } from 'react';
import { FAQ_ITEMS } from '../data/portfolio';
import { HeadingReveal } from './HeadingReveal';

const FACTS: Array<{ label: string; value: string }> = [
  { label: 'Based in', value: 'Nepal' },
  { label: 'Studying', value: 'Diploma in Electrical & Electronics Engineering, Korea Nepal Polytechnic Institute (KNPI)' },
  { label: 'Trained in', value: 'Barista and Food & Beverage Service, Sterling International College of Hospitality' },
  { label: 'Works across', value: '4 connected areas · 9 selected projects · 6 services' },
  { label: 'Official site', value: 'anishgyawali.info.np — written and maintained by Anish Gyawali' },
];

export function FaqSection() {
  return (
    <section className="faq wrap" id="faq" aria-labelledby="faq-title">
      <header className="faq-head">
        <p className="section-label" data-text-reveal="copy">
          Questions
        </p>
        <HeadingReveal
          id="faq-title"
          label="Anish Gyawali, in short."
          lines={[
            { words: [{ text: 'Anish' }, { text: 'Gyawali,' }] },
            { words: [{ text: 'in', accent: false }, { text: 'short.', accent: true }] },
          ]}
        />

        <div className="faq-summary">
        <p className="faq-definition">
          <strong>Anish Gyawali</strong> is an electrical engineering student at Korea Nepal
          Polytechnic Institute (KNPI), a trained barista and a web &amp; digital content creator
          based in Nepal. This portfolio collects 9 selected projects across 4 connected areas —
          Engineering, Hospitality, Web &amp; Technology and Digital Content — and lists 6
          services. anishgyawali.info.np is the official website of Anish Gyawali, designed,
          written and maintained by him.
        </p>

        <dl className="faq-facts">
          {FACTS.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        </div>
      </header>

      <div className="faq-list">
        {FAQ_ITEMS.map((item, index) => (
          <article
            className="faq-item"
            key={item.q}
            style={{ '--faq-index': index } as CSSProperties}
          >
            <h3>
              <span className="faq-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{item.q}</span>
            </h3>
            <p>{item.a}</p>
          </article>
        ))}
      </div>

      <p className="faq-updated">Last updated 25 December 2026</p>
    </section>
  );
}

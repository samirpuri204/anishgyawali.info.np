import { PRACTICE_AREAS } from '../data/portfolio';
import { HeadingReveal } from './HeadingReveal';

export function PracticeAreas() {
  return (
    <section className="areas wrap" id="areas" aria-labelledby="areas-title">
      <header className="section-heading">
        <HeadingReveal
          id="areas-title"
          label="Different skills. One identity."
          lines={[
            { words: [{ text: 'Different' }, { text: 'skills.' }] },
            { words: [{ text: 'One' }, { text: 'identity.', accent: true }] },
          ]}
        />
        <p data-text-reveal="copy">
          A snapshot of the areas I work on, study, experiment with and continue to develop.
        </p>
      </header>

      <ol className="area-list" aria-label="Areas of work">
        {PRACTICE_AREAS.map((area) => (
          <li className="area-row" key={area.id} data-text-reveal="copy">
            <span className="area-number" aria-hidden="true">
              {area.number}
            </span>
            <div className="area-body">
              <h3>{area.title}</h3>
              <p className="area-tags">{area.tags.join(' · ')}</p>
            </div>
            <span className="area-badge">{area.category}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

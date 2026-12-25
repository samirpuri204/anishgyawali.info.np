import { DISCIPLINES } from '../data/portfolio';

export function DisciplinePillars() {
  return (
    <ul className="pillars" aria-label="The four sides of the work">
      {DISCIPLINES.map((item) => (
        <li className="pillar" key={item.number} data-text-reveal="copy">
          <span className="pillar-number">{item.number}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </li>
      ))}
    </ul>
  );
}

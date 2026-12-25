import { SERVICES } from '../data/portfolio';
import { HeadingReveal } from './HeadingReveal';

// Service titles that have a dedicated page.
const SERVICE_LINKS: Record<string, string> = {
  'Video Editing': '/video-editing/',
  'Template Creation': '/content-creation/',
  'Social Media Content': '/content-creation/',
  'Social Media Support': '/content-creation/',
  Hospitality: '/about/',
  'Boosting & Growth Support': '/content-creation/',
};

export function ServicesList() {
  return (
    <section className="services wrap" id="services" aria-labelledby="services-title">
      <header className="section-heading">
        <HeadingReveal
          id="services-title"
          label="What I can help with."
          lines={[
            { words: [{ text: 'What' }, { text: 'I' }, { text: 'can' }] },
            { words: [{ text: 'help' }, { text: 'with.', accent: true }] },
          ]}
        />
        <p data-text-reveal="copy">
          Practical help across video, content, social media and hospitality.
        </p>
      </header>

      <ol className="service-grid" aria-label="Services">
        {SERVICES.map((service, idx) => (
          <li className="service-card" key={service.title} data-text-reveal="copy">
            <span className="service-index" aria-hidden="true">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <h3>
              {SERVICE_LINKS[service.title] ? (
                <a href={SERVICE_LINKS[service.title]}>{service.title}</a>
              ) : (
                service.title
              )}
            </h3>
            <p>{service.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

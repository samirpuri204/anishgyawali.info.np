import { Fragment, useEffect, useRef, type CSSProperties } from 'react';

interface HeadingLine {
  words: Array<{
    text: string;
    accent?: boolean;
    underline?: boolean;
  }>;
}

interface HeadingRevealProps {
  id: string;
  label: string;
  lines: HeadingLine[];
}

export function HeadingReveal({ id, label, lines }: HeadingRevealProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.setAttribute('data-heading-pending', '');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.setAttribute('data-text-seen', '');
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let letterCounter = 0;

  return (
    <h2 id={id} ref={ref} data-text-reveal="heading" aria-label={label}>
      {lines.map((line, lineIdx) => (
        <Fragment key={lineIdx}>
          {lineIdx > 0 && (
            <>
              <br />{' '}
            </>
          )}
          {line.words.some((w) => w.underline) ? (
            <span className="footer-underline" aria-hidden="true">
              {line.words.map((word, wIdx) => {
                const startIdx = letterCounter;
                letterCounter += word.text.length + 1;
                return (
                  <Fragment key={wIdx}>
                    {wIdx > 0 && ' '}
                    <span className="heading-word">
                      {[...word.text].map((ch, cIdx) => {
                        const isAccent = word.accent && cIdx === word.text.length - 1;
                        return (
                          <span
                            key={cIdx}
                            className={`heading-letter${isAccent ? ' heading-accent' : ''}`}
                            style={{ '--letter-index': startIdx + cIdx } as CSSProperties}
                          >
                            {ch}
                          </span>
                        );
                      })}
                    </span>
                  </Fragment>
                );
              })}
            </span>
          ) : (
            <span aria-hidden="true">
              {line.words.map((word, wIdx) => {
                const startIdx = letterCounter;
                letterCounter += word.text.length + 1;
                return (
                  <Fragment key={wIdx}>
                    {wIdx > 0 && ' '}
                    <span className="heading-word">
                      {[...word.text].map((ch, cIdx) => {
                        const isAccent =
                          word.accent === true &&
                          (word.text === 'disciplines.' || cIdx === word.text.length - 1);
                        return (
                          <span
                            key={cIdx}
                            className={`heading-letter${isAccent ? ' heading-accent' : ''}`}
                            style={{ '--letter-index': startIdx + cIdx } as CSSProperties}
                          >
                            {ch}
                          </span>
                        );
                      })}
                    </span>
                  </Fragment>
                );
              })}
            </span>
          )}
        </Fragment>
      ))}
    </h2>
  );
}

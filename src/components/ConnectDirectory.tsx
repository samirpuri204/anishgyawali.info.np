import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { CONNECT_LINKS } from '../data/portfolio';
import type { ConnectLink } from '../data/portfolio';
import { BrandMark, Icon } from './Icons';

const facebook = CONNECT_LINKS.find((link) => link.id === 'facebook')!;

export function ConnectDirectory() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function closeChooser() {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    dialog.close();
  }

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !open) return;
    if (!dialog.open) dialog.showModal();
    const first = dialog.querySelector<HTMLAnchorElement>('.fb-option');
    first?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const dialog = dialogRef.current;
      if (!dialog?.open) return;
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      const options = Array.from(dialog.querySelectorAll<HTMLAnchorElement>('.fb-option'));
      if (!options.length) return;
      event.preventDefault();
      const current = options.indexOf(document.activeElement as HTMLAnchorElement);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = (current + step + options.length) % options.length;
      options[next].focus();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section className="connect" aria-labelledby="connect-title">
      <header className="connect-head">
        <div>
          <p className="section-label" data-text-reveal="copy">
            Find me online
          </p>
          <h3 id="connect-title">One identity, every platform.</h3>
        </div>
        <p data-text-reveal="copy">
          Twelve destinations, one username — and every Facebook profile tucked behind a single
          tile.
        </p>
      </header>

      <ul className="connect-wall" aria-label="AG on other platforms">
        {CONNECT_LINKS.map((link) => (
          <li key={link.id} className="connect-cell">
            {link.options ? (
              <button
                type="button"
                ref={triggerRef}
                className="connect-tile connect-tile--multi"
                style={{ '--brand': link.color } as CSSProperties}
                aria-haspopup="dialog"
                onClick={() => setOpen(true)}
              >
                <TileBody link={link} cue="Choose account or page" />
              </button>
            ) : (
              <a
                className="connect-tile"
                style={{ '--brand': link.color } as CSSProperties}
                href={link.href}
                target="_blank"
                rel="me noopener noreferrer"
              >
                <TileBody link={link} />
              </a>
            )}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="fb-dialog"
        aria-labelledby="fb-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          closeChooser();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeChooser();
        }}
        onClose={() => {
          setOpen(false);
          triggerRef.current?.focus({ preventScroll: true });
        }}
      >
        <div className="fb-panel">
          <button
            type="button"
            className="fb-close"
            onClick={closeChooser}
            aria-label="Close Facebook choices"
          >
            <Icon name="close" />
          </button>

          <header className="fb-head">
            <p className="fb-eyebrow">
              <span className="connect-mono connect-mono--sm connect-mono--fb" aria-hidden="true">
                <BrandMark id="facebook" />
              </span>
              Facebook
            </p>
            <h3 id="fb-dialog-title">
              Three places,
              <br />
              one click away.
            </h3>
            <p className="fb-sub">
              AG keeps two personal accounts and one page. Pick the one you were looking for.
            </p>
          </header>

          <ul className="fb-options">
            {facebook.options!.map((option, index) => (
              <li key={option.label}>
                <a
                  className="fb-option"
                  href={option.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  onClick={closeChooser}
                >
                  <span className="fb-option-index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="fb-option-body">
                    <span className="fb-option-label">{option.label}</span>
                    <span className="fb-option-handle">{option.handle}</span>
                  </span>
                  <span className="fb-option-go" aria-hidden="true">
                    <Icon name="diagonal" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <p className="fb-foot">
            Each link opens in a new tab.
          </p>
        </div>
      </dialog>
    </section>
  );
}

function TileBody({ link, cue }: { link: ConnectLink; cue?: string }) {
  return (
    <>
      <span className="connect-mono" aria-hidden="true">
        <BrandMark id={link.id} />
      </span>
      <span className="connect-text">
        <span className="connect-label">{link.label}</span>
        <span className="connect-handle">{link.handle}</span>
        {cue && <span className="connect-cue">{cue}</span>}
      </span>
      <span className="connect-arrow" aria-hidden="true">
        <Icon name="diagonal" />
      </span>
    </>
  );
}

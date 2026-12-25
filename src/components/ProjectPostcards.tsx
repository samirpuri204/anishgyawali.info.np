import { useLayoutEffect, useRef, useState } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { Icon } from './Icons';

interface ActiveDialog {
  project: ProjectItem;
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

export function ProjectPostcards({ projects }: { projects: ProjectItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const animRef = useRef<Animation | null>(null);
  const [active, setActive] = useState<ActiveDialog | null>(null);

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
      { duration: 280, easing: 'cubic-bezier(.4, 0, .55, 1)', fill: 'forwards' }
    );
    animRef.current.onfinish = () => dialog.close();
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

  return (
    <div className="project-postcards">
      <svg
        className="postcard-trail postcard-trail-wide"
        viewBox="0 0 1200 440"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path d="M-24 340C168 434 274 342 330 258S438 98 654 154 944 378 1236 242" />
        <path d="M866 96c73-54 169-65 257-39" />
      </svg>
      <svg
        className="postcard-trail postcard-trail-narrow"
        viewBox="0 0 320 920"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path d="M2 125c92-82 307-31 307 119S5 383 7 520s321 132 301 290c-7 43-48 65-106 84" />
      </svg>

      <ul className="postcard-grid" aria-label="Selected projects">
        {projects.map((project, index) => (
          <li className="postcard-slot" key={project.id}>
            <button
              className="postcard"
              data-color={project.color}
              type="button"
              aria-haspopup="dialog"
              onClick={(e) => setActive({ project, trigger: e.currentTarget })}
            >
              <span className="postcard-paper">
                <span className="postcard-picture">
                  <img
                    src={project.image.src}
                    alt=""
                    width={project.image.width}
                    height={project.image.height}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </span>
                <span className="postcard-caption">
                  <span className="postcard-category">{project.category}</span>
                  <strong>{project.name}</strong>
                  <span className="postcard-arrow">
                    <Icon name="diagonal" />
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        className="project-dialog"
        ref={dialogRef}
        aria-labelledby="project-detail-title"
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
        {active && (
          <article className="project-detail" data-color={active.project.color}>
            <button
              type="button"
              className="project-close"
              onClick={closeDialog}
              aria-label={`Close ${active.project.name}`}
            >
              <Icon name="close" />
            </button>
            <div className="project-detail-picture">
              <img
                src={active.project.image.src}
                alt={active.project.image.alt}
                width={active.project.image.width}
                height={active.project.image.height}
              />
            </div>
            <div className="project-detail-copy">
              <p className="postcard-category">{active.project.category}</p>
              <h3 id="project-detail-title">{active.project.name}</h3>
              <p>{active.project.description}</p>
              {active.project.tags.length > 0 && (
                <ul className="project-tags" aria-label="Tools and topics">
                  {active.project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        )}
      </dialog>
    </div>
  );
}

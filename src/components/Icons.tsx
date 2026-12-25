import type { ExperienceSkill } from '../data/portfolio';
import { SOCIAL_ICONS } from '../data/socialIcons';

export function Icon({
  name,
}: {
  name: 'code' | 'down' | 'diagonal' | 'up' | 'close' | 'bolt' | 'left' | 'right';
}) {
  switch (name) {
    case 'code':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
        </svg>
      );
    case 'bolt':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M13 2.5 4.8 13.6H11l-1 7.9 8.2-11.1H12z" />
        </svg>
      );
    case 'down':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 4v15m-6-6 6 6 6-6" />
        </svg>
      );
    case 'diagonal':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 18 18 6M7 6h11v11" />
        </svg>
      );
    case 'up':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 20V5m-6 6 6-6 6 6" />
        </svg>
      );
    case 'left':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14.5 5.5 8 12l6.5 6.5" />
        </svg>
      );
    case 'right':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9.5 5.5 16 12l-6.5 6.5" />
        </svg>
      );
    case 'close':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
  }
}

export function BrandMark({ id }: { id: string }) {
  const icon = SOCIAL_ICONS[id];
  if (!icon) return null;
  return (
    <svg viewBox={icon.viewBox ?? '0 0 24 24'} aria-hidden="true" focusable="false">
      <path d={icon.d} fill="currentColor" fillRule={icon.fillRule} />
    </svg>
  );
}

export function SkillIcon({ skill }: { skill: ExperienceSkill }) {
  switch (skill.icon) {
    case 'circuit':
      return (
        <svg
          style={{ color: skill.color }}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3.4 12h2.4l1.7-4.8L10.4 16l2.5-8 2.4 8 1.6-4h3.7" />
          <circle cx="2.6" cy="12" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="21.4" cy="12" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'chip':
      return (
        <svg
          style={{ color: skill.color }}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="7" y="7" width="10" height="10" rx="1.8" />
          <rect x="10.2" y="10.2" width="3.6" height="3.6" rx="0.8" fill="currentColor" stroke="none" />
          <path d="M10 7V4.2M14 7V4.2M10 19.8V17M14 19.8V17M7 10H4.2M7 14H4.2M19.8 10H17M19.8 14H17" />
        </svg>
      );
    case 'gauge':
      return (
        <svg
          style={{ color: skill.color }}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3.4 17.4a9 9 0 1 1 17.2 0" />
          <path d="m12 13.4 4.3-3.5" />
          <circle cx="12" cy="13.4" r="1.6" fill="currentColor" stroke="none" />
          <path d="M12 5.4v1.6M5.6 8.2l1.2 1.1M18.4 8.2l-1.2 1.1" />
        </svg>
      );
    case 'coffee':
      return (
        <svg
          style={{ color: skill.color }}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4.6 8.4h11.2v5.2a5.2 5.2 0 0 1-5.2 5.2H9.8a5.2 5.2 0 0 1-5.2-5.2z" />
          <path d="M15.8 9.6h1.9a2.5 2.5 0 0 1 0 5h-1.9" />
          <path d="M7.6 5.2c.9-.9-.4-1.7.3-2.6M11.6 5.2c.9-.9-.4-1.7.3-2.6" />
          <path d="M3.2 21.2h15" />
        </svg>
      );
    case 'tray':
      return (
        <svg
          style={{ color: skill.color }}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 15a6 6 0 0 1 12 0" />
          <path d="M12 8.9V6.6" />
          <circle cx="12" cy="5.2" r="1.3" fill="currentColor" stroke="none" />
          <path d="M2.6 15h18.8" />
          <path d="M5.6 18.8h12.8" />
        </svg>
      );
    case 'chat':
      return (
        <svg
          style={{ color: skill.color }}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.2 11.8c0 3.9-3.7 7-8.2 7a9.3 9.3 0 0 1-2.6-.4L4.4 20.8l1.2-3.5a6.5 6.5 0 0 1-1.8-4.5c0-3.9 3.7-7 8.2-7s8.2 3.1 8.2 7Z" />
          <circle cx="8.4" cy="11.8" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="12" cy="11.8" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="15.6" cy="11.8" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'web':
      return (
        <svg
          style={{ color: skill.color }}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m8.4 8.2-4.1 3.9 4.1 3.9m7.2-7.8 4.1 3.9-4.1 3.9" />
          <path d="M13.8 5.2 10.2 19" />
        </svg>
      );
    case 'design':
      return (
        <svg
          style={{ color: skill.color }}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3.2 19 10l-7 10.4L5 10z" />
          <path d="M12 3.2v17.2" />
          <circle cx="12" cy="11.4" r="1.6" />
        </svg>
      );
    case 'video':
      return (
        <svg
          style={{ color: skill.color }}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2.6" y="6.2" width="12.6" height="11.6" rx="2.2" />
          <path d="m15.2 10.8 5.6-3.3v9l-5.6-3.3z" />
          <path d="M6 3.6 7.8 6.2M10.6 3.6 12.4 6.2" />
        </svg>
      );
  }
}

export function YoyoSpool() {
  return (
    <svg
      className="yoyo-spool"
      viewBox="0 0 54 54"
      focusable="false"
      aria-hidden="true"
      data-animated="true"
    >
      <circle cx="27" cy="27" r="24" fill="#101e33" stroke="#ecfbff" strokeWidth="2.5" />
      <circle cx="27" cy="27" r="18" fill="#508aab" stroke="#a8d8ed" strokeWidth="3" />
      <path
        d="M27 13v7m12 14-6-3m-19 3 6-3"
        fill="none"
        stroke="#e3f6ff"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="27" cy="27" r="4" fill="#0d253b" stroke="#e3f6ff" strokeWidth="2" />
    </svg>
  );
}

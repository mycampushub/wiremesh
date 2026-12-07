/**
 * The studio's social presence.
 *
 * NOTE: only the Facebook handle is verified. The Instagram, YouTube,
 * LinkedIn and Pinterest URLs below follow the same handle pattern —
 * confirm or replace them with the real profile URLs when available
 * (one array, updates the footer, contact page and JSON-LD at once).
 */
export const SOCIALS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/WiremeshDesignStudio",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/wiremeshdesignstudio",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@wiremeshdesignstudio",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/wiremesh-design-studio",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://www.pinterest.com/wiremeshdesignstudio",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="11.5" r="8.6" />
        <path d="M10.9 20.9 12.2 12" />
        <path d="M12.2 12c-.5-1-.1-2.2.9-2.8 1.3-.8 3 .1 3 1.7 0 1.5-1.1 2.7-2.5 2.7-.6 0-1.1-.2-1.4-.6" />
      </svg>
    ),
  },
] as const;

/**
 * A row of circular social-icon buttons — used on dark plates
 * (footer, contact). Hover lifts the disc and turns it champagne.
 */
export default function SocialRow({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "md" | "sm";
}) {
  const disc = size === "sm" ? "h-9 w-9" : "h-10 w-10";
  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {SOCIALS.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Wiremesh Design Studio on ${s.name}`}
            title={`${s.name}`}
            className={`${disc} flex items-center justify-center rounded-full border border-ivory/20 text-ivory/65 transition-all duration-500 hover:-translate-y-0.5 hover:border-champagne/60 hover:text-champagne`}
          >
            {s.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

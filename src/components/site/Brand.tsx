import type { ReactNode } from "react";
import { LocalizedLink } from "./LocalizedLink";

const icons = {
  arrow: <path d="M4 12h16m-7-7 7 7-7 7" />,
  diagonal: <path d="M5 19 19 5M6 5h13v13" />,
  down: <path d="m6 9 6 6 6-6" />,
  globe: <><circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4.2" ry="9.4"/><path d="M3 12h18"/></>,
  menu: <path d="M3 8h18M3 16h18"/>,
  close: <path d="M5 5l14 14M19 5 5 19"/>,
  check: <path d="m4 12 5 5L20 6"/>,
  plus: <path d="M3 12h18M12 3v18"/>,
  reset: <path d="M4 10a8.5 8.5 0 1 1 .7 6M4 4v6h6"/>,
  mic: <><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 1 0 14 0m-7 7v4"/></>,
  group: <><circle cx="9" cy="8" r="3.7"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3 3 0 0 1 0 6m2 4c2.5.5 4 2 4 5"/></>,
  chat: <path d="M21 11.5a9 8.5 0 0 1-9 8.5 10 10 0 0 1-4-.8L3 21l1.4-4.8A8.3 8.3 0 0 1 3 11.5 9 8.5 0 0 1 12 3a9 8.5 0 0 1 9 8.5ZM8 10h8M8 14h5"/>,
  reports: <path d="M4 4v16h17M9 15v-3m5 3V5m5 10V9"/>,
};

export function Icon({ name, className }: {name: keyof typeof icons; className?: string}) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" className={className}
    fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    {icons[name]}
  </svg>;
}

export function Wave() {
  return <span className="l-wave" aria-hidden="true">
    {[8, 16, 24, 13, 20, 10, 5].map((height, index) =>
      <i key={index} style={{height, animationDelay: `${index * 75}ms`}} />)}
  </span>;
}

export function Action({children, href, tone = "blue", icon = "arrow"}: {
  children: ReactNode; href: string; tone?: "blue" | "white" | "glass" | "ink" | "text";
  icon?: "arrow" | "diagonal" | "down";
}) {
  return <LocalizedLink href={href} className={`l-action l-action--${tone}`}>
    {children}<Icon name={icon} />
  </LocalizedLink>;
}

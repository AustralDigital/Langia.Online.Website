"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOGIN_URL, navigationContent } from "@/content/navigation";
import { useSiteLanguage } from "@/hooks/useSiteLanguage";
import { localizedPath, supportedLanguages, type SiteLanguage } from "@/lib/language";
import { Action, Icon } from "./Brand";
import { LocalizedLink as Link } from "./LocalizedLink";

const words = {
  en: ["For business", "Our method", "Get in touch", "Level guidance", "Menu", "Language"],
  es: ["Empresas", "Método", "Hablemos", "Conoce tu nivel", "Menú", "Idioma"],
  pt: ["Empresas", "Método", "Fale conosco", "Descubra seu nível", "Menu", "Idioma"],
};
const languages = { en: "English", es: "Español", pt: "Português" };

export function SiteNavbar({ language: initial, primaryCta }: {
  variant?: "overlay" | "light" | "editorial";
  language?: SiteLanguage;
  primaryCta?: string;
}) {
  const { language, setLanguage } = useSiteLanguage(initial);
  const [panel, setPanel] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(en|es|pt)(?=\/|$)/, "") || "/";
  const copy = navigationContent[language];
  const [business, method, contact, level, menu, languageLabel] = words[language];
  const methodLink = rest === "/" ? "#tailored" : "/#tailored";
  const items = [
    {title: "Blog", href: "/blog"},
    {title: level, href: "/test-your-english-level"},
    ...copy.aboutMenu.items.filter(item => item.href !== "/corporate"),
  ];

  function dismiss() {
    setPanel(null);
    drawer.current?.close();
  }
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onPress = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setPanel(null);
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      header.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
      setPanel(null);
    };
    const onResize = () => {
      if (window.innerWidth >= 1080) drawer.current?.close();
      else setPanel(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    document.addEventListener("pointerdown", onPress);
    document.addEventListener("focusin", onPress);
    document.addEventListener("keydown", onEscape);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPress);
      document.removeEventListener("focusin", onPress);
      document.removeEventListener("keydown", onEscape);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const switcher = supportedLanguages.map(lang =>
    <Link key={lang} href={localizedPath(lang, rest)} lang={lang}
      hrefLang={lang} aria-current={lang === language ? "page" : undefined}
      onClick={() => {setLanguage(lang); dismiss();}}>
      {languages[lang]}{language === lang && <Icon name="check" />}
    </Link>
  );
  function links(list: readonly {title: string; href: string}[]) {
    return list.map(item => <Link key={item.href} href={item.href} onClick={dismiss}>
      {item.title}<Icon name="diagonal" />
    </Link>);
  }
  function dropdown(id: string, label: string, contents: React.ReactNode, locale = false) {
    const open = panel === id;
    return <div className="l-dropdown" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setPanel(current => current === id ? null : current);
    }}>
      <button type="button" className="l-disclosure" aria-controls={id} aria-expanded={open}
        aria-label={locale ? `${languageLabel}, ${languages[language]}` : undefined}
        onClick={() => setPanel(open ? null : id)}>
        {locale && <Icon name="globe" />}{label}<Icon name="down" />
      </button>
      <div id={id} className="l-flyout" hidden={!open}>{contents}</div>
    </div>;
  }
  const logo = <Link className="l-logo" href="/" onClick={dismiss}>
    <Image src="/images/logo-lockup.svg" alt="Langia" width={4160} height={1908} priority />
  </Link>;

  return <header ref={header} className={`l-header${scrolled ? " is-down" : ""}`}>
    <div className="l-wrap l-headrow">
      {logo}
      <nav aria-label={menu} className="l-desktop">
        <Link href="/corporate" aria-current={rest === "/corporate" ? "page" : undefined} onClick={dismiss}>{business}</Link>
        {dropdown("program-options", copy.programs, links(copy.programsMenu.items))}
        <Link href={methodLink} onClick={dismiss}>{method}</Link>
        {dropdown("resources", copy.resources, links(items))}
      </nav>
      <div className="l-utilities">
        {dropdown("languages", language.toUpperCase(), switcher, true)}
        <a href={LOGIN_URL} className="l-login">{copy.login}</a>
        <Action href="/contact" tone="ink" icon="diagonal">{primaryCta ?? contact}</Action>
        <button className="l-menu" type="button" aria-label={copy.mobileMenuLabel} aria-haspopup="dialog"
          onClick={() => {setPanel(null); drawer.current?.showModal();}}><Icon name="menu" /></button>
      </div>
    </div>
    <dialog ref={drawer} aria-label={menu} className="l-drawer">
      <div className="l-wrap">
        <div className="l-headrow">{logo}
          <button className="l-menu" type="button" aria-label={copy.closeMenuLabel} onClick={dismiss}><Icon name="close" /></button>
        </div>
        <nav aria-label={menu}>
          <Link href="/corporate" onClick={dismiss}>{business}<Icon name="diagonal"/></Link>
          <details><summary>{copy.programs}<Icon name="plus"/></summary>{links(copy.programsMenu.items)}</details>
          <Link href={methodLink} onClick={dismiss}>{method}<Icon name="diagonal"/></Link>
          <details><summary>{copy.resources}<Icon name="plus"/></summary>{links(items)}</details>
          <Link href="/contact" onClick={dismiss}>{contact}<Icon name="diagonal"/></Link>
          <a href={LOGIN_URL}>{copy.login}<Icon name="diagonal"/></a>
        </nav>
        <div className="l-mobile-lang">{switcher}</div>
      </div>
    </dialog>
  </header>;
}

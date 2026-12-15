"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { LocalizedLink as Link } from "./LocalizedLink";
import { Icon } from "./Brand";
import { LOGIN_URL, navigationContent } from "@/content/navigation";
import { useSiteLanguage } from "@/hooks/useSiteLanguage";
import { localizedPath, supportedLanguages, type SiteLanguage } from "@/lib/language";

export function SiteFooter({ language: initial }: { language?: SiteLanguage } = {}) {
  const {language, setLanguage} = useSiteLanguage(initial);
  const copy = navigationContent[language];
  const rest = usePathname().replace(/^\/(en|es|pt)(?=\/|$)/, "") || "/";
  return (
    <footer className="l-foot">
      <div className="l-wrap">
        <div className="l-foot-top">
          <div className="l-foot-logo">
            <Link href="/"><Image src="/images/logo-white.svg" width={220} height={100} alt="Langia"/></Link>
            <p>{copy.footer.brandLine}</p>
            <a href={LOGIN_URL}>{copy.login} <Icon name="diagonal" /></a>
          </div>
          {copy.footer.columns.map(column =>
            <div key={column.title}>
              <h2>{column.title}</h2>
              {column.links.map(({href,label}) => <Link key={href} href={href}>{label}</Link>)}
            </div>
          )}
        </div>
        <div className="l-foot-end">
          <p>© {new Date().getFullYear()} Langia Language Solutions LLC. {copy.footer.copyright}</p>
          <div role="group" aria-label={copy.footer.languageLabel}><Icon name="globe" />
            {supportedLanguages.map(item => <Link key={item} lang={item} hrefLang={item}
              aria-current={language === item ? "page" : undefined} href={localizedPath(item, rest)}
              onClick={() => setLanguage(item)}>{item.toUpperCase()}</Link>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

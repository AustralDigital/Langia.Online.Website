"use client";

import { SiteNavbar } from "@/components/site/SiteNavbar";
import { premiumHomepageContent } from "@/content/premium-homepage";
import { useSiteLanguage } from "@/hooks/useSiteLanguage";
import type { SiteLanguage } from "@/lib/language";
import { HomeFooter } from "./HomeFooter";
import { Business, HomeQuestions, ProgramCollection } from "./LearningSections";
import { PremiumHero, ProfessionalWorld } from "./PremiumHero";
import { TailoredShowcase } from "./TailoredShowcase";

export function EditorialHomepage({language: initial}: {language?: SiteLanguage} = {}) {
  const {language} = useSiteLanguage(initial);
  const copy = premiumHomepageContent[language];

  return <div className="l-home">
    <a href="#main-content" className="l-skip">{copy.skip}</a>
    <SiteNavbar language={language}/>
    <main id="main-content" tabIndex={-1}>
      <PremiumHero copy={copy.hero} />
      <ProfessionalWorld caption={copy.hero.caption} />
      <Business copy={copy.business} />
      <ProgramCollection copy={copy.programs} />
      <TailoredShowcase copy={copy.method} />
      <HomeQuestions copy={copy.faq} />
    </main>
    <HomeFooter copy={copy.closing} />
  </div>;
}

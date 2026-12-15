import { Action } from "@/components/site/Brand";
import { SiteFooter } from "@/components/site/SiteFooter";
import type { PremiumHomeCopy } from "@/content/premium-homepage";
import { Reveal } from "./PremiumPrimitives";

export function HomeFooter({ copy }: {copy: PremiumHomeCopy["closing"]}) {
  return <>
    <section className="l-closing">
      <Reveal className="l-wrap">
        <h2>{copy.title}</h2>
        <div className="l-actions">
          <Action href="/contact" icon="diagonal">{copy.contact}</Action>
          <Action href="/test-your-english-level" tone="glass">{copy.level}</Action>
        </div>
      </Reveal>
    </section>
    <SiteFooter />
  </>;
}

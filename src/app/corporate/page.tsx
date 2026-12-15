"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/home/PremiumPrimitives";
import { Action, Icon, Wave } from "@/components/site/Brand";
import { PageHero } from "@/components/site/MarketingPrimitives";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNavbar } from "@/components/site/SiteNavbar";
import { commonContent } from "@/content/common";
import { pagesContent } from "@/content/pages";
import { useSiteLanguage } from "@/hooks/useSiteLanguage";

const images = [
  "/images/marketing-2026/programs/langia-online-global-presentation.webp",
  "/images/marketing-2026/shared/about-human-led-design.webp",
  "/images/marketing-2026/editorial/choose-english-program-destinations.webp",
  "/images/marketing-2026/shared/independent-educator-remote-work.webp",
];
const interests = ["corporate", "translation", "localization", "interpreting"];
const proposal = "/contact?interest=corporate#contact-form";

const businessCopy = {
  en: {
    hero: "Language training for the work your team does.",
    body: "From sales calls to technical support, your team practices the conversations you need them to handle. You get a clear view of attendance, progress and teacher feedback.",
    alt: "A team reviewing an architectural model together",
    services: "Choose the support you need.",
    plan: "From the first assessment to your first report.",
    explore: "What’s in a training plan?",
    example: "Try a sample lesson",
  },
  es: {
    hero: "Idiomas para el día a día de tu equipo.",
    body: "Desde llamadas de ventas hasta soporte técnico, tu equipo practica las conversaciones que necesita dominar. Tú recibes informes de asistencia, avances y comentarios de los profesores.",
    alt: "Un equipo revisa una maqueta de arquitectura",
    services: "Elige el servicio que necesitas.",
    plan: "De la evaluación inicial al primer informe.",
    explore: "¿Qué incluye un plan de formación?",
    example: "Prueba una clase",
  },
  pt: {
    hero: "Idiomas para o dia a dia da sua equipe.",
    body: "De ligações de vendas a suporte técnico, sua equipe pratica as conversas que precisa dominar. Você recebe relatórios de presença, progresso e feedback dos professores.",
    alt: "Uma equipe avalia uma maquete de arquitetura",
    services: "Escolha o serviço que você precisa.",
    plan: "Da avaliação inicial ao primeiro relatório.",
    explore: "O que faz parte do plano de treinamento?",
    example: "Experimente uma aula",
  },
};

export default function CorporatePage() {
  const { language } = useSiteLanguage();
  const [selected, setSelected] = useState(0);
  const page = pagesContent[language].corporate.corporatePage;
  if (!page) throw new Error("Missing corporate copy");
  const copy = businessCopy[language];
  const common = commonContent[language];
  const current = page.services.cards[selected];

  return <div className="l-corporate">
    <SiteNavbar language={language} />
    <main className="langia-page">
      <PageHero eyebrow={page.hero.eyebrow} title={copy.hero} body={copy.body}
        actions={<>
          <Action href={proposal} icon="diagonal">{page.hero.primaryCta}</Action>
          <Action href="#services" tone="glass" icon="down">{page.hero.secondaryCta}</Action>
        </>}
        image={{src:"/images/marketing-2026/corporate/global-team-presentation.webp",alt:copy.alt}}
        facts={page.hero.quickFacts} />
      <section id="services" className="l-section">
        <Reveal className="l-wrap">
          <p className="l-kicker"><Wave/>{page.services.eyebrow}</p>
          <h2>{copy.services}</h2>
          <div className="l-selector" role="group" aria-label={page.services.eyebrow}>
            {page.services.cards.map((card, i) =>
              <button key={card.title} type="button" aria-pressed={selected === i}
                aria-controls="service-detail" onClick={() => setSelected(i)}>{card.title}</button>
            )}
          </div>
          <div className="l-service" id="service-detail" aria-live="polite">
            <div className="l-service-photo">
              <Image key={images[selected]} src={images[selected]} alt="" fill sizes="(max-width: 760px) 100vw, 43vw"/>
            </div>
            <div className="l-service-detail" key={selected}>
              <h3>{current.title}</h3>
              <p>{current.body}</p>
              <Action href={`/contact?interest=${interests[selected]}#contact-form`} icon="diagonal">{page.proposal.cta}</Action>
            </div>
          </div>
        </Reveal>
      </section>
      <section className="l-section l-process">
        <Reveal className="l-wrap">
          <p className="l-kicker"><Wave />{page.process.eyebrow}</p>
          <h2>{copy.plan}</h2>
          <ol>{page.process.steps.map((item,i) => <li key={item.title}>
            <span>0{i+1}</span><h3>{item.title}</h3><p>{item.body}</p>
          </li>)}</ol>
          <Action href="/#global-english" tone="white">{copy.example}</Action>
        </Reveal>
      </section>
      <section className="l-section">
        <Reveal className="l-wrap l-questions">
          <div>
            <p className="l-kicker"><Wave/>Langia TailorED</p>
            <h2>{copy.explore}</h2>
            <p>{page.tailored.body}</p>
          </div>
          <div>
            {[page.who, page.formats, page.training, page.tracking].map(section =>
              <details key={section.title} name="plan">
                <summary>{section.eyebrow}<Icon name="plus"/></summary>
                <p>{section.body}</p>
                {section === page.formats && <p>{page.formats.delivery.join(" · ")}</p>}
                <ul>{section.cards.map(item =>
                  <li key={item.title}><strong>{item.title}</strong> — {item.body}</li>
                )}</ul>
              </details>)}
            <details name="plan">
              <summary>{page.useCases.eyebrow}<Icon name="plus"/></summary>
              <p><strong>{common.useCases}</strong><br/>{page.useCases.useCases.join(" · ")}</p>
              <p><strong>{common.industries}</strong><br/>{page.useCases.industries.join(" · ")}</p>
            </details>
          </div>
        </Reveal>
      </section>
      <section className="l-section l-business-faq">
        <Reveal className="l-wrap l-questions">
          <div><p className="l-kicker"><Wave/>{page.faq.eyebrow}</p><h2>{page.faq.title}</h2></div>
          <div>{page.faq.items.map(item => <details key={item.title} name="faq">
            <summary>{item.title}<Icon name="plus"/></summary><p>{item.body}</p>
          </details>)}</div>
        </Reveal>
      </section>
      <section className="l-closing">
        <Reveal className="l-wrap">
          <div><h2>{page.finalCta.title}</h2><p>{page.proposal.body}</p></div>
          <Action href={proposal} icon="diagonal">{page.proposal.cta}</Action>
        </Reveal>
      </section>
    </main>
    <SiteFooter />
  </div>;
}

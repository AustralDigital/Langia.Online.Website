import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PremiumHomeCopy } from "@/content/premium-homepage";
import { Action, Icon, Wave } from "@/components/site/Brand";
import { LocalizedLink as Link } from "@/components/site/LocalizedLink";
import { Reveal } from "./PremiumPrimitives";

const programs = [
  ["Langia Online", "langia-online", "/images/langia-editorial/live-learning.webp"],
  ["Talkin’ Club", "talkin-club", "/images/marketing-2026/programs/talkin-club-natural-connection.webp"],
  ["Test Prep", "test-prep", "/images/marketing-2026/programs/test-prep-campus-readiness.webp"],
  ["Kids & Teens", "langia-4-kids-n-teens", "/images/marketing-2026/programs/kids-family-discovery-desktop.webp"],
];
const services = ["translation", "localization", "interpreting"];
const icons = ["group","chat","reports"] as const;

export function Business({copy}: {copy: PremiumHomeCopy["business"]}) {
  return <section id="business" className="l-business l-section">
    <Reveal className="l-split l-wrap">
      <div className="l-scene">
        <Image fill src="/images/langia-editorial/global-team.webp" alt={copy.alt}
          sizes="(max-width: 900px) 100vw, 47vw" />
      </div>
      <div className="l-intro">
        <p className="l-kicker"><Wave/> Langia Corporate</p>
        <h2>{copy.title}</h2>
        <p>{copy.body}</p>
        <div className="l-points">
          {copy.points.map(([title,body], i) => <details name="business" key={title}>
            <summary><Icon name={icons[i]} />{title}<Icon name="plus" /></summary>
            <p>{body}</p>
          </details>)}
        </div>
        <div className="l-actions">
          <Action href="/contact?interest=corporate#contact-form" icon="diagonal">{copy.action}</Action>
          <Action tone="text" href="/corporate">{copy.more}</Action>
        </div>
      </div>
    </Reveal>
    <div className="l-wrap l-services">
      <h3>{copy.serviceTitle}</h3>
      {copy.services.map((title, i) =>
        <Link key={title} href={`/contact?interest=${services[i]}#contact-form`}>{title}<Icon name="diagonal" /></Link>
      )}
    </div>
  </section>;
}

export function ProgramCollection({copy}: {copy: PremiumHomeCopy["programs"]}) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({start:true,end:false});
  useEffect(() => {
    const node = track.current;
    if (!node) return;
    function update() {
      if (!node) return;
      const start = node.scrollLeft < 2;
      const end = node.scrollWidth - node.scrollLeft - node.clientWidth < 2;
      setEdges(old => old.start === start && old.end === end ? old : {start,end});
    }
    update();
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    resize?.observe(node);
    node.addEventListener("scroll", update, {passive:true});
    return () => { resize?.disconnect(); node.removeEventListener("scroll",update); };
  }, []);
  function move(direction: number) {
    const node = track.current;
    if (!node) return;
    const step = node.children[1].getBoundingClientRect().left - node.children[0].getBoundingClientRect().left;
    node.scrollBy({left: direction * step});
  }
  return <section id="programs" className="l-section l-programs">
    <Reveal className="l-wrap">
      <div className="l-program-head">
        <div>
          <p className="l-kicker"><Wave/>{copy.label}</p>
          <h2>{copy.title}</h2>
        </div>
        <Action tone="text" href="/programs">{copy.all}</Action>
      </div>
      <div className="l-track" ref={track}>
        {programs.map(([title, slug, photo], index) =>
          <Link href={`/programs/${slug}`} key={slug}>
            <div><Image fill src={photo} alt="" sizes="(max-width: 680px) 85vw, (max-width: 1000px) 46vw, 24vw" /></div>
            <h3>{title}<Icon name="diagonal" /></h3>
            <p>{copy.descriptions[index]}</p>
          </Link>
        )}
      </div>
      <div className="l-slide-actions">
        <button aria-label={copy.previous} disabled={edges.start} onClick={() => move(-1)}><Icon name="arrow" /></button>
        <button aria-label={copy.next} disabled={edges.end} onClick={() => move(1)}><Icon name="arrow" /></button>
      </div>
    </Reveal>
  </section>;
}

export function HomeQuestions({copy}: {copy: PremiumHomeCopy["faq"]}) {
  return <section id="faq" className="l-section">
    <Reveal className="l-wrap l-questions">
      <div>
        <p className="l-kicker"><Wave/>{copy.label}</p>
        <h2>{copy.title}</h2>
        <Action href="/contact" tone="text">{copy.cta}</Action>
      </div>
      <div>{copy.items.map(([question,answer]) =>
        <details name="faq" key={question}>
          <summary>{question}<Icon name="plus"/></summary>
          <p>{answer}</p>
        </details>
      )}</div>
    </Reveal>
  </section>;
}

import Image from "next/image";
import type { PremiumHomeCopy } from "@/content/premium-homepage";
import { Action, Wave } from "@/components/site/Brand";

const companies = [
  ["Microsoft", 136, 30], ["Pepsico", 128, 38], ["Bancoldex", 132, 28],
  ["Turnitin", 120, 36], ["Cummins", 47, 42], ["Lululemon", 138, 28],
] as const;

const flags = [
  <g key="en"><path fill="#214993" d="M0 0h24v24H0z"/><path stroke="white" strokeWidth="5" d="m0 0 24 24M24 0 0 24"/><path stroke="#e72943" strokeWidth="2" d="m0 0 24 24M24 0 0 24"/><path stroke="white" strokeWidth="8" d="M12 0v24M0 12h24"/><path stroke="#e72943" strokeWidth="4.5" d="M12 0v24M0 12h24"/></g>,
  <g key="es"><path fill="#d71d33" d="M0 0h24v24H0z"/><path fill="#ffd040" d="M0 6h24v12H0z"/><path stroke="#c82b35" strokeWidth="1" fill="white" d="M6 10h4v4l-2 1-2-1zM6 8h4"/><path stroke="#254f98" d="M8 10v4"/></g>,
  <g key="fr"><path fill="white" d="M0 0h24v24H0z"/><path fill="#164b9b" d="M0 0h8v24H0z"/><path fill="#f23344" d="M16 0h8v24h-8z"/></g>,
  <g key="pt"><path fill="#169b58" d="M0 0h24v24H0z"/><path fill="#ffdc38" d="M1 12 12 5l11 7-11 7z"/><circle fill="#153682" cx="12" cy="12" r="4.6"/><path fill="none" stroke="white" d="M7.6 11q5-1 8.4 3"/></g>,
];

function Conversation() {
  return <div className="l-conversation" aria-hidden="true">
    <svg viewBox="0 0 1000 1000" fill="none" className="l-orbit">
      <path d="M811 242C1190 207 1046 722 648 832C153 970 -26 773 150 571C196 515 225 490 265 460" stroke="white" strokeWidth="2.5" pathLength="1" />
      <circle cx="125" cy="602" r="8" fill="#ffbd36"/>
      <circle cx="811" cy="242" r="7" fill="#fff"/>
    </svg>
    <span className="l-bubble l-hello" lang="en"><Wave/>Hello!</span>
    <span className="l-bubble l-hola" lang="es"><Wave/>¡Hola!</span>
  </div>;
}

export function PremiumHero({ copy }: { copy: PremiumHomeCopy["hero"] }) {
  return (
    <section className="l-hero" aria-labelledby="home-title">
      <div className="l-sky">
        <Image src="/images/langia-editorial/skyline.webp" alt="" fill priority unoptimized
          className="l-photo" />
        <Conversation />
      </div>
      <div className="l-wrap l-hero-inner">
        <div className="l-hero-copy">
          <p className="l-kicker"><Wave /> Langia Language Solutions</p>
          <h1 id="home-title">
            <span>{copy.headline} </span>
            <span>{copy.lead && `${copy.lead} `}<em>{copy.focus}</em></span>
          </h1>
          <p className="l-description">{copy.body}</p>
          <div className="l-actions">
            <Action href="/corporate">{copy.primary}</Action>
            <Action href="#programs" tone="glass" icon="down">{copy.secondary}</Action>
          </div>
          <ul className="l-languages">
            {copy.languages.map((label, i) => <li key={label}>
              <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24">{flags[i]}</svg>{label}
            </li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ProfessionalWorld({ caption }: { caption: string }) {
  return (
    <section className="l-wrap l-employers" aria-label={caption}>
      <p>{caption}</p>
      <ul>{companies.map(([name, width, height]) => (
        <li key={name}>
          <Image unoptimized src={`/images/Home/Home-Companies/${name}.png`}
            alt={name === "Pepsico" ? "PepsiCo" : name} width={width * 2} height={height * 2}
            style={{maxWidth: width, height}} />
        </li>
      ))}</ul>
    </section>
  );
}

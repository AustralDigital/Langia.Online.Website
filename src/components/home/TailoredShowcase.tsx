import { useRef, useState } from "react";
import type { PremiumHomeCopy } from "@/content/premium-homepage";
import { Action, Icon, Wave } from "@/components/site/Brand";
import { Reveal } from "./PremiumPrimitives";

const replies = [
  "I’ll check with the team and let you know.",
  "I’ll confirm the date with you by 3 p.m. today.",
  "We should be able to deliver by Friday.",
];
const methodVideo = process.env.NEXT_PUBLIC_LANGIA_METHOD_VIDEO_URL?.trim();

export function TailoredShowcase({ copy }: {copy: PremiumHomeCopy["method"]}) {
  const [answer, choose] = useState<number | null>(null);
  const first = useRef<HTMLButtonElement>(null);
  return (
    <section className="l-method" id="tailored">
      <Reveal className="l-wrap l-split">
        <div className="l-intro">
          <p className="l-kicker"><Wave/> Langia TailorED</p>
          <h2>{copy.title}</h2>
          <p>{copy.body}</p>
          <Action href="/about" tone="white">{copy.action}</Action>
          {methodVideo && <video controls playsInline preload="none"
            poster="/images/langia-editorial/live-learning.webp" aria-label="Langia TailorED" src={methodVideo} />}
        </div>
        <div id="global-english" className="l-lesson">
          <div className="l-meta"><span><Icon name="chat" />{copy.label}</span>{copy.level}</div>
          <h3 id="scenario">{copy.prompt}</h3>
          <div role="group" aria-labelledby="scenario">
            {replies.map((reply, i) => (
              <button type="button" key={reply} ref={i === 0 ? first : undefined}
                lang="en" aria-pressed={answer === i} onClick={() => choose(i)}
                className={i === 1 ? "l-correct" : ""}>
                <span>{String.fromCharCode(65 + i)}</span>{reply}
                {answer === i && <Icon name={i === 1 ? "check" : "reset"} />}
              </button>
            ))}
          </div>
          <div role="status" aria-atomic="true">
            {answer === null ? <p>{copy.listening}</p> : (
              <div className="l-response" key={answer}>
                <p><strong>{answer === 1 ? copy.good : copy.improve}</strong> {copy.feedback[answer]}</p>
                <button type="button" onClick={() => { choose(null); first.current?.focus(); }}>
                  <Icon name="reset" />{copy.again}
                </button>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

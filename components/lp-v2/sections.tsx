import Image from "next/image";
import { enabledCategories, type CategoryId } from "@/content/categories";
import { lpCopy, lpSettlements } from "@/content/lp-v2";
import { attorney } from "@/content/team";
import { localePath, type Locale } from "@/lib/i18n";
import { ReviewButton } from "@/components/client/review-button";
import { Dock } from "./dock";
import { Icon, type IconName } from "./icon";
import { SettlementReel } from "./settlement-reel";
import { CallButton, Kicker, LangButton, Logo, StartButton } from "./ui";

/** Landing page /lp-v2, top to bottom. Styles: app/[lang]/(site)/lp-v2/lp-v2.css. */

type Props = { lang: Locale };

/** The mobile CTA bar shows between these two elements. */
const HERO_ACTIONS_ID = "lp-hero-actions";
const CLOSING_ID = "lp-closing";

const TRUST_ICONS: IconName[] = ["money", "shield", "clock", "globe"];

const CATEGORY_ICONS: Record<CategoryId, IconName> = {
  car: "car",
  truck: "truck",
  work: "job",
  fall: "fall",
  dog: "dog",
  medical: "care",
  other: "other",
};

export function Header({ lang }: Props) {
  const c = lpCopy[lang];
  return (
    <header>
      <div className="wrap top">
        <Logo lang={lang} />
        <nav aria-label={c.nav.label}>
          <a href="#results">{c.nav.results}</a>
          <a href="#reviews">{c.nav.reviews}</a>
          <a href="#how">{c.nav.how}</a>
          <a href="#faq">{c.nav.faq}</a>
        </nav>
        <div className="tools">
          <LangButton lang={lang} />
          <CallButton lang={lang} location="header" className="headcall" />
          <StartButton lang={lang} source="header">
            {c.getStarted}
          </StartButton>
        </div>
      </div>
    </header>
  );
}

export function Hero({ lang }: Props) {
  const h = lpCopy[lang].hero;
  return (
    <section className="hero">
      <div className="wrap intro">
        <div className="copy">
          <Kicker>{h.kicker}</Kicker>
          <h1>
            {h.titleLines.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
            <em>{h.titleHighlight}</em>
          </h1>
          <p className="lead">{h.lead}</p>
          <div className="actions" id={HERO_ACTIONS_ID}>
            <StartButton lang={lang} source="hero" />
            <CallButton lang={lang} location="hero" className="ghost" />
          </div>
        </div>
        <div className="life">
          <Image src="/lp-v2/family.webp" alt="" width={1050} height={1050} priority sizes="(max-width: 760px) 100vw, 44vw" />
          <a href="#results">
            {h.explore} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function TrustBar({ lang }: Props) {
  return (
    <div className="trust">
      <div className="wrap four">
        {lpCopy[lang].trust.map((item, i) => (
          <div key={item.title}>
            <Icon name={TRUST_ICONS[i]} />
            <div>
              <b>{item.title}</b>
              <span>{item.body}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Settlements({ lang }: Props) {
  const r = lpCopy[lang].results;
  return (
    <section className="band center payouts" aria-labelledby="result-title" id="results">
      <div className="wrap">
        <Kicker>{r.kicker}</Kicker>
        <h2 id="result-title">{r.title}</h2>
        <p className="sub">{r.sub}</p>
        <SettlementReel
          items={lpSettlements.map((s) => ({ amount: s.amount, label: s.caseType[lang], image: s.image }))}
          t={r}
        />
        <small>{r.disclaimer}</small>
        <StartButton lang={lang} source="results">
          {r.cta}
        </StartButton>
      </div>
    </section>
  );
}

export function Reviews({ lang }: Props) {
  const r = lpCopy[lang].reviews;
  return (
    <section className="voices" aria-labelledby="review-title" id="reviews">
      <div className="wrap">
        <div className="reviewHead">
          <div>
            <Kicker>{r.kicker}</Kicker>
            <h2 id="review-title">{r.title}</h2>
          </div>
          <div className="score">
            <div>
              <strong>
                4.9<span>/5</span>
              </strong>
              {/* Direct siblings: the CSS trims the last star (svg:last-child) to read 4.9. */}
              <span className="goldStars" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} />
                ))}
              </span>
            </div>
            <span>{r.count}</span>
          </div>
        </div>
        <div className="quotes">
          {r.items.map((item) => (
            <figure key={item.name}>
              <div className="quotation" aria-hidden="true">
                “
              </div>
              <blockquote>{item.quote}</blockquote>
              <figcaption>
                <span className="initials" aria-hidden="true">
                  {initials(item.name)}
                </span>
                <div>
                  <b>{item.name}</b>
                  <span>
                    {item.caseType} · {item.place}
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        {r.origin && <p className="origin">{r.origin}</p>}
      </div>
    </section>
  );
}

/** Each card opens the case review with its injury type already chosen. */
export function InjuryTypes({ lang }: Props) {
  const c = lpCopy[lang];
  return (
    <section className="wrap band split" id="injuries">
      <div>
        <Kicker>{c.injuries.kicker}</Kicker>
        <h2>{c.injuries.title}</h2>
        <p>{c.injuries.body}</p>
        <div className="help">
          {c.callPrompt} <CallButton lang={lang} location="accident_types" />
        </div>
      </div>
      <div className="options">
        {enabledCategories.map((id) => (
          <ReviewButton key={id} lang={lang} source="accident_types" category={id} className="pick">
            <Icon name={CATEGORY_ICONS[id]} />
            <span>{c.injuries.types[id]}</span>
          </ReviewButton>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks({ lang }: Props) {
  const h = lpCopy[lang].how;
  return (
    <section className="dark band" id="how">
      <div className="wrap">
        <Kicker>{h.kicker}</Kicker>
        <h2>{h.title}</h2>
        <div className="thirds">
          {h.steps.map((step, i) => (
            <div key={step.title}>
              <span className="round">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Attorney({ lang }: Props) {
  const a = lpCopy[lang].attorney;
  return (
    <section id="attorney" className="wrap band profile">
      {attorney.photo && (
        <Image
          src={attorney.photo.src}
          width={attorney.photo.width}
          height={attorney.photo.height}
          alt={attorney.name}
          sizes="(max-width: 760px) 26vw, 320px"
        />
      )}
      <div>
        <Kicker>{a.kicker}</Kicker>
        <h2>{attorney.name}</h2>
        <h3>{a.role} · Whyte Law, PLLC</h3>
        <p>{a.bio}</p>
        <b className="cred">
          <Icon name="law" />
          {a.credential}
        </b>
      </div>
    </section>
  );
}

export function Faqs({ lang }: Props) {
  const f = lpCopy[lang].faq;
  return (
    <section className="soft band" id="faq">
      <div className="wrap split">
        <div>
          <Kicker>{f.kicker}</Kicker>
          <h2>{f.title}</h2>
        </div>
        <div className="questions">
          {f.items.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <Icon name="plus" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingCta({ lang }: Props) {
  const c = lpCopy[lang].closing;
  return (
    <section className="dark band center finish" id={CLOSING_ID}>
      <div className="wrap">
        <h2>{c.title}</h2>
        <p>{c.body}</p>
        <div className="actions">
          <StartButton lang={lang} source="final_cta" />
          <CallButton lang={lang} location="final_cta" className="ghost" />
        </div>
      </div>
    </section>
  );
}

export function Footer({ lang }: Props) {
  const f = lpCopy[lang].footer;
  return (
    <footer>
      <div className="wrap">
        <div className="foottop">
          <Logo lang={lang} tone="white" />
          <LangButton lang={lang} />
          <CallButton lang={lang} location="footer" />
        </div>
        <p>{f.legal}</p>
        <p>
          {f.addresses.map((line, i) => (
            <span key={line}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </p>
        <div className="policies">
          {(["privacy", "terms", "disclaimer"] as const).map((key) => (
            <a key={key} href={localePath(lang, `/${key}`)} target="_blank" rel="noopener noreferrer">
              {f.policies[key]}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/** Mobile CTA bar: between the hero buttons and the closing CTA. */
export function MobileBar({ lang }: Props) {
  return (
    <Dock startId={HERO_ACTIONS_ID} endId={CLOSING_ID}>
      <StartButton lang={lang} source="mobile_bar" />
      <CallButton lang={lang} location="mobile_bar" className="mobilecall" />
    </Dock>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M12 1.6l3.23 6.78 7.48.97-5.48 5.27 1.39 7.4L12 18.4l-6.62 3.62 1.39-7.4L1.29 9.35l7.48-.97Z"
      />
    </svg>
  );
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("");

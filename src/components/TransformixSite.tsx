"use client";

import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  content,
  trustedLogos,
  type Agent,
  type Locale,
  type Theme,
} from "@/data/content";

const heroFaces = [1, 2, 3, 4, 5];

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
    </svg>
  );
}

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === "light" ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function SocialIcon({ kind }: { kind: "twitter" | "linkedin" | "facebook" }) {
  const paths = {
    twitter:
      "M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.9 3.7A11.3 11.3 0 0 1 3.7 4.6a4 4 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.8-.5a4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.1a11.3 11.3 0 0 0 6.1 1.8c7.3 0 11.4-6.1 11.4-11.4v-.5c.8-.6 1.5-1.3 2-2.1z",
    linkedin:
      "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21H9z",
    facebook:
      "M15 8h-2c-.6 0-1 .4-1 1v2h3l-.5 3H12v7H9v-7H7v-3h2V8.5C9 6 10.6 4.5 13 4.5c1 0 2 .2 2 .2V8z",
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[kind]} />
    </svg>
  );
}

function AgentCard({
  agent,
  expanded,
  onExpand,
  visit,
}: {
  agent: Agent;
  expanded: boolean;
  onExpand: () => void;
  visit: string;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const style = {
    "--agent": agent.color,
    "--agent-soft": agent.softColor,
  } as CSSProperties;

  const revealFullCard = () => {
    const card = cardRef.current;
    const scroller = card?.parentElement;
    if (!card || !scroller || !expanded) return;

    const cardBounds = card.getBoundingClientRect();
    const scrollerBounds = scroller.getBoundingClientRect();
    const safeGap = 14;
    let distance = 0;

    if (cardBounds.right > scrollerBounds.right - safeGap) {
      distance = cardBounds.right - scrollerBounds.right + safeGap;
    } else if (cardBounds.left < scrollerBounds.left + safeGap) {
      distance = cardBounds.left - scrollerBounds.left - safeGap;
    }

    if (distance !== 0)
      scroller.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <article
      ref={cardRef}
      className="agent-card"
      data-expanded={expanded}
      style={style}
      tabIndex={0}
      onMouseEnter={onExpand}
      onFocus={onExpand}
      onClick={onExpand}
      onTransitionEnd={(event) => {
        if (event.propertyName === "width") revealFullCard();
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onExpand();
        }
      }}
    >
      <div className="agent-card-inner" dir="ltr">
        <div className="agent-rail">
          <Image
            src={agent.cardImage}
            alt=""
            fill
            sizes="164px"
            className="agent-image"
          />
          <div className="agent-tint" />
          <span className="rail-line" />
          <strong>{agent.name}</strong>
        </div>
        <div className="agent-detail" dir="auto">
          <Image
            src={agent.cardImage}
            alt=""
            fill
            sizes="356px"
            className="agent-detail-image"
          />
          <div className="detail-gradient" />
          <div className="detail-copy">
            <div className="detail-name">
              <span>{agent.name}</span>
              <i />
            </div>
            <h3>{agent.title}</h3>
            <div className="detail-points">
              {agent.details.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
            <button type="button" className="glass-button">
              {visit}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function TransformixSite() {
  const [locale, setLocale] = useState<Locale>("ar");
  const [theme, setTheme] = useState<Theme>("light");
  const [expanded, setExpanded] = useState<string | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const copy = useMemo(() => content[locale], [locale]);
  const curvedAgents = useMemo(() => {
    const order = ["thaki", "areef", "gawdat", "nadeem", "faheem"];
    return order.map((id) => copy.agents.find((agent) => agent.id === id)!);
  }, [copy.agents]);

  useEffect(() => {
    const savedLocale = localStorage.getItem("transformix-locale");
    const savedTheme = localStorage.getItem("transformix-theme");
    const frame = requestAnimationFrame(() => {
      if (savedLocale === "ar" || savedLocale === "en") setLocale(savedLocale);
      if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("transformix-locale", locale);
    localStorage.setItem("transformix-theme", theme);
  }, [locale, theme]);

  const handleHeroPointer = (event: React.PointerEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect || !heroRef.current) return;
    heroRef.current.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    heroRef.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <main className="site-shell" dir={locale === "ar" ? "rtl" : "ltr"}>
      <section
        id="home"
        ref={heroRef}
        className="hero grid-surface"
        onPointerMove={handleHeroPointer}
        onPointerLeave={() => {
          heroRef.current?.style.setProperty("--mx", "50%");
          heroRef.current?.style.setProperty("--my", "42%");
        }}
      >
        <div className="hero-glow" />
        <nav className="nav" aria-label={copy.nav.home}>
          <div className="nav-brand">
            <Image
              src="/assets/nav-logo.png"
              alt="Transformix AI Tools"
              width={2170}
              height={725}
              priority
            />
            <span />
            <div className="nav-links">
              <a href="#home">{copy.nav.home}</a>
              <a href="#platforms">{copy.nav.platforms}</a>
              <a href="#contact">{copy.nav.contact}</a>
            </div>
          </div>
          <div className="nav-actions">
            <button
              className="icon-button"
              type="button"
              aria-label={copy.nav.theme}
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              <ThemeIcon theme={theme} />
            </button>
            <button
              className="icon-button"
              type="button"
              aria-label={copy.nav.language}
              onClick={() => setLocale(locale === "ar" ? "en" : "ar")}
            >
              <GlobeIcon />
            </button>
            <a className="pill-button" href="#contact">
              {copy.nav.contact}
            </a>
          </div>
        </nav>
        <div className="hero-content">
          <h1>{copy.hero}</h1>
          <a className="pill-button" href="#contact">
            {copy.nav.contact}
          </a>
          <div className="hero-faces" dir="ltr">
            {heroFaces.map((face) => (
              <Image
                key={face}
                src={`/assets/hero-av${face}.png`}
                alt=""
                width={1254}
                height={1254}
                priority={face < 3}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="trusted-section" aria-labelledby="trusted-title">
        <h2 id="trusted-title">{copy.trusted}</h2>
        <div className="marquee-frame">
          <div className="logo-orbit" dir="ltr">
            {[...trustedLogos, ...trustedLogos].map((logo, index) => (
              <div
                className="logo-floater"
                key={`${logo}-${index}`}
                aria-hidden={index >= trustedLogos.length}
                style={
                  {
                    "--phase":
                      (index % trustedLogos.length) * 10 +
                      (index >= trustedLogos.length ? 50 : 0),
                  } as CSSProperties
                }
              >
                <Image
                  src={`/assets/${logo}`}
                  alt={index < trustedLogos.length ? "Trusted company" : ""}
                  width={260}
                  height={100}
                  loading="eager"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="feature">
        <div className="feature-background" />
        <div className="feature-overlay" />
        <div className="feature-inner">
          <div className="feature-copy">
            <h2>{copy.feature.title}</h2>
            <h3>{copy.feature.eyebrow}</h3>
            <p>{copy.feature.description}</p>
            <a className="pill-button" href="#contact">
              {copy.nav.contact}
            </a>
          </div>
          <div className="feature-figure">
            <Image
              src="/assets/gawdat-hero.png"
              alt={copy.agents[3].name}
              width={1024}
              height={1536}
            />
          </div>
        </div>
      </section>

      <section id="platforms" className="team-section grid-surface">
        <div className="section-heading">
          <h2>{copy.team.title}</h2>
          <p>{copy.team.subtitle}</p>
          <small>{copy.team.hint}</small>
        </div>
        <div className="agents-scroller" onMouseLeave={() => setExpanded(null)}>
          {copy.agents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              expanded={expanded === agent.id}
              onExpand={() => setExpanded(agent.id)}
              visit={copy.team.visit}
            />
          ))}
        </div>
      </section>

      <section id="contact" className="cta-section">
        <div className="cta-color" />
        <div className="cta-texture" />
        <div className="cta-copy">
          <h2>{copy.cta.title}</h2>
          <p>{copy.cta.subtitle}</p>
          <a className="pill-button light" href="#footer-contact">
            {copy.nav.contact}
          </a>
        </div>
      </section>

      <section className="timeline-section grid-surface">
        <div className="section-heading compact">
          <h2>{copy.timeline.title}</h2>
          <p>{copy.timeline.subtitle}</p>
          <a className="pill-button" href="#contact">
            {copy.nav.contact}
          </a>
        </div>
        <div className="agent-slider-window">
          <div className="curve-stage" dir="ltr">
            <svg
              className="slider-curve"
              viewBox="0 0 2400 205"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M 0 29 C 470 2 1030 53 1460 88 C 1820 117 2120 155 2400 202" />
            </svg>
            <div className="moving-agents">
              {[...curvedAgents, ...curvedAgents].map((agent, index) => (
                <article
                  className="slider-agent"
                  dir={locale === "ar" ? "rtl" : "ltr"}
                  key={`${agent.id}-${index}`}
                  aria-hidden={index >= curvedAgents.length}
                  style={
                    {
                      "--agent": agent.color,
                      "--agent-soft": agent.softColor,
                      "--phase":
                        (index % curvedAgents.length) * 9.7 +
                        (index >= curvedAgents.length ? 50 : 0),
                    } as CSSProperties
                  }
                >
                  <div className="slider-avatar">
                    <Image
                      src={agent.avatar}
                      alt={index < curvedAgents.length ? agent.name : ""}
                      width={1254}
                      height={1254}
                    />
                  </div>
                  <div className="slider-card">
                    <strong>{agent.name}</strong>
                    <span>{agent.title}</span>
                    <p>{agent.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer id="footer-contact" className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Image
              src="/assets/footer-logo.png"
              alt="Transformix AI Tools"
              width={1248}
              height={417}
            />
            <p>{copy.footer.tagline}</p>
          </div>
          <div className="footer-column">
            <h3>{copy.footer.quick}</h3>
            <a href="#home">{copy.nav.home}</a>
            <a href="#platforms">{copy.nav.platforms}</a>
          </div>
          <div className="footer-column">
            <h3>{copy.footer.contact}</h3>
            <span>xxxxxxxxx ✉</span>
            <span>xxxxxxxxx ☎</span>
          </div>
          <div className="footer-column">
            <h3>{copy.footer.follow}</h3>
            <div className="socials">
              <button aria-label="Twitter">
                <SocialIcon kind="twitter" />
              </button>
              <button aria-label="LinkedIn">
                <SocialIcon kind="linkedin" />
              </button>
              <button aria-label="Facebook">
                <SocialIcon kind="facebook" />
              </button>
            </div>
          </div>
        </div>
        <div className="copyright">{copy.footer.rights}</div>
      </footer>
    </main>
  );
}

import DigitalTwinChat from "./components/DigitalTwinChat";
import MobileNav from "./components/MobileNav";
import Motion from "./components/Motion";
import Cursor from "./components/Cursor";
import Preloader from "./components/Preloader";
import NeuralField from "./components/NeuralField";
import { courses, identity, projects, skillGroups, timeline, type Project } from "./data/profile";

const email = `mailto:${identity.email}`;

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <span aria-hidden="true" className="arrow">
      {diagonal ? "↗" : "→"}
    </span>
  );
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label" data-reveal>
      <span className="section-label-number">{number}</span>
      <span>{children}</span>
    </div>
  );
}

const marqueeItems = ["LLM APPLICATIONS", "TOOL CALLING", "AUTONOMOUS AGENTS", "PYTHON", "TYPESCRIPT", "NEXT.JS", "SUPABASE", "OPENROUTER", "PROMPT ENGINEERING"];

function ProjectVisual({ slug }: { slug: Project["slug"] }) {
  switch (slug) {
    case "beats-and-cuts":
      return (
        <div className="viz viz-salon" aria-hidden="true">
          <div className="viz-bar"><i /><i /><i /><span>beats-and-cuts / chat</span></div>
          <div className="bubble b-user">Any slot for a fade on Friday?</div>
          <div className="bubble b-bot">Friday 4:30 PM is open with Ali. Book it?</div>
          <div className="bubble b-user">Yes please</div>
          <div className="bubble b-bot b-ok">Confirmed ✓ See you Friday, 4:30 PM</div>
          <div className="slots">
            {["10:00", "11:30", "1:00", "2:30", "4:30", "6:00"].map((s, i) => (
              <span key={s} className={i === 4 ? "hot" : i % 3 === 1 ? "taken" : ""}>{s}</span>
            ))}
          </div>
        </div>
      );
    case "maze-agent":
      return (
        <div className="viz viz-maze" aria-hidden="true">
          <svg viewBox="0 0 320 240">
            <g className="walls">
              <path d="M20 20H300V220H20Z" />
              <path d="M20 60H220M260 60H300M60 100H300M20 140H240M60 180H300M100 60V100M180 100V140M60 140V180M240 140V180" />
            </g>
            <path className="trail" d="M40 40H240V80H80V120H260V160H40V200H280" />
            <circle className="agent" r="6">
              <animateMotion dur="7s" repeatCount="indefinite" path="M40 40H240V80H80V120H260V160H40V200H280" />
            </circle>
            <text x="268" y="214" className="exit">EXIT</text>
          </svg>
          <div className="viz-log">
            <span>observe → room 07</span>
            <span>decide → open_webpage(east)</span>
            <span>evaluate → dead end, backtrack</span>
          </div>
        </div>
      );
    case "checkervia":
      return (
        <div className="viz viz-checkers" aria-hidden="true">
          <div className="board">
            {Array.from({ length: 64 }, (_, i) => {
              const r = Math.floor(i / 8);
              const c = i % 8;
              const dark = (r + c) % 2 === 1;
              const piece = dark && (r < 3 ? "a" : r > 4 ? "b" : "");
              return (
                <span key={i} className={dark ? "dark" : ""}>
                  {piece && <i className={`pc pc-${piece}${i === 41 ? " move" : ""}`} />}
                </span>
              );
            })}
          </div>
          <div className="viz-chip">DEPTH 6 · TOP 3 MOVES</div>
        </div>
      );
    case "neighbour-alerts":
      return (
        <div className="viz viz-map" aria-hidden="true">
          <svg viewBox="0 0 320 240">
            <g className="roads"><path d="M0 70C90 60 150 110 320 80" /><path d="M60 0C80 90 130 160 120 240" /><path d="M210 0C200 80 250 150 300 240" /></g>
            <path className="route" d="M60 200C100 150 130 120 190 110S270 70 290 40" />
          </svg>
          <span className="pin p1" /><span className="pin p2" /><span className="pin p3" />
          <div className="viz-chip">3 INCIDENTS NEARBY</div>
        </div>
      );
    default:
      return (
        <div className="viz viz-arena" aria-hidden="true">
          <div className="arena-head"><span>GROUND A</span><span>GROUND B</span><span>GROUND C</span></div>
          <div className="arena-grid">
            {Array.from({ length: 18 }, (_, i) => (
              <span key={i} className={[2, 5, 6, 11, 13].includes(i) ? "taken" : i === 8 ? "hot" : ""} />
            ))}
          </div>
          <div className="viz-chip">PAYMENT VERIFIED · JAZZCASH</div>
        </div>
      );
  }
}

export default function Home() {
  return (
    <main id="top">
      <Preloader />
      <Cursor />
      <Motion />
      <div className="grain" aria-hidden="true" />

      <header className="site-header">
        <div className="shell header-inner">
          <a href="#top" className="brand" aria-label="Abdullah Fareed, back to top">
            <span className="brand-mark">AF<span>.</span></span>
            <span className="brand-name">ABDULLAH<br />FAREED</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#loop">Agents</a>
            <a href="#stack">Stack</a>
            <a href="#journey">Journey</a>
          </nav>
          <a className="header-contact" href="#contact" data-magnetic>
            Let&apos;s talk <Arrow diagonal />
          </a>
          <MobileNav />
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <NeuralField />
        <div className="hero-vignette" aria-hidden="true" />
        <div className="shell hero-inner">
          <div className="hero-status" data-hero-in>
            <span className="live-dot" /> OPEN TO JUNIOR AI ENGINEER ROLES <span className="eyebrow-slash">/</span> KARACHI, PK
          </div>
          <h1 id="hero-title" data-split="hero">
            I build agents<br />that think, act<br /><em>and ship.</em>
          </h1>
          <div className="hero-foot">
            <p className="hero-lede" data-hero-in>
              I&apos;m Abdullah Fareed, an AI Engineer and Software Developer. I turn language models into
              software that does things: tool-calling agents, LLM-powered products and deployed prototypes.
            </p>
            <div className="hero-actions" data-hero-in>
              <a href="#work" className="button button-primary" data-magnetic>See the work <Arrow diagonal /></a>
              <a href={identity.resume} className="text-link" download>Résumé <Arrow /></a>
            </div>
            <div className="hero-term" data-hero-in aria-hidden="true">
              <span><b>$</b> agent.run(&quot;find the exit&quot;)</span>
              <span className="t2">observe → decide → act → evaluate</span>
              <span className="t3">✓ exit found · 14 steps · 2 backtracks</span>
            </div>
          </div>
          <div className="hero-scroll" data-hero-in aria-hidden="true">SCROLL <i /></div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <div className="marquee-group" key={n}>
              {marqueeItems.map((item) => (
                <span key={item}>{item}<i>✦</i></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="about" className="about section-pad">
        <div className="shell">
          <SectionLabel number="01">MANIFESTO</SectionLabel>
          <p className="manifesto" data-words>
            I&apos;m an AI engineer who ships. I build agents that call tools, recover from dead ends and explain their
            moves, then wrap them in products people actually book, play and use. Next.js and React are how I deliver;
            the intelligence is what I&apos;m chasing.
          </p>
          <div className="about-facts">
            <div data-reveal><strong><span data-count="5">5</span></strong><span>Projects built</span></div>
            <div data-reveal data-delay="0.08"><strong><span data-count="4">4</span></strong><span>Deployed live</span></div>
            <div data-reveal data-delay="0.16"><strong><span data-count="3">3</span></strong><span>Products with LLMs</span></div>
            <div data-reveal data-delay="0.24"><strong>2026</strong><span>BSSE graduate</span></div>
          </div>
        </div>
      </section>

      <section id="work" className="work" aria-labelledby="work-title">
        <div className="work-pin">
          <div className="shell work-head">
            <div>
              <SectionLabel number="02">SELECTED WORK</SectionLabel>
              <h2 id="work-title" data-split>Things I&apos;ve <em>built.</em></h2>
            </div>
            <div className="work-meta">
              <span className="work-counter"><b>01</b> / 05</span>
              <span className="work-progress"><i /></span>
              <span className="work-hint">SCROLL →</span>
            </div>
          </div>
          <div className="work-track">
            {projects.map((p, i) => (
              <article className="panel" key={p.slug} data-cursor={p.link ? "OPEN" : ""}>
                <div className="panel-text">
                  <span className="panel-index">{String(i + 1).padStart(2, "0")} / 05 · {p.kind.toUpperCase()}</span>
                  <h3>{p.name}</h3>
                  <p className="panel-tagline">{p.tagline}</p>
                  <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  <div className="tag-list">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                  {p.link ? (
                    <a href={p.link.href} className="button button-primary" target="_blank" rel="noreferrer">
                      {p.slug === "maze-agent" ? "View on GitHub" : "Visit live site"} <Arrow diagonal />
                    </a>
                  ) : (
                    <span className="private-note">PRIVATE BUILD · NO PUBLIC LINK</span>
                  )}
                </div>
                <div className="panel-visual"><ProjectVisual slug={p.slug} /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="loop" className="loop" aria-labelledby="loop-title">
        <div className="loop-pin shell">
          <div className="loop-left">
            <SectionLabel number="03">HOW I THINK ABOUT AGENTS</SectionLabel>
            <h2 id="loop-title" data-split>Observe. Decide.<br /><em>Act. Evaluate.</em></h2>
            <ol className="loop-steps">
              {[
                ["Observe", "Read the current state: the room, the board, the user's message."],
                ["Decide", "Let the model reason over its options and pick a tool to call."],
                ["Act", "Execute the tool for real: open a page, make a move, write to the database."],
                ["Evaluate", "Check the result, track steps and tokens, backtrack if it was a dead end."],
              ].map(([t, d], i) => (
                <li className="loop-step" key={t}>
                  <span>0{i + 1}</span>
                  <div><h3>{t}</h3><p>{d}</p></div>
                </li>
              ))}
            </ol>
            <div className="loop-meta" aria-hidden="true">
              <span className="loop-counter"><b>01</b> / 04</span>
              <span className="work-hint">SCROLL ↓</span>
            </div>
          </div>
          <div className="loop-right" aria-hidden="true">
            <div className="loop-diagram">
              <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="82" className="ring-a" /><circle cx="100" cy="100" r="58" className="ring-b" /><circle cx="100" cy="100" r="82" className="ring-progress" pathLength={1} /></svg>
              <span className="loop-core">AF<i>.</i></span>
              {["Observe", "Decide", "Act", "Evaluate"].map((n, i) => (
                <span key={n} className={`loop-node n${i}`}>{n}</span>
              ))}
            </div>
            <div className="term">
              <div className="viz-bar"><i /><i /><i /><span>maze-agent / run-042</span></div>
              <div className="term-line" data-step="0"><b>observe</b> room=07 exits=[north, east] visited=6</div>
              <div className="term-line" data-step="1"><b>decide</b> east looks unexplored, prefer it</div>
              <div className="term-line" data-step="2"><b>act</b> open_webpage(&quot;/room/08&quot;)</div>
              <div className="term-line" data-step="3"><b>evaluate</b> dead end → backtrack · tokens=1,840</div>
            </div>
          </div>
        </div>
      </section>

      <section id="stack" className="stack section-pad">
        <div className="shell">
          <SectionLabel number="04">TOOLKIT</SectionLabel>
          <h2 className="stack-title" data-split>The tools. <em>The mindset.</em></h2>
          <div className="stack-grid">
            {skillGroups.map((g, i) => (
              <div className="stack-card" key={g.label} data-reveal data-delay={String((i % 3) * 0.08)}>
                <span>0{i + 1}</span>
                <h3>{g.label}</h3>
                <ul>{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="courses" aria-labelledby="courses-title">
        {/* Pin the full-width wrapper, not .shell: pinning drops the shell's auto margins. */}
        <div className="courses-pin">
          <div className="shell courses-inner">
          <div className="courses-head">
            <SectionLabel number="05">TRAINING</SectionLabel>
            <h2 id="courses-title" data-split>Trained by <em>Ed Donner.</em></h2>
            <p>Two Udemy courses, both finished, from the platform&apos;s top-rated AI instructor.</p>
          </div>
          <div className="courses-list">
            {courses.map((c) => (
              <article className="course" key={c.title}>
                <i className="course-bar" aria-hidden="true" />
                <div className="course-body">
                  <h3 className="course-title">{c.title}</h3>
                  <p className="course-detail">{c.detail}</p>
                </div>
                <div className="course-meter" aria-hidden="true">
                  <div className="course-num"><b className="course-pct">100</b><i>%</i></div>
                  <span className="course-done"><span>Completed</span></span>
                </div>
              </article>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section id="journey" className="journey section-pad">
        <div className="shell">
          <SectionLabel number="06">THE JOURNEY</SectionLabel>
          <h2 data-split>Always in <em>motion.</em></h2>
          <div className="timeline">
            <span className="tl-line" aria-hidden="true"><i className="tl-fill" /></span>
            {timeline.map((t) => (
              <article className="tl-item" key={t.title} data-reveal>
                <span className="tl-when">{t.when}</span>
                <div><h3>{t.title}</h3><p>{t.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact section-pad">
        <div className="shell">
          <SectionLabel number="07">LET&apos;S CONNECT</SectionLabel>
          <div className="contact-main">
            <h2 data-split>Let&apos;s build something <em>intelligent.</em></h2>
            <a className="contact-orb" href={email} data-magnetic aria-label="Email Abdullah Fareed">
              <span>Say hello</span><b>↗</b>
            </a>
          </div>
          <div className="contact-bottom" data-reveal>
            <p>Hiring for a Junior AI Engineer role, or have an agent worth building? I&apos;d love to hear from you.</p>
            <div className="contact-links">
              <a href={email}>{identity.email} <Arrow diagonal /></a>
              <a href={identity.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
              <a href={identity.github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
              <a href={identity.resume} download>Download résumé <Arrow diagonal /></a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="shell footer-inner">
          <a href="#top" className="footer-logo">AF<span>.</span></a>
          <span>ABDULLAH FAREED © 2026</span>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href={identity.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a>
            <a href={identity.github} target="_blank" rel="noreferrer">GITHUB ↗</a>
            <a href={email}>EMAIL ↗</a>
            <a href="#top">BACK TO TOP ↑</a>
          </nav>
        </div>
        <div className="footer-chat-rail" aria-hidden="true">
          <div className="shell footer-chat-rail-inner">
            <span className="footer-chat-signal" />
            <span>THE CONVERSATION CONTINUES</span>
          </div>
        </div>
      </footer>
      <DigitalTwinChat />
    </main>
  );
}

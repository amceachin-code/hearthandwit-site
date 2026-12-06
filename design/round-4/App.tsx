/*
 * The Hearth & Wit redesign, step 3, round 4: F's doors on E's frame, three ways. The owner picked the round 3
 * recommendation to look at further: the company frame is E's quiet studio (Cornice's Bricolage Grotesque and
 * Figtree, thin lines, flat buttons, plain sections with real pictures), and the top of the page has a door for each
 * product in that product's own look. The variants differ in how loud the doors are:
 *
 * H, color doors: each door is a full panel in its app's look (Math Hound's yellow, ink edge, lip and Leo; Cornice's
 *   moss and contour lines; the workshop's blue and a print). The loudest.
 * I, split doors: a white card; only its picture panel is in the app's look, the words are the frame's.
 * J, icon doors: white rows led by each product's own app icon (and a print for the clickers), with a thin stripe of
 *   its color. The quietest.
 *
 * Below the top, all three share E's sections, with each app's icon beside its name as in an app store. Nothing moves
 * on its own; a door lifts 2 px on hover, and nothing moves under reduced motion. Round 2's phone gates still apply.
 */
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import logo from "./assets/logo.svg";
import leo from "./assets/leo.png";
import homePhone from "./assets/home-phone.png";
import mhIcon from "./assets/mh-icon.png";
import corniceIcon from "./assets/cornice-icon.svg";
import corniceMountain from "./assets/cornice-mountain.jpg";
import clickHouse from "./assets/clicker-leos-house.jpg";
import clickWalk from "./assets/clicker-leos-walk.jpg";
import clickTag from "./assets/clicker-collar-tag.jpg";
import clickBalloon from "./assets/clicker-up-and-away.jpg";

type Option = "h" | "i" | "j";
type Frame = "desktop" | "phone";

/** The bar that is not part of the design: which option, which frame. */
function Controls({ opt, setOpt, frame, setFrame }: { opt: Option; setOpt: (o: Option) => void; frame: Frame; setFrame: (f: Frame) => void }) {
  return (
    <div className="proto-bar" role="toolbar" aria-label="Prototype controls">
      <span className="proto-bar__title">Hearth &amp; Wit redesign, round 4 (F doors on E frame)</span>
      <div className="proto-bar__group" role="group" aria-label="Option">
        <button aria-pressed={opt === "h"} onClick={() => setOpt("h")}>H. Color doors</button>
        <button aria-pressed={opt === "i"} onClick={() => setOpt("i")}>I. Split doors</button>
        <button aria-pressed={opt === "j"} onClick={() => setOpt("j")}>J. Icon doors</button>
      </div>
      <div className="proto-bar__group" role="group" aria-label="Frame">
        <button aria-pressed={frame === "phone"} onClick={() => setFrame("phone")}>Phone</button>
        <button aria-pressed={frame === "desktop"} onClick={() => setFrame("desktop")}>Desktop</button>
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <header className="hw-top">
      <a className="hw-brand" href="#top" aria-label="Hearth & Wit, home">
        <img src={logo} alt="" width="30" height="30" />
        <span className="wordmark">Hearth <span className="amp">&amp;</span> Wit</span>
      </a>
      <nav aria-label="Main">
        <a className="hw-top__theme" href="#learn">Learn</a>
        <a className="hw-top__theme" href="#outside">Get outside</a>
        <a className="hw-top__theme" href="#make">Make</a>
        <a href="#support">Support</a>
      </nav>
    </header>
  );
}

/** A sideways scroller with snap points, Previous and Next buttons, and the arrow keys. A plain row when wide. */
function Scroller({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const step = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const item = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * (item ? item.offsetWidth + 16 : el.clientWidth * 0.8), behavior: "smooth" });
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  };
  return (
    <div className={"scroller " + className}>
      <div className="scroller__track" ref={ref} role="region" aria-label={label} tabIndex={0} onKeyDown={onKey}>{children}</div>
      <div className="scroller__buttons">
        <button type="button" className="round-btn" aria-label={"Previous, " + label} onClick={() => step(-1)}>‹</button>
        <button type="button" className="round-btn" aria-label={"Next, " + label} onClick={() => step(1)}>›</button>
      </div>
    </div>
  );
}

/** Topographic contour lines, Cornice's motif, behind its door art. Decoration only. */
function Contours({ className }: { className: string }) {
  const rings = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg className={className} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
        {rings.map((i) => {
          const s = 1 + i * 0.42;
          return <path key={i} vectorEffect="non-scaling-stroke" transform={`translate(290 120) scale(${s}) translate(-290 -120)`} d="M290 92 C318 90 336 106 332 124 C328 142 304 150 284 146 C262 142 250 128 256 112 C261 99 274 93 290 92 Z" />;
        })}
        {rings.slice(0, 4).map((i) => {
          const s = 1 + i * 0.5;
          return <path key={"b" + i} vectorEffect="non-scaling-stroke" transform={`translate(80 230) scale(${s}) translate(-80 -230)`} d="M80 214 C96 213 106 222 103 232 C100 242 86 246 74 243 C62 240 56 232 60 223 C63 217 70 214 80 214 Z" />;
        })}
      </g>
    </svg>
  );
}

/** The three places, as data, so every option shows the same words and links. */
const THEMES = [
  { id: "learn", name: "Learn together", sub: "Math Hound and printable worksheets", tone: "mh" },
  { id: "outside", name: "Get outside", sub: "Cornice: 3D Ski Maps", tone: "cn" },
  { id: "make", name: "Make and hold", sub: "Math Hound clickers", tone: "ck" },
] as const;

const LEAD = "Games for the table, a map for the mountain, clickers to hold. Made by a small studio, with no ads and nothing to chase.";

/** The headline block, the same in every variant. */
function HeroWords() {
  return (
    <div className="hero__words">
      <p className="eyebrow">A family of small things</p>
      <h1 id="hero-title">Things to do together</h1>
      <p className="hw-lead">{LEAD}</p>
    </div>
  );
}

/** Each product's picture in its own app's look: used whole in H's doors and as the panel in I's. Decoration only. */
function AppArt({ tone }: { tone: "mh" | "cn" | "ck" }) {
  if (tone === "mh") return <img className="app-art__leo" src={leo} alt="" />;
  if (tone === "cn") return <><Contours className="app-art__contours" /><img className="app-art__icon" src={corniceIcon} alt="" /></>;
  return <img className="app-art__print" src={clickHouse} alt="" />;
}

/** H: three full doors, each a panel in its app's look. */
function HeroH() {
  return (
    <section className="hero hero-h" aria-labelledby="hero-title">
      <HeroWords />
      <ul className="doors">
        {THEMES.map((t) => (
          <li key={t.id}>
            <a className={"h-door app--" + t.tone} href={"#" + t.id}>
              <span className="h-door__art"><AppArt tone={t.tone} /></span>
              <span className="door__words"><b>{t.name}</b><span>{t.sub}</span></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** I: white cards; only the picture panel is in the app's look. */
function HeroI() {
  return (
    <section className="hero hero-i" aria-labelledby="hero-title">
      <HeroWords />
      <ul className="doors">
        {THEMES.map((t) => (
          <li key={t.id}>
            <a className={"i-door app--" + t.tone} href={"#" + t.id}>
              <span className="i-door__panel"><AppArt tone={t.tone} /></span>
              <span className="door__words"><b>{t.name}</b><span>{t.sub}</span></span>
              <span className="door__go" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** J: white rows led by each product's own icon, with a thin stripe of its color. */
function HeroJ() {
  const icons = { mh: mhIcon, cn: corniceIcon, ck: clickHouse };
  return (
    <section className="hero hero-j" aria-labelledby="hero-title">
      <HeroWords />
      <ul className="doors">
        {THEMES.map((t) => (
          <li key={t.id}>
            <a className={"j-door app--" + t.tone} href={"#" + t.id}>
              <img className="j-door__icon" src={icons[t.tone]} alt="" />
              <span className="door__words"><b>{t.name}</b><span>{t.sub}</span></span>
              <span className="door__go" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The products by theme. One markup for all three options; each option's CSS dresses it, and F adds its rooms' art. */
function Themes() {
  const clickers = [
    ["Leo's House", "A desk clicker shaped like the app's doghouse. Six keys.", clickHouse, "A blue doghouse clicker with a green roof, a round window key, Leo in the door, and plus, minus, times, and divide keys."],
    ["Leo's Walk", "A keychain: the doghouse and the four signs as stepping stones.", clickWalk, "A tall keychain clicker: Leo in a doghouse at the top and four sign keys below."],
    ["Collar Tag", "One round key: 6 × 7 on the front, 42 on the back.", clickTag, "A round golden tag with a 6 times 7 key, and its back showing 42."],
    ["Up and Away", "The app's hot air balloon, with Leo in the basket.", clickBalloon, "An orange striped balloon clicker with four sign keys and Leo in the basket."],
  ];
  return (
    <>
      <section id="learn" className="room room--mh" aria-labelledby="learn-title">
                <div className="room__inner">
          <h2 id="learn-title">Learn together</h2>
          <div className="hw-tiles">
            <article className="tile tile--mh">
              <div className="tile__art"><img className="art-phone" src={homePhone} alt="Math Hound's home: three houses on a street, Plus and Minus, Times tables, and Division, with Leo the dog on the sidewalk." /></div>
              <div className="tile__body">
                <h3><img className="name-icon" src={mhIcon} alt="" />Math Hound</h3>
                <p>Math practice you can play, with a dog to walk to the park. For ages 5 to 11.</p>
                <div className="tile__actions"><a className="press press--mh" href="#">Play on the website</a></div>
                <div className="tile__links"><a href="#">Privacy</a><a href="#">Accessibility</a></div>
              </div>
            </article>
            <article className="tile tile--ws">
              <div className="tile__art"><div className="art-sheet" role="img" aria-label="A printed worksheet of times table problems."><b>Multiplication: 4s</b><span>4 × 3</span><span>4 × 7</span><span>4 × 1</span><span>4 × 9</span><span>4 × 6</span><span>4 × 10</span><span>4 × 2</span><span>4 × 8</span></div></div>
              <div className="tile__body">
                <h3>Printable worksheets</h3>
                <p>Free times table, division, and color-by-number sheets, with answer keys.</p>
                <div className="tile__actions"><a className="press press--ws" href="#">Open the worksheets</a></div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section id="outside" className="room room--cn" aria-labelledby="outside-title">
                <div className="room__inner">
          <h2 id="outside-title">Get outside</h2>
          <article className="tile tile--cn tile--wide">
            <div className="tile__art art-pair"><img className="art-icon" src={corniceIcon} alt="" /><img className="art-phone" src={corniceMountain} alt="Cornice showing a ski mountain in 3D, with runs, lifts, and their names." /></div>
            <div className="tile__body">
              <h3><img className="name-icon" src={corniceIcon} alt="" />Cornice: 3D Ski Maps</h3>
              <p>The mountain in 3D, every run and lift, and routes that only go down. For a day on skis together.</p>
              <div className="tile__actions"><a className="press press--cn" href="#">Join the TestFlight</a><a className="press press--quiet" href="#">Use it in a browser</a></div>
              <p className="tile__note">An unofficial map. It is not connected with, or approved by, any resort.</p>
            </div>
          </article>
        </div>
      </section>
      <section id="make" className="room room--ck" aria-labelledby="make-title">
        <div className="room__inner">
          <h2 id="make-title">Make and hold</h2>
          <p className="hw-lead">Math Hound clickers: real clicky keys with Leo and the four signs, printed in our workshop. <b className="soon">Opening on Etsy soon.</b></p>
          <Scroller label="Clickers" className="hw-clickers">
            {clickers.map(([name, text, img, alt]) => (
              <article className="tile tile--ck" key={name}>
                <div className="tile__art art-print"><img src={img} alt={alt} /></div>
                <div className="tile__body"><h3>{name}</h3><p>{text}</p></div>
              </article>
            ))}
          </Scroller>
          <p className="tile__note">Pictures are renders of the print models; photos of real prints come before the shop opens.</p>
        </div>
      </section>
    </>
  );
}

/**
 * How we make things: the promises in the owner's words (2026-12-06), three short paragraphs rather than slogans. Every claim
 * is checked against the apps' privacy pages (Math Hound sends nothing anywhere; Cornice keeps location and ski days
 * on the phone, and only what someone chooses to post reaches its server) and their code (neither app sends
 * notifications, and neither has a daily streak).
 */
function Promises() {
  return (
    <section className="hw-promises" aria-labelledby="promises-title">
      <h2 id="promises-title">How we make things</h2>
      <p>The best part of a math game is who's sitting next to you. The best part of a ski map is who's skiing with you. We build for those moments, then step aside.</p>
      <p>So there are no ads, no streaks to keep alive, and no buzzing reminders. When you're done, put it down and go have fun.</p>
      <p>Your stuff stays yours. Math Hound never sends anything anywhere. Cornice keeps your location and ski days on your phone. Only the notes and photos you choose to share from your ski adventures ever leave it.</p>
    </section>
  );
}

function Footer() {
  return (
    <footer id="support" className="hw-foot">
      <div>
        <h2>Support</h2>
        <p>Questions or ideas? Email <a href="#">support@hearthandwit.com</a>. Each app's privacy page says what it saves. Clicker orders and returns go through Etsy.</p>
      </div>
      <p className="wordmark hw-foot__mark">Hearth <span className="amp">&amp;</span> Wit</p>
    </footer>
  );
}

export default function App() {
  const [opt, setOpt] = useState<Option>("i");
  const [frame, setFrame] = useState<Frame>("phone");
  const Hero = opt === "h" ? HeroH : opt === "i" ? HeroI : HeroJ;
  return (
    <>
      <Controls opt={opt} setOpt={setOpt} frame={frame} setFrame={setFrame} />
      <div className={"proto-stage proto-stage--" + frame}>
        <div className={"page frame-e opt-" + opt} id="top">
          <a className="skip" href="#main">Skip to the content</a>
          <TopBar />
          <main id="main"><Hero /><Themes /><Promises /></main>
          <Footer />
        </div>
      </div>
    </>
  );
}

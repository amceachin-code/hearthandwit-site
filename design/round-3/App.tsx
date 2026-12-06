/*
 * The Hearth & Wit redesign, step 3, round 3: a site for the whole family, not only for children. The owner, after
 * round 2: Math Hound's own animation is fine, but the website itself is too childish in animation and design to put
 * Cornice on the home page. Each option below keeps a grown-up frame for the company and lets each app keep its
 * spirit where it is shown. All three keep round 2's phone-first gates (PROJECTPLAN.md).
 *
 * E, quiet studio: the company speaks in Cornice's grown-up type (Bricolage Grotesque and Figtree), thin lines, no
 *   drawn scene; the products are shown by their real screens and prints. Math Hound's look appears only inside its
 *   own picture.
 * F, a room for each: a plain, neutral frame (Atkinson Hyperlegible), and each product section is a full-width room
 *   in its own app's look: Math Hound's sky and ink edges, Cornice's moss and contour lines, the workshop's blue.
 * G, field guide: like a printed guide to things to do: a serif headline, thin line drawings, and a trail line that
 *   joins the three places. Calm and outdoorsy; Leo appears only on Math Hound's card.
 *
 * No option moves anything on its own. Hover and focus change color or lift a card 2 px, and nothing at all moves
 * under reduced motion.
 */
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import logo from "./assets/logo.svg";
import leo from "./assets/leo.png";
import street from "./assets/street.png";
import homePhone from "./assets/home-phone.png";
import corniceIcon from "./assets/cornice-icon.svg";
import corniceMountain from "./assets/cornice-mountain.jpg";
import clickHouse from "./assets/clicker-leos-house.jpg";
import clickWalk from "./assets/clicker-leos-walk.jpg";
import clickTag from "./assets/clicker-collar-tag.jpg";
import clickBalloon from "./assets/clicker-up-and-away.jpg";

type Option = "e" | "f" | "g";
type Frame = "desktop" | "phone";

/** The bar that is not part of the design: which option, which frame. */
function Controls({ opt, setOpt, frame, setFrame }: { opt: Option; setOpt: (o: Option) => void; frame: Frame; setFrame: (f: Frame) => void }) {
  return (
    <div className="proto-bar" role="toolbar" aria-label="Prototype controls">
      <span className="proto-bar__title">Hearth &amp; Wit redesign, round 3 (for the whole family)</span>
      <div className="proto-bar__group" role="group" aria-label="Option">
        <button aria-pressed={opt === "e"} onClick={() => setOpt("e")}>E. Quiet studio</button>
        <button aria-pressed={opt === "f"} onClick={() => setOpt("f")}>F. A room for each</button>
        <button aria-pressed={opt === "g"} onClick={() => setOpt("g")}>G. Field guide</button>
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

/** Topographic contour lines, Cornice's motif in F and G. Decoration only. */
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

/** Line drawings for G: a house, a mountain, a clicker. Decoration only; the words beside them carry the meaning. */
function LineIcon({ kind }: { kind: "house" | "mountain" | "clicker" }) {
  return (
    <svg className="line-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {kind === "house" && <><path d="M8 22 L24 9 L40 22" /><path d="M12 19 V39 H36 V19" /><path d="M21 39 V29 H27 V39" /><path d="M16 25 H19 M29 25 H32" /></>}
        {kind === "mountain" && <><path d="M4 39 L18 15 L25 26 L31 18 L44 39 Z" /><path d="M14 22 L18 15 L22 22 L18 20 Z" /><path d="M10 33 L36 21" strokeDasharray="2 3" /></>}
        {kind === "clicker" && <><rect x="8" y="10" width="32" height="28" rx="5" /><rect x="13" y="15" width="9" height="8" rx="2" /><rect x="26" y="15" width="9" height="8" rx="2" /><rect x="13" y="26" width="9" height="8" rx="2" /><rect x="26" y="26" width="9" height="8" rx="2" /></>}
      </g>
    </svg>
  );
}

/** The three places, as data, so every option shows the same words and links. */
const THEMES = [
  { id: "learn", name: "Learn together", sub: "Math Hound and printable worksheets", tone: "mh", icon: "house" },
  { id: "outside", name: "Get outside", sub: "Cornice: 3D Ski Maps", tone: "cn", icon: "mountain" },
  { id: "make", name: "Make and hold", sub: "Math Hound clickers", tone: "ck", icon: "clicker" },
] as const;

const LEAD = "Games for the table, a map for the mountain, clickers to hold. Made by a small studio, with no ads and nothing to chase.";

/** E: a plain headline, then the three products as rows with their real pictures. */
function HeroE() {
  const pics = [<img key="1" src={street} alt="" />, <img key="2" src={corniceMountain} alt="" />, <img key="3" src={clickHouse} alt="" />];
  return (
    <section className="hero hero-e" aria-labelledby="hero-title">
      <div className="hero__words">
        <p className="eyebrow">A family of small things</p>
        <h1 id="hero-title">Things to do together</h1>
        <p className="hw-lead">{LEAD}</p>
      </div>
      <ul className="e-rows">
        {THEMES.map((t, i) => (
          <li key={t.id}>
            <a className={"e-row e-row--" + t.tone} href={"#" + t.id}>
              <span className="e-row__pic">{pics[i]}</span>
              <span className="e-row__words"><b>{t.name}</b><span>{t.sub}</span></span>
              <span className="e-row__go" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** F: a neutral headline, then three doors, each dressed in its own app's look. */
function HeroF() {
  return (
    <section className="hero hero-f" aria-labelledby="hero-title">
      <div className="hero__words">
        <h1 id="hero-title">Things to do together</h1>
        <p className="hw-lead">{LEAD}</p>
      </div>
      <ul className="f-doors">
        {THEMES.map((t) => (
          <li key={t.id}>
            <a className={"f-door f-door--" + t.tone} href={"#" + t.id}>
              {t.tone === "mh" && <img className="f-door__leo" src={leo} alt="" />}
              {t.tone === "cn" && <Contours className="f-door__contours" />}
              {t.tone === "ck" && <img className="f-door__print" src={clickHouse} alt="" />}
              <span className="f-door__words"><b>{t.name}</b><span>{t.sub}</span></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** G: a serif headline, then the three places as stops on one trail. */
function HeroG() {
  return (
    <section className="hero hero-g" aria-labelledby="hero-title">
      <div className="hero__words">
        <p className="eyebrow">A field guide for families</p>
        <h1 id="hero-title">Things to do together</h1>
        <p className="hw-lead">{LEAD}</p>
      </div>
      <ol className="g-trail">
        {THEMES.map((t, i) => (
          <li key={t.id}>
            <a className={"g-stop g-stop--" + t.tone} href={"#" + t.id}>
              <span className="g-stop__mark"><LineIcon kind={t.icon} /></span>
              <span className="g-stop__words"><small>Stop {i + 1}</small><b>{t.name}</b><span>{t.sub}</span></span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** The products by theme. One markup for all three options; each option's CSS dresses it, and F adds its rooms' art. */
function Themes({ opt }: { opt: Option }) {
  const clickers = [
    ["Leo's House", "A desk clicker shaped like the app's doghouse. Six keys.", clickHouse, "A blue doghouse clicker with a green roof, a round window key, Leo in the door, and plus, minus, times, and divide keys."],
    ["Leo's Walk", "A keychain: the doghouse and the four signs as stepping stones.", clickWalk, "A tall keychain clicker: Leo in a doghouse at the top and four sign keys below."],
    ["Collar Tag", "One round key: 6 × 7 on the front, 42 on the back.", clickTag, "A round golden tag with a 6 times 7 key, and its back showing 42."],
    ["Up and Away", "The app's hot air balloon, with Leo in the basket.", clickBalloon, "An orange striped balloon clicker with four sign keys and Leo in the basket."],
  ];
  return (
    <>
      <section id="learn" className="room room--mh" aria-labelledby="learn-title">
        {opt === "f" && <div className="room__street" aria-hidden="true"><img src={street} alt="" /></div>}
        <div className="room__inner">
          <h2 id="learn-title">{opt === "g" && <LineIcon kind="house" />}Learn together</h2>
          <div className="hw-tiles">
            <article className="tile tile--mh">
              <div className="tile__art"><img className="art-phone" src={homePhone} alt="Math Hound's home: three houses on a street, Plus and Minus, Times tables, and Division, with Leo the dog on the sidewalk." /></div>
              <div className="tile__body">
                <h3>Math Hound</h3>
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
        {opt !== "e" && <Contours className="room__contours" />}
        <div className="room__inner">
          <h2 id="outside-title">{opt === "g" && <LineIcon kind="mountain" />}Get outside</h2>
          <article className="tile tile--cn tile--wide">
            <div className="tile__art art-pair"><img className="art-icon" src={corniceIcon} alt="" /><img className="art-phone" src={corniceMountain} alt="Cornice showing a ski mountain in 3D, with runs, lifts, and their names." /></div>
            <div className="tile__body">
              <h3>Cornice: 3D Ski Maps</h3>
              <p>The mountain in 3D, every run and lift, and routes that only go down. For a day on skis together.</p>
              <div className="tile__actions"><a className="press press--cn" href="#">Join the TestFlight</a><a className="press press--quiet" href="#">Use it in a browser</a></div>
              <p className="tile__note">An unofficial map. It is not connected with, or approved by, any resort.</p>
            </div>
          </article>
        </div>
      </section>
      <section id="make" className="room room--ck" aria-labelledby="make-title">
        <div className="room__inner">
          <h2 id="make-title">{opt === "g" && <LineIcon kind="clicker" />}Make and hold</h2>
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

function Promises() {
  return (
    <section className="hw-promises" aria-labelledby="promises-title">
      <h2 id="promises-title">Our promises</h2>
      <ul>
        <li><b>Better together.</b> Made to be shared with a parent, a friend, a classmate.</li>
        <li><b>Nothing to chase.</b> No ads, no streaks, no notifications.</li>
        <li><b>Yours stays yours.</b> The apps collect nothing; what they save stays on your device.</li>
      </ul>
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
  const [opt, setOpt] = useState<Option>("e");
  const [frame, setFrame] = useState<Frame>("phone");
  const Hero = opt === "e" ? HeroE : opt === "f" ? HeroF : HeroG;
  return (
    <>
      <Controls opt={opt} setOpt={setOpt} frame={frame} setFrame={setFrame} />
      <div className={"proto-stage proto-stage--" + frame}>
        <div className={"page opt-" + opt} id="top">
          <a className="skip" href="#main">Skip to the content</a>
          <TopBar />
          <main id="main"><Hero /><Themes opt={opt} /><Promises /></main>
          <Footer />
        </div>
      </div>
    </>
  );
}

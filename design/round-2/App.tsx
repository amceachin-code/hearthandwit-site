/*
 * The Hearth & Wit redesign, step 3, round 2: phone first. The owner found that neither round 1 direction worked
 * well on a phone (A was a tall scene of drawings before anything to tap; B ran its headline to five lines and put
 * the picture far down). Both directions here start from a 390 by 664 phone window, and the gates in PROJECTPLAN.md
 * are measured there: the headline and all three themes in the first screen, the page at most 4,500 px tall, no
 * sideways scroll at 320 or 390, every control at least 44 px.
 *
 * C, the swipeable street: a short headline, then the street as a row of three places you swipe on a phone and see
 * side by side on a desktop. D, three doors: a thin street banner with Leo, the headline, and three big rows, one per
 * theme, like a list in an app. Below the hero both share the same shorter theme sections.
 */
import { useRef, useState, type KeyboardEvent } from "react";
import logo from "./assets/logo.svg";
import leo from "./assets/leo.png";
import street from "./assets/street.png";
import homePhone from "./assets/home-phone.png";
import houseTimes from "./assets/house-times.png";
import tree from "./assets/tree.svg";
import cloud from "./assets/cloud.svg";
import corniceIcon from "./assets/cornice-icon.svg";
import corniceMountain from "./assets/cornice-mountain.jpg";
import clickHouse from "./assets/clicker-leos-house.jpg";
import clickWalk from "./assets/clicker-leos-walk.jpg";
import clickTag from "./assets/clicker-collar-tag.jpg";
import clickBalloon from "./assets/clicker-up-and-away.jpg";

type Direction = "c" | "d";
type Frame = "desktop" | "phone";

/** The bar that is not part of the design: which direction, which frame. The phone frame is the default this round. */
function Controls({ dir, setDir, frame, setFrame }: { dir: Direction; setDir: (d: Direction) => void; frame: Frame; setFrame: (f: Frame) => void }) {
  return (
    <div className="proto-bar" role="toolbar" aria-label="Prototype controls">
      <span className="proto-bar__title">Hearth &amp; Wit redesign, round 2 (phone first)</span>
      <div className="proto-bar__group" role="group" aria-label="Direction">
        <button aria-pressed={dir === "c"} onClick={() => setDir("c")}>C. Swipe the street</button>
        <button aria-pressed={dir === "d"} onClick={() => setDir("d")}>D. Three doors</button>
      </div>
      <div className="proto-bar__group" role="group" aria-label="Frame">
        <button aria-pressed={frame === "phone"} onClick={() => setFrame("phone")}>Phone</button>
        <button aria-pressed={frame === "desktop"} onClick={() => setFrame("desktop")}>Desktop</button>
      </div>
    </div>
  );
}

/** The top bar: on a phone only the name and Support, since the themes are in the hero itself. */
function TopBar() {
  return (
    <header className="hw-top">
      <a className="hw-brand" href="#top" aria-label="Hearth & Wit, home">
        <img src={logo} alt="" width="32" height="32" />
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

/**
 * A native sideways scroller with snap points, Previous and Next buttons, and the arrow keys, as the artifact
 * guidance asks. Used for C's street and for the clickers on a phone. On a wide page its CSS turns it into a plain row.
 */
function Scroller({ label, className, children }: { label: string; className: string; children: React.ReactNode }) {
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

/** A flat mountain in the look's style, in Cornice's moss and cream. Decoration only. */
function Mountain() {
  return (
    <svg className="art-mountain" viewBox="0 0 300 200" aria-hidden="true" focusable="false">
      <g stroke="#17202b" strokeWidth="3" strokeLinejoin="round">
        <path d="M0 200 L95 50 L150 120 L205 30 L300 200 Z" fill="#8a9a5b" />
        <path d="M95 50 L72 86 L86 80 L96 92 L108 78 L120 86 Z" fill="#fff9f3" />
        <path d="M205 30 L176 82 L192 74 L206 88 L220 72 L236 84 Z" fill="#fff9f3" />
      </g>
      <path d="M58 190 L214 62" stroke="#17202b" strokeWidth="2.5" />
      {[0.25, 0.5, 0.75].map((t) => {
        const x = 58 + 156 * t, y = 190 - 128 * t;
        return <g key={t} stroke="#17202b" strokeWidth="2.5" fill="#4f5722"><path d={`M${x} ${y} v10`} /><rect x={x - 7} y={y + 10} width="14" height="8" rx="2" /></g>;
      })}
      {[28, 50, 250, 272].map((x) => <path key={x} d={`M${x} 200 l-11 0 l11 -34 l11 34 z`} fill="#2f8a4c" stroke="#17202b" strokeWidth="2.5" strokeLinejoin="round" />)}
    </svg>
  );
}

/** The workshop: a small blue building with clickers in its window. Decoration only. */
function Workshop() {
  return (
    <div className="art-workshop" aria-hidden="true">
      <div className="art-workshop__roof" />
      <div className="art-workshop__wall">
        <div className="art-workshop__window"><img src={clickHouse} alt="" /><img src={clickBalloon} alt="" /></div>
        <div className="art-workshop__door" />
      </div>
    </div>
  );
}

/** The three themes, as data, so C and D show the same words and links. */
const THEMES = [
  { id: "learn", sign: "Learn together", sub: "Math Hound and printable worksheets", tone: "mh" },
  { id: "outside", sign: "Get outside", sub: "Cornice: 3D Ski Maps", tone: "cn" },
  { id: "make", sign: "Make and hold", sub: "Math Hound clickers", tone: "ck" },
] as const;

/** Direction C: a short headline, then the street as three places you swipe. */
function DirectionC() {
  const art = [<img key="h" className="place__house" src={houseTimes} alt="" />, <Mountain key="m" />, <Workshop key="w" />];
  return (
    <section className="c-hero" aria-labelledby="c-title">
      <div className="c-hero__words">
        <h1 id="c-title">Things to do together</h1>
        <p className="hw-lead">Games for the table, a map for the mountain, clickers to hold. No ads, nothing to chase.</p>
      </div>
      <Scroller label="The street: three places" className="c-street">
        {THEMES.map((t, i) => (
          <div className={"place place--" + t.tone} key={t.id}>
            <img className="place__cloud" src={cloud} alt="" />
            {i === 0 && <img className="place__tree" src={tree} alt="" />}
            <div className="place__art">{art[i]}</div>
            <div className="place__road">{i === 0 && <img className="place__leo" src={leo} alt="" />}</div>
            <a className="sign place__sign" href={"#" + t.id}>{t.sign}<small>{t.sub}</small></a>
          </div>
        ))}
      </Scroller>
    </section>
  );
}

/** Direction D: a thin street banner with Leo, the headline, and three doors. */
function DirectionD() {
  const thumbs = [<img key="1" src={leo} alt="" />, <img key="2" src={corniceIcon} alt="" />, <img key="3" src={clickHouse} alt="" />];
  return (
    <section className="d-hero" aria-labelledby="d-title">
      <div className="d-banner" aria-hidden="true"><img src={street} alt="" /></div>
      <div className="d-hero__words">
        <h1 id="d-title">Things to do together</h1>
        <p className="hw-lead">Games for the table, a map for the mountain, clickers to hold. No ads, nothing to chase.</p>
      </div>
      <ul className="doors">
        {THEMES.map((t, i) => (
          <li key={t.id}>
            <a className={"door door--" + t.tone} href={"#" + t.id}>
              <span className="door__thumb">{thumbs[i]}</span>
              <span className="door__words"><b>{t.sign}</b><span>{t.sub}</span></span>
              <span className="door__go" aria-hidden="true">›</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The three promises, as one short list rather than three tall cards. */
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

/** The products by theme. On a phone, tiles are shorter (a fixed picture height) and the clickers swipe. */
function Themes() {
  const clickers = [
    ["Leo's House", "A desk clicker shaped like the app's doghouse. Six keys.", clickHouse, "A blue doghouse clicker with a green roof, a round window key, Leo in the door, and plus, minus, times, and divide keys."],
    ["Leo's Walk", "A keychain: the doghouse and the four signs as stepping stones.", clickWalk, "A tall keychain clicker: Leo in a doghouse at the top and four sign keys below."],
    ["Collar Tag", "One round key: 6 × 7 on the front, 42 on the back.", clickTag, "A round golden tag with a 6 times 7 key, and its back showing 42."],
    ["Up and Away", "The app's hot air balloon, with Leo in the basket.", clickBalloon, "An orange striped balloon clicker with four sign keys and Leo in the basket."],
  ];
  return (
    <>
      <section id="learn" className="hw-theme" aria-labelledby="learn-title">
        <h2 id="learn-title">Learn together</h2>
        <div className="hw-tiles">
          <article className="tile tile--mh">
            <div className="tile__art"><img className="art-phone" src={homePhone} alt="Math Hound's home: three houses on a street, Plus and Minus, Times tables, and Division, with Leo the dog on the sidewalk." /></div>
            <div className="tile__body">
              <h3>Math Hound</h3>
              <p>Math practice you can play, with a dog to walk to the park.</p>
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
      </section>
      <section id="outside" className="hw-theme" aria-labelledby="outside-title">
        <h2 id="outside-title">Get outside</h2>
        <article className="tile tile--cn tile--wide">
          <div className="tile__art art-pair"><img className="art-icon" src={corniceIcon} alt="" /><img className="art-phone" src={corniceMountain} alt="Cornice showing a ski mountain in 3D, with runs, lifts, and their names." /></div>
          <div className="tile__body">
            <h3>Cornice: 3D Ski Maps</h3>
            <p>The mountain in 3D, every run and lift, and routes that only go down. For a day on skis together.</p>
            <div className="tile__actions"><a className="press press--cn" href="#">Join the TestFlight</a><a className="press press--quiet" href="#">Use it in a browser</a></div>
            <p className="tile__note">An unofficial map. It is not connected with, or approved by, any resort.</p>
          </div>
        </article>
      </section>
      <section id="make" className="hw-theme" aria-labelledby="make-title">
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
      </section>
    </>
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
  const [dir, setDir] = useState<Direction>("c");
  const [frame, setFrame] = useState<Frame>("phone");
  return (
    <>
      <Controls dir={dir} setDir={setDir} frame={frame} setFrame={setFrame} />
      <div className={"proto-stage proto-stage--" + frame}>
        <div className="page" id="top">
          <a className="skip" href="#main">Skip to the content</a>
          <TopBar />
          <main id="main">{dir === "c" ? <DirectionC /> : <DirectionD />}<Themes /><Promises /></main>
          <Footer />
        </div>
      </div>
    </>
  );
}

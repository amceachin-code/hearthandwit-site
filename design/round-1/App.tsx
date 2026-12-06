/*
 * The Hearth & Wit redesign, step 3: two directions for the home page, side by side, on the real art and the real
 * design system. A is the street scene; B is warm paper with product tiles. The bar at the top switches direction and
 * frame (a desktop window or a phone), so both can be judged at both sizes. Everything below the bar is the page as
 * it would ship; the bar itself is not part of the design.
 */
import { useState } from "react";
import logo from "./assets/logo.svg";
import leo from "./assets/leo.png";
import street from "./assets/street.png";
import homePhone from "./assets/home-phone.png";
import houseTimes from "./assets/house-times.png";
import tree from "./assets/tree.svg";
import cloud from "./assets/cloud.svg";
import hills from "./assets/hills.svg";
import fence from "./assets/fence.svg";
import flowers from "./assets/flowers.svg";
import bush from "./assets/bush.svg";
import corniceIcon from "./assets/cornice-icon.svg";
import corniceMountain from "./assets/cornice-mountain.jpg";
import clickHouse from "./assets/clicker-leos-house.jpg";
import clickWalk from "./assets/clicker-leos-walk.jpg";
import clickTag from "./assets/clicker-collar-tag.jpg";
import clickBalloon from "./assets/clicker-up-and-away.jpg";

type Direction = "a" | "b";
type Frame = "desktop" | "phone";

/** The bar that is not part of the design: which direction, which frame. */
function Controls({ dir, setDir, frame, setFrame }: { dir: Direction; setDir: (d: Direction) => void; frame: Frame; setFrame: (f: Frame) => void }) {
  return (
    <div className="proto-bar" role="toolbar" aria-label="Prototype controls">
      <span className="proto-bar__title">Hearth &amp; Wit redesign, round 1</span>
      <div className="proto-bar__group" role="group" aria-label="Direction">
        <button aria-pressed={dir === "a"} onClick={() => setDir("a")}>A. The street</button>
        <button aria-pressed={dir === "b"} onClick={() => setDir("b")}>B. Warm tiles</button>
      </div>
      <div className="proto-bar__group" role="group" aria-label="Frame">
        <button aria-pressed={frame === "desktop"} onClick={() => setFrame("desktop")}>Desktop</button>
        <button aria-pressed={frame === "phone"} onClick={() => setFrame("phone")}>Phone</button>
      </div>
    </div>
  );
}

/** The same top bar in both directions: the logo, the name, and the three themes. */
function TopBar() {
  return (
    <header className="hw-top">
      <a className="hw-brand" href="#top" aria-label="Hearth & Wit, home">
        <img src={logo} alt="" width="34" height="34" />
        <span className="wordmark">Hearth <span className="amp">&amp;</span> Wit</span>
      </a>
      <nav aria-label="Main">
        <a href="#learn">Learn</a>
        <a href="#outside">Get outside</a>
        <a href="#make">Make</a>
        <a href="#support">Support</a>
      </nav>
    </header>
  );
}

/** The three short promises, on paper cards. */
function Promises() {
  return (
    <section className="hw-promises" aria-labelledby="promises-title">
      <h2 id="promises-title" className="visually-hidden">What we promise</h2>
      <div className="paper"><h3>Better together</h3><p>Made to be played with someone: a parent, a friend, a classmate.</p></div>
      <div className="paper"><h3>Nothing to chase</h3><p>No ads, no streaks, no notifications. Progress is there when you look.</p></div>
      <div className="paper"><h3>Yours stays yours</h3><p>The apps collect nothing. What they save stays on your device.</p></div>
    </section>
  );
}

/** The products, by theme, as tiles. Shared by both directions so the comparison is the top of the page only. */
function Themes() {
  return (
    <>
      <section id="learn" className="hw-theme" aria-labelledby="learn-title">
        <h2 id="learn-title">Learn together</h2>
        <div className="hw-tiles">
          <article className="tile tile--mh">
            <div className="tile__art"><img className="art-phone" src={homePhone} alt="Math Hound's home: three houses on a street, Plus and Minus, Times tables, and Division, with Leo the dog on the sidewalk." /></div>
            <div className="tile__body">
              <h3>Math Hound</h3>
              <p>Math practice you can play: adding, times tables, and division, with a dog to walk to the park.</p>
              <div className="tile__actions"><a className="press press--mh" href="#">Play on the website</a></div>
              <div className="tile__links"><a href="#">Privacy</a><a href="#">Accessibility</a></div>
            </div>
          </article>
          <article className="tile tile--ws">
            <div className="tile__art"><div className="art-sheet" role="img" aria-label="A printed worksheet of times table problems."><b>Multiplication: 4s</b><span>4 × 3</span><span>4 × 7</span><span>4 × 1</span><span>4 × 9</span><span>4 × 6</span><span>4 × 10</span><span>4 × 2</span><span>4 × 8</span></div></div>
            <div className="tile__body">
              <h3>Printable worksheets</h3>
              <p>Free times table, division, and color-by-number sheets. Pick the facts, then print, with an answer key if you want one.</p>
              <div className="tile__actions"><a className="press press--ws" href="#">Open the worksheets</a></div>
            </div>
          </article>
        </div>
      </section>
      <section id="outside" className="hw-theme" aria-labelledby="outside-title">
        <h2 id="outside-title">Get outside</h2>
        <div className="hw-tiles">
          <article className="tile tile--cn">
            <div className="tile__art art-pair"><img className="art-icon" src={corniceIcon} alt="" /><img className="art-phone" src={corniceMountain} alt="Cornice showing a ski mountain in 3D, with runs, lifts, and their names." /></div>
            <div className="tile__body">
              <h3>Cornice: 3D Ski Maps</h3>
              <p>The mountain in 3D, every run and lift, which way each run faces, and routes that only go down. For a day on skis together.</p>
              <div className="tile__actions"><a className="press press--cn" href="#">Join the TestFlight</a><a className="press press--quiet" href="#">Use it in a browser</a></div>
              <p className="tile__note">An unofficial map. It is not connected with, or approved by, any resort.</p>
            </div>
          </article>
        </div>
      </section>
      <section id="make" className="hw-theme" aria-labelledby="make-title">
        <h2 id="make-title">Make and hold</h2>
        <p className="hw-lead">Math Hound clickers: real clicky keys with Leo and the four signs, 3D printed in our workshop.</p>
        <div className="hw-tiles hw-tiles--four">
          {[
            ["Leo's House", "A desk clicker shaped like the app's doghouse. Six keys.", clickHouse, "A blue doghouse clicker with a green roof, a round window key, Leo in the door, and plus, minus, times, and divide keys."],
            ["Leo's Walk", "A keychain: the doghouse, the four signs as stepping stones, and the park.", clickWalk, "A tall keychain clicker: Leo in a doghouse at the top and four sign keys below."],
            ["Collar Tag", "One round key: 6 × 7 on the front, 42 on the back.", clickTag, "A round golden tag with a 6 times 7 key, and its back showing 42."],
            ["Up and Away", "The app's hot air balloon, with Leo in the basket.", clickBalloon, "An orange striped balloon clicker with four sign keys and Leo in the basket."],
          ].map(([name, text, img, alt]) => (
            <article className="tile tile--ck" key={name}>
              <div className="tile__art art-print"><img src={img} alt={alt} /></div>
              <div className="tile__body">
                <h3>{name}</h3>
                <p>{text}</p>
                <div className="tile__actions"><a className="press press--ck" aria-disabled="true">Coming soon</a></div>
              </div>
            </article>
          ))}
        </div>
        <p className="tile__note">Pictures are renders of the print models. Photos of real prints come before the shop opens.</p>
      </section>
    </>
  );
}

function Footer() {
  return (
    <footer id="support" className="hw-foot">
      <div>
        <h2>Support</h2>
        <p>Questions, bugs, or ideas about anything here? Email <a href="#">support@hearthandwit.com</a>. Each app's privacy page says exactly what it saves and where. Clicker orders, returns, and shipping go through Etsy.</p>
      </div>
      <p className="wordmark hw-foot__mark">Hearth <span className="amp">&amp;</span> Wit</p>
    </footer>
  );
}

/** A flat mountain in the look's style: ink edges, snow caps, a chairlift, and pines. Decoration only. */
function Mountain() {
  return (
    <svg className="scene-mountain" viewBox="0 0 300 220" aria-hidden="true" focusable="false">
      <g stroke="#17202b" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M0 220 L95 60 L150 130 L205 40 L300 220 Z" fill="#7f9bb3" />
        <path d="M95 60 L72 98 L86 92 L96 104 L108 90 L120 98 Z" fill="#ffffff" />
        <path d="M205 40 L176 92 L192 84 L206 98 L220 82 L236 94 Z" fill="#ffffff" />
      </g>
      <path d="M60 205 L215 70" stroke="#17202b" strokeWidth="2" />
      {[0.25, 0.5, 0.75].map((t) => {
        const x = 60 + 155 * t, y = 205 - 135 * t;
        return <g key={t} stroke="#17202b" strokeWidth="2" fill="#4f5722"><path d={`M${x} ${y} v10`} /><rect x={x - 6} y={y + 10} width="12" height="7" rx="2" /></g>;
      })}
      {[[30, 220], [52, 220], [250, 220], [272, 220]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y} l-11 0 l11 -34 l11 34 z`} fill="#2f8a4c" stroke="#17202b" strokeWidth="2" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

/** The workshop: a small blue building with a shop window full of clickers. Decoration only. */
function Workshop() {
  return (
    <div className="scene-workshop" aria-hidden="true">
      <div className="scene-workshop__roof" />
      <div className="scene-workshop__wall">
        <div className="scene-workshop__window">
          <img src={clickHouse} alt="" /><img src={clickBalloon} alt="" /><img src={clickTag} alt="" />
        </div>
        <div className="scene-workshop__door" />
      </div>
    </div>
  );
}

/** Direction A: the street. The hero is a scene in Math Hound's world, one place per theme, each with a sign that links. */
function DirectionA() {
  return (
    <>
      <section className="scene" aria-labelledby="a-title">
        <img className="scene-cloud scene-cloud--1" src={cloud} alt="" />
        <img className="scene-cloud scene-cloud--2" src={cloud} alt="" />
        <div className="scene-title">
          <h1 id="a-title" className="sign sign--posts">Things to do together</h1>
          <p className="scene-sub">Games for the table, a map for the mountain, and toys you can click. No ads, nothing to chase.</p>
        </div>
        <img className="scene-hills" src={hills} alt="" />
        <ul className="scene-places">
          <li className="scene-place">
            <img className="scene-house" src={houseTimes} alt="" />
            <a className="sign" href="#learn">Learn together<small>Math Hound and worksheets</small></a>
          </li>
          <li className="scene-place scene-place--outside">
            <Mountain />
            <a className="sign" href="#outside">Get outside<small>Cornice: 3D Ski Maps</small></a>
          </li>
          <li className="scene-place">
            <Workshop />
            <a className="sign" href="#make">Make and hold<small>Math Hound clickers</small></a>
          </li>
        </ul>
        <img className="scene-tree scene-tree--l" src={tree} alt="" />
        <img className="scene-tree scene-tree--r" src={tree} alt="" />
        <img className="scene-fence" src={fence} alt="" />
        <div className="scene-road"><img className="scene-leo" src={leo} alt="" /></div>
        <div className="scene-lawn"><img src={flowers} alt="" /><img src={bush} alt="" /><img src={flowers} alt="" /></div>
      </section>
      <Promises />
      <Themes />
    </>
  );
}

/** Direction B: warm paper. A plain heading and the street as a framed picture, then the same tiles. */
function DirectionB() {
  return (
    <>
      <section className="b-hero" aria-labelledby="b-title">
        <div className="b-hero__words">
          <p className="b-kicker">Hearth <span className="amp">&amp;</span> Wit</p>
          <h1 id="b-title">Things to do together, at the table and outside.</h1>
          <p className="hw-lead">A math game with a dog to walk, a 3D map for a day on skis, and clickers to hold. Made to be shared, with no ads and nothing to chase.</p>
          <div className="b-hero__actions">
            <a className="press press--mh" href="#learn">Meet Math Hound</a>
            <a className="press press--quiet" href="#outside">See Cornice</a>
          </div>
        </div>
        <figure className="b-hero__pic">
          <img src={street} alt="Math Hound's street: three houses for Plus and Minus, Times tables, and Division, with Leo the dog on the road." />
        </figure>
      </section>
      <nav className="b-themes" aria-label="Themes">
        <a className="sign" href="#learn">Learn together</a>
        <a className="sign" href="#outside">Get outside</a>
        <a className="sign" href="#make">Make and hold</a>
      </nav>
      <Themes />
      <Promises />
    </>
  );
}

export default function App() {
  const [dir, setDir] = useState<Direction>("a");
  const [frame, setFrame] = useState<Frame>("desktop");
  return (
    <>
      <Controls dir={dir} setDir={setDir} frame={frame} setFrame={setFrame} />
      <div className={"proto-stage proto-stage--" + frame}>
        <div className="page" id="top">
          <a className="skip" href="#main">Skip to the content</a>
          <TopBar />
          <main id="main">{dir === "a" ? <DirectionA /> : <DirectionB />}</main>
          <Footer />
        </div>
      </div>
    </>
  );
}

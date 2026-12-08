import { useState } from "react";
import { Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  MapPin,
  Mail,
  Phone,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";
import { company, media, projects, services, team } from "./data";
const nav = [
  ["Home", "/"],
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Contact", "/contact"],
];
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduce ? 0 : 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <Link to="/" className="brand">
        <b>S</b>
        <span>
          SWARAJ<span>RISE</span>
          <small>CONSTRUCTION & REAL ESTATE</small>
        </span>
      </Link>
      <nav>
        {nav.map(([n, p]) => (
          <NavLink key={p} to={p} end={p === "/"}>
            {n}
          </NavLink>
        ))}
      </nav>
      <Link className="head-cta" to="/contact">
        Start a project <ArrowUpRight size={16} />
      </Link>
      <button
        className="menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <div className="mobile">
          {nav.map(([n, p]) => (
            <Link key={p} to={p} onClick={() => setOpen(false)}>
              {n}
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="foot-top">
        <div>
          <small>SWARAJRISE · PUNE, INDIA</small>
          <h2>
            Building spaces.
            <br />
            <i>Shaping tomorrow.</i>
          </h2>
        </div>
        <Link to="/contact">
          Have a project in mind?
          <b>
            Let's talk <ArrowUpRight />
          </b>
        </Link>
      </div>
      <div className="foot-bottom">
        <strong>SWARAJRISE®</strong>
        <div>
          {nav.map(([n, p]) => (
            <Link key={p} to={p}>
              {n}
            </Link>
          ))}
        </div>
        <div className="social">
          <a href={company.instagram}>
            <Instagram />
          </a>
          <a href={company.youtube}>
            <Youtube />
          </a>
          <a href={company.linkedin}>
            <Linkedin />
          </a>
        </div>
        <small>
          © {new Date().getFullYear()} SwarajRise. All rights reserved.
        </small>
      </div>
    </footer>
  );
}
function Heading({
  tag,
  title,
  italic,
  copy,
}: {
  tag: string;
  title: string;
  italic: string;
  copy?: string;
}) {
  return (
    <div className="heading">
      <small>{tag}</small>
      <h2>
        {title}
        <i>{italic}</i>
      </h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <div
          className="hero-bg"
          style={{ backgroundImage: `url(${media.hero})` }}
        />
        <div className="hero-shade" />
        <div className="wrap hero-copy">
          <small>ARCHITECTURE · ENGINEERING · CONSTRUCTION</small>
          <h1>
            Shaping spaces.
            <br />
            <i>Building futures.</i>
          </h1>
          <p>
            Where architectural vision meets engineering precision. We create
            thoughtfully designed spaces built around quality, functionality,
            and lasting value.
          </p>
          <div className="actions">
            <Link className="btn light" to="/projects">
              Explore our projects <ArrowUpRight />
            </Link>
            <Link className="plain" to="/contact">
              Let's build together <ArrowUpRight />
            </Link>
          </div>
        </div>
        <div className="hero-foot wrap">
          <span>01 — 04</span>
          <span>PUNE · MAHARASHTRA · INDIA</span>
          <a href="#intro">
            SCROLL TO EXPLORE <ArrowDown />
          </a>
        </div>
      </section>
      <section className="section intro" id="intro">
        <div className="wrap two">
          <Reveal>
            <small>01 / THE SWARAJRISE APPROACH</small>
            <img
              className="intro-img"
              src={media.intro}
              alt="Temporary contemporary interior"
            />
          </Reveal>
          <div>
            <Reveal>
              <h2>
                Architecture that inspires.<i>Engineering that endures.</i>
              </h2>
              <p className="lead">
                SwarajRise is a construction and real estate venture dedicated
                to bringing architectural visions to life through thoughtful
                planning, quality construction, and detailed execution.
              </p>
              <p>
                From residential spaces to commercial developments, we approach
                every project with a commitment to craftsmanship, functionality,
                and reliability.
              </p>
              <Link className="underline" to="/about">
                Discover our story <ArrowUpRight />
              </Link>
              <div className="est">
                <span>ESTABLISHED</span>
                <b>2023</b>
                <span>PUNE, MAHARASHTRA</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section expertise">
        <div className="wrap">
          <Reveal>
            <Heading
              tag="02 / WHAT WE DO"
              title="Building beyond "
              italic="expectations."
              copy="A considered range of construction and design capabilities, brought together by one commitment to thoughtful execution."
            />
          </Reveal>
          <div className="services">
            {services.map(([title, copy, img], i) => (
              <Reveal key={title} delay={(i % 4) * 0.05}>
                <article>
                  <div>
                    <img
                      src={img}
                      alt={`Temporary visual for ${title}`}
                      loading="lazy"
                    />
                    <b>0{i + 1}</b>
                  </div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section dark">
        <div className="wrap">
          <div className="split-head">
            <Reveal>
              <small>03 / SELECTED WORK</small>
              <h2>
                Spaces that<i>tell stories.</i>
              </h2>
            </Reveal>
            <Reveal>
              <p>
                Every project represents a vision brought to life through
                thoughtful design, engineering, and execution.
              </p>
              <Link className="btn outline" to="/projects">
                Explore all projects <ArrowUpRight />
              </Link>
            </Reveal>
          </div>
          <div className="feature-projects">
            {projects.slice(0, 3).map(([client, loc, img], i) => (
              <Reveal key={i} className={`feature f${i}`}>
                <Link to="/projects">
                  <div>
                    <img
                      src={img}
                      alt={`Temporary project visual ${i + 1}`}
                      onError={(e) => {
                        e.currentTarget.src = [media.a, media.b, media.c][i];
                      }}
                    />
                    <b>
                      <ArrowUpRight />
                    </b>
                  </div>
                  <small>{loc}</small>
                  <h3>{client}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="film">
        <div
          className="film-bg"
          style={{ backgroundImage: `url(${media.film})` }}
        />
        <div className="film-shade" />
        <div className="wrap film-copy">
          <small>A CLOSER LOOK AT OUR CRAFT</small>
          <h2>
            Crafting spaces.<i>Creating experiences.</i>
          </h2>
          <p>
            From the first architectural concept to the final finishing details,
            we believe every space deserves thoughtful execution.
          </p>
          <Link to="/about">
            Explore our approach <ArrowUpRight />
          </Link>
        </div>
        <label>TEMPORARY VISUAL — REPLACE WITH BRAND FILM</label>
      </section>
      <section className="section">
        <div className="wrap">
          <Reveal>
            <Heading
              tag="04 / HOW WE WORK"
              title="From vision to "
              italic="reality."
              copy="A clear, collaborative journey from the first conversation to the final details."
            />
          </Reveal>
          <div className="process">
            {[
              [
                "01",
                "Understand",
                "Discover client requirements and project vision.",
              ],
              ["02", "Plan", "Develop architectural concepts and planning."],
              ["03", "Design", "Prepare drawings and structural details."],
              [
                "04",
                "Execute",
                "Bring the vision to life through construction and site execution.",
              ],
              [
                "05",
                "Deliver",
                "Focus on quality, detail, and project completion.",
              ],
            ].map(([n, t, c]) => (
              <Reveal key={n}>
                <div>
                  <small>{n}</small>
                  <h3>{t}</h3>
                  <p>{c}</p>
                  <ArrowUpRight />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section expertise">
        <div className="wrap">
          <Reveal>
            <Heading
              tag="05 / THE PEOPLE BEHIND THE WORK"
              title="The people behind "
              italic="every structure."
            />
          </Reveal>
          <div className="team">
            {team.map(([name, role, img], i) => (
              <Reveal key={name}>
                <article>
                  <img
                    src={img}
                    alt={name}
                    onError={(e) => {
                      e.currentTarget.src = i ? media.d : media.b;
                    }}
                  />
                  <small>SWARAJRISE · TEAM</small>
                  <h3>{name}</h3>
                  <p>{role}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section forest">
        <div className="wrap values">
          <Reveal>
            <small>06 / WHAT WE BELIEVE</small>
            <h2>
              Built on<i>what matters.</i>
            </h2>
          </Reveal>
          <div>
            {[
              [
                "01",
                "Precision",
                "Every detail matters. We value thoughtful planning and engineering accuracy.",
              ],
              [
                "02",
                "Quality",
                "Lasting structures begin with quality materials, workmanship, and execution.",
              ],
              [
                "03",
                "Trust",
                "Strong relationships and transparent communication are central to every project.",
              ],
            ].map(([n, t, c]) => (
              <Reveal key={n}>
                <article>
                  <small>{n}</small>
                  <div>
                    <h3>{t}</h3>
                    <p>{c}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section cta">
        <div className="wrap">
          <Reveal>
            <small>LET'S MAKE SOMETHING LASTING</small>
            <h2>
              Have a space in mind?<i>Let's build it together.</i>
            </h2>
            <p>
              Whether you are planning a new home, exploring a commercial
              development, or looking for construction expertise, let's start a
              conversation.
            </p>
            <Link className="btn dark-btn" to="/contact">
              Get in touch <ArrowUpRight />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
function About() {
  return (
    <>
      <section
        className="inner-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,#17231bd9,#17231b44),url(${media.hero})`,
        }}
      >
        <div className="wrap">
          <small>ABOUT SWARAJRISE</small>
          <h1>
            Thoughtful by design.
            <br />
            <i>Precise by nature.</i>
          </h1>
          <p>
            Bringing architectural visions to life through planning, quality
            construction, and detailed execution.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap two">
          <Reveal>
            <small>OUR STORY / 2023</small>
            <h2>
              Building with<i>purpose.</i>
            </h2>
          </Reveal>
          <Reveal>
            <p className="lead">
              SwarajRise is a construction and real estate venture established
              in Pune, Maharashtra, in 2023.
            </p>
            <p>
              We are dedicated to bringing client visions to life by
              understanding their needs and shaping designs around them. Our
              approach brings together architectural planning, engineering
              detail, quality construction, and practical execution.
            </p>
            <p>
              From residential spaces to commercial developments, our focus
              remains on craftsmanship, functionality, and reliability.
            </p>
          </Reveal>
        </div>
      </section>
      <div className="about-band">
        <img src={media.intro} alt="Temporary architectural visual" />
        <span>DESIGN · DETAIL · EXECUTION</span>
      </div>
      <section className="section expertise">
        <div className="wrap two">
          <Reveal>
            <small>OUR MISSION</small>
            <h2>
              Understand the vision.<i>Respect every detail.</i>
            </h2>
          </Reveal>
          <Reveal>
            <p className="lead">
              To provide exceptional service by understanding the dreams and
              requirements of our clients, and translating them into thoughtful
              spaces.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section forest">
        <div className="wrap values">
          <Reveal>
            <small>OUR PHILOSOPHY</small>
            <h2>
              Three principles.<i>One commitment.</i>
            </h2>
          </Reveal>
          <div>
            {[
              [
                "01",
                "Precision",
                "Thoughtful planning and engineering accuracy.",
              ],
              [
                "02",
                "Quality",
                "Quality materials, workmanship, and execution.",
              ],
              [
                "03",
                "Trust",
                "Strong relationships and transparent communication.",
              ],
            ].map(([n, t, c]) => (
              <article key={n}>
                <small>{n}</small>
                <div>
                  <h3>{t}</h3>
                  <p>{c}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section cta">
        <div className="wrap">
          <h2>
            Have a project in mind?<i>Let's talk.</i>
          </h2>
          <Link className="btn dark-btn" to="/contact">
            Contact SwarajRise <ArrowUpRight />
          </Link>
        </div>
      </section>
    </>
  );
}
function Projects() {
  const [filter, setFilter] = useState("All");
  const list =
    filter === "All" ? projects : projects.filter((p) => p[0] === filter);
  return (
    <>
      <section
        className="inner-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,#17231bd9,#17231b44),url(${media.film})`,
        }}
      >
        <div className="wrap">
          <small>THE PORTFOLIO</small>
          <h1>
            Spaces that
            <br />
            <i>tell stories.</i>
          </h1>
          <p>
            A selection of project references from the SwarajRise portfolio.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="split-head">
            <div>
              <small>PROJECT INDEX / 08 ENTRIES</small>
              <h2>
                Made with<i>intention.</i>
              </h2>
            </div>
            <p>
              Project names, locations, and services are retained from the
              existing portfolio. Images are temporary until original project
              media is added.
            </p>
          </div>
          <div className="filters">
            {["All", "Santosh Mane Sir", "Amol Shinde Sir"].map((x) => (
              <button
                className={filter === x ? "selected" : ""}
                key={x}
                onClick={() => setFilter(x)}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="portfolio">
            {list.map(([client, loc, img], i) => (
              <Reveal key={`${client}-${i}`}>
                <article>
                  <div>
                    <img
                      src={img}
                      alt={`Temporary project visual for ${client}`}
                      onError={(e) => {
                        e.currentTarget.src = [
                          media.a,
                          media.b,
                          media.c,
                          media.d,
                        ][i % 4];
                      }}
                    />
                    <b>0{i + 1}</b>
                  </div>
                  <small>{loc}</small>
                  <h3>{client}</h3>
                  <p>
                    2D Drawing · Structural Drawings · 3D Drawing · Engineers
                    Daily Site Visit
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
function Contact() {
  const [status, setStatus] = useState("");
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`SwarajRise enquiry — ${d.get("type")}`);
    const body = encodeURIComponent(
      `Name: ${d.get("name")}\\nEmail: ${d.get("email")}\\nPhone: ${d.get("phone")}\\nProject type: ${d.get("type")}\\nLocation: ${d.get("location")}\\n\\nMessage:\\n${d.get("message")}`,
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setStatus(
      "Your email application should open with the enquiry details. Please send the email to complete your enquiry.",
    );
  }
  return (
    <>
      <section
        className="inner-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,#17231bd9,#17231b44),url(${media.hero})`,
        }}
      >
        <div className="wrap">
          <small>START A CONVERSATION</small>
          <h1>
            Let's build
            <br />
            <i>something lasting.</i>
          </h1>
          <p>
            Tell us about the space you have in mind. We would be glad to hear
            from you.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap contact-grid">
          <Reveal>
            <small>GET IN TOUCH</small>
            <h2>
              Every great space starts with a <i>conversation.</i>
            </h2>
            <p>
              Share a little about your project and the team can connect with
              you directly.
            </p>
            <div className="details">
              <a href={`mailto:${company.email}`}>
                <Mail />
                <span>
                  EMAIL<b>{company.email}</b>
                </span>
              </a>
              <a href={`tel:${company.phoneHref}`}>
                <Phone />
                <span>
                  PHONE<b>{company.phone}</b>
                </span>
              </a>
              <div>
                <MapPin />
                <span>
                  LOCATION<b>{company.location}</b>
                </span>
              </div>
            </div>
            <div className="social">
              <a href={company.instagram}>
                <Instagram />
              </a>
              <a href={company.youtube}>
                <Youtube />
              </a>
              <a href={company.linkedin}>
                <Linkedin />
              </a>
            </div>
          </Reveal>
          <Reveal>
            <form className="form" onSubmit={submit}>
              <div className="form-row">
                <label>
                  Name
                  <input name="name" required placeholder="Your full name" />
                </label>
                <label>
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Phone
                  <input name="phone" type="tel" required placeholder="+91" />
                </label>
                <label>
                  Project type
                  <select name="type" required defaultValue="">
                    <option value="" disabled>
                      Select project type
                    </option>
                    <option>Residential construction</option>
                    <option>Commercial construction</option>
                    <option>Architectural planning & design</option>
                    <option>Interior design</option>
                    <option>Real estate development</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>
              <label>
                Project location
                <input
                  name="location"
                  required
                  placeholder="City, area or site location"
                />
              </label>
              <label>
                Tell us about your project
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="A few details about your plans..."
                />
              </label>
              <button className="btn dark-btn">
                Prepare enquiry <ArrowUpRight />
              </button>
              {status && <p role="status">{status}</p>}
              <small>
                This form prepares an email in your email application. It does
                not send data to a server.
              </small>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
export default function App() {
  const loc = useLocation();
  return (
    <>
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={loc.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </>
  );
}

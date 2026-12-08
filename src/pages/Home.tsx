import { Link } from "react-router-dom";
import { media, projects, services, team } from "../data";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal";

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

const Home = () => {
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
                    className="w-full aspect-[1.1] object-contain bg-black"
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
};

export default Home;

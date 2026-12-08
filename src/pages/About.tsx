import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { media } from "../data";

const About = () => {
  return (
    <>
      <section
        className="inner-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,#17231bd9,#17231b44),url(${media.b})`,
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
};

export default About;

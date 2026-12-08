import { useState } from "react";
import { media, projects } from "../data";
import Reveal from "../components/Reveal";

const Projects = () => {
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
};

export default Projects;

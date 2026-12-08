import { useState } from "react";
import { Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";
import { company } from "./data";
import Home from "./pages/Home";

import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
const nav = [
  ["Home", "/"],
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Contact", "/contact"],
];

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

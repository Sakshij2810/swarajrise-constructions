import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import React, { useState } from "react";
import Reveal from "../components/Reveal";
import { company, media } from "../data";

const Contact = () => {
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
          backgroundImage: `linear-gradient(90deg,#17231bd9,#17231b44),url(${media.d})`,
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
};

export default Contact;

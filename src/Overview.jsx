import Icon from "./Icon";
import { useState } from "react";
const photos = [
  ["school.webp", "Students walking to school"],
  ["photo0.webp", "A classroom experiment"],
  ["photo2.webp", "A robotics project"],
];
export function Hero() {
  const [slide, setSlide] = useState(0);
  function move(direction) {
    setSlide((i) => (i + direction + photos.length) % photos.length);
  }
  return (
    <section id="home">
      <div className="photos">
        {photos.map(([src, alt], i) => (
          <img
            key={src}
            src={src}
            alt={alt}
            className={slide === i ? "show" : ""}
            aria-hidden={i !== slide}
          />
        ))}
      </div>
      <div className="wrap hero">
        <div className="intro">
          <small>PMK Nexa Solutions</small>
          <h1>
            DAV 360°
            <br />
            Growth <em>Strategy</em>
          </h1>
          <p>
            A plan to grow admissions, strengthen DAV’s digital presence and
            build lasting trust with families.
          </p>
          <div className="actions">
            <a className="btn" href="#strategy">
              Explore Strategy <Icon name="arrow" />
            </a>
            <a className="btn outline" href="#services">
              <Icon name="grid" />
              Our Services
            </a>
          </div>
        </div>
        <div className="controls">
          <a href="#services">
            <span className="mouse"></span>Scroll to explore
          </a>
          <div>
            <b id="number" aria-live="polite">
              0{slide + 1}
            </b>
            <span
              className="track"
              style={{
                "--progress": ((slide + 1) * 100) / photos.length + "%",
              }}
            ></span>
            03
            <button
              id="prev"
              onClick={() => move(-1)}
              aria-label="Previous photo"
            >
              ←
            </button>
            <button id="next" onClick={() => move(1)} aria-label="Next photo">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <small>PMK Nexa Solutions</small>
        <h2>Our Services</h2>
        <p>
          Connecting businesses with the right support, resources and
          opportunities.
        </p>
        <div className="services">
          <article>
            <Icon name="performance" />
            <div>
              <b>01</b>
              <h3>Business Development Support</h3>
              <p>
                Helping businesses identify opportunities, connections and
                avenues for growth.
              </p>
            </div>
          </article>
          <article>
            <Icon name="people" />
            <div>
              <b>02</b>
              <h3>Vendor Network Solutions</h3>
              <p>
                Building reliable networks between businesses and suitable
                vendors.
              </p>
            </div>
          </article>
          <article>
            <Icon name="event" />
            <div>
              <b>03</b>
              <h3>Event Operations</h3>
              <p>
                Professional event management for corporate events, weddings,
                and special occasions.
              </p>
            </div>
          </article>
          <article>
            <Icon name="gear" />
            <div>
              <b>04</b>
              <h3>Technical Projects</h3>
              <p>
                Technical expertise to plan, develop, and deliver innovative
                projects.
              </p>
            </div>
          </article>
          <article>
            <Icon name="marketing" />
            <div>
              <b>05</b>
              <h3>Digital Marketing</h3>
              <p>
                Digital marketing solutions for content creation, social media
                management, and audience growth.
              </p>
            </div>
          </article>
          <article>
            <Icon name="drone" />
            <div>
              <b>06</b>
              <h3>Drone Surveying</h3>
              <p>
                Aerial surveys and site mapping for land, buildings and
                infrastructure projects.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
export function Objectives() {
  return (
    <section id="strategy" className="tint center">
      <div className="wrap">
        <small>Our target</small>
        <h2>Our Objectives for DAV</h2>
        <svg
          className="target"
          viewBox="0 0 200 150"
          aria-label="Arrow hitting the target"
        >
          <circle
            cx="90"
            cy="80"
            r="64"
            fill="white"
            stroke="#0054a6"
            strokeWidth="11"
          />
          <circle
            cx="90"
            cy="80"
            r="40"
            fill="none"
            stroke="#0054a6"
            strokeWidth="12"
          />
          <circle cx="90" cy="80" r="21" fill="#80d548" />
          <g stroke="#092341" strokeWidth="5" strokeLinejoin="round">
            <path d="M90 80L161 25M91 65L90 80L105 80" fill="none" />
            <path
              d="M153 31L156 16L176 2L174 16L188 17L169 32Z"
              fill="#80d548"
            />
          </g>
        </svg>
        <div className="branches">
          <a href="#admissions">Admissions ↗</a>
          <a href="#digital">Digital Marketing ↗</a>
          <a href="#brand">Brand Re-establishment ↗</a>
        </div>
      </div>
    </section>
  );
}
export function Admissions() {
  return (
    <section id="admissions" className="wrap">
      <small>01 / School outreach</small>
      <h2>Admissions</h2>
      <p>
        Reach families in Rajam, Palakonda and Bhogapuram for admissions from
        LKG to Class XI.
      </p>
      <div className="split outreach">
        <div>
          <h3>01 &nbsp; Conduct campaigns</h3>
          <ol className="meetings">
            <li>
              <b>Student meet</b>Ask students about their interests and the
              support they want at school.
            </li>
            <li>
              <b>Parent meet</b>Discuss subject choices, admission steps and
              questions from families.
            </li>
            <li>
              <b>Communication and discipline</b>Use a group activity to show
              how listening, taking turns and keeping commitments help students
              learn together.
            </li>
          </ol>
        </div>
        <img
          src="photo1.webp"
          alt="A parent speaking with a school representative"
        />
      </div>
      <ol start="2" className="routes">
        <li>
          <b>Campus visits</b>Guide families through classrooms, labs and
          activity spaces.
        </li>
        <li>
          <b>Parent–teacher outreach</b>Give families time to discuss their
          child’s learning needs with teachers.
        </li>
        <li>
          <b>Technology at DAV</b>Demonstrate a classroom tool in a short
          lesson.
        </li>
        <li>
          <b>Share survey findings</b>Show parents what families asked for and
          how DAV plans to respond.
        </li>
        <li>
          <b>Digital presence</b>Share school activities, admission dates and
          enquiry details online.
        </li>
        <li>
          <b>Hoardings</b>Display local admission notices with a contact number
          and directions.
        </li>
        <li>
          <b>Class XI hostel flaws</b>Ask students and parents about hostel
          concerns, verify reported issues and agree on improvements with school
          management.
        </li>
      </ol>
      <div id="whatsapp">
        <h3 className="whatsapp">
          <svg viewBox="0 0 32 32" width="39" height="39" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#25D366" />
            <path
              d="M6.5 26l1.4-5A10.5 10.5 0 1 1 12 25Z"
              stroke="white"
              strokeWidth="1.9"
              fill="none"
            />
            <path
              fill="white"
              d="M12 10c-.6 0-2 1.5-2 3.1 0 3 5.1 9 9.4 9 1.6 0 3.1-1.2 3.1-2.8 0-.5-3.2-2-3.6-1.9-.5.1-1.3 1.7-1.7 1.6-1.4-.4-3.6-2.4-4-3.6-.1-.4 1.4-1.3 1.2-2L13.2 10.5Q13 10 12 10"
            />
          </svg>
          WhatsApp Automation for Admissions
        </h3>
        <p className="bulk">
          Send bulk WhatsApp messages only to families who opt in for LKG to
          Class XI admission updates.
        </p>
        <ol className="message-flow" aria-label="Admissions messaging steps">
          <li>
            <Icon name="people" />
            <div>
              <b>Collect opt-ins</b>
              <p>Parents choose to receive admission updates.</p>
            </div>
          </li>
          <li>
            <Icon name="group" />
            <div>
              <b>Group families</b>
              <p>Match each family to the campus and class they selected.</p>
            </div>
          </li>
          <li>
            <Icon name="picture" />
            <div>
              <b>Prepare the message</b>
              <p>Add the admission poster, deadline and contact details.</p>
            </div>
          </li>
          <li>
            <Icon name="send" />
            <div>
              <b>Schedule and send</b>
              <p>Exclude opt-outs and send each group its admission notice.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

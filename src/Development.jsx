import Icon from "./Icon";
import { ideas, work, trust } from "./content";
function NumberedList({ id, items, className }) {
  return (
    <div id={id} className={className}>
      {items.map((text, i) => (
        <div key={text}>
          <b>{String(i + 1).padStart(2, "0")}</b>
          {text}
        </div>
      ))}
    </div>
  );
}
export function Brand() {
  return (
    <section id="brand" className="night">
      <div className="wrap">
        <small>03 / Brand re-establishment</small>
        <h2>Building trust from inside the school</h2>
        <div className="split">
          <img
            src="photo2.webp"
            alt="Students collaborating on a robotics activity"
          />
          <div id="trust">
            {trust.map(([title, body], i) => (
              <details name="trust" key={title} open={i === 0}>
                <summary>{title}</summary>
                <p>{body}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Branches() {
  return (
    <section className="wrap" id="branches">
      <small>School development</small>
      <h2>Branch-wise Strategic Focus</h2>
      <div className="branch-plan">
        <article>
          <h3>Rajam</h3>
          <strong>Admissions growth and Class XI promotion</strong>
          <p>
            Increase enrolment from Nursery to Class X and launch a dedicated
            campaign for Class XI admissions.
          </p>
        </article>
        <article>
          <h3>Palakonda</h3>
          <strong>Brand recognition and admissions growth</strong>
          <p>
            Promote the classes already offered and help more local families
            discover the school.
          </p>
        </article>
        <article>
          <h3>Bhogapuram</h3>
          <strong>Awareness before launch</strong>
          <p>
            Build the branch’s online presence and introduce the school to local
            families before it opens.
          </p>
        </article>
      </div>
      <div id="requirements">
        <small>Proposals for DAV management</small>
        <h2>Campus Requirements</h2>
        <div className="campus-list">
          <article>
            <h3>Rajam</h3>
            <ol>
              <li>Recruit teachers to address faculty shortages.</li>
              <li>Equip classrooms with smart teaching tools.</li>
              <li>Organise a student talent showcase.</li>
            </ol>
          </article>
          <article>
            <h3>Palakonda</h3>
            <ol>
              <li>Install digital boards.</li>
              <li>Provide suggestion boxes for teachers.</li>
              <li>Install classroom speakers.</li>
              <li>Provide cupboards for students to store their books.</li>
              <li>Keep washrooms clean and hygienic.</li>
            </ol>
          </article>
        </div>
      </div>
      <h3>Ideas for school development</h3>
      <NumberedList id="ideas" items={ideas} />
    </section>
  );
}
export function Deliverables() {
  return (
    <section id="deliverables" className="wrap">
      <small>PMK Nexa Solutions</small>
      <h2>Our deliverables</h2>
      <NumberedList id="work" className="grid" items={work} />
    </section>
  );
}
export function Roadmap() {
  return (
    <section id="roadmap" className="tint">
      <div className="wrap">
        <small>PMK Nexa Solutions · DAV Public School</small>
        <h2>Branding &amp; Digital Marketing Roadmap</h2>
        <div className="route-map">
          <div className="road-art" aria-hidden="true">
            <svg viewBox="0 0 1000 188" preserveAspectRatio="none">
              <defs>
                <path
                  id="lane"
                  d="M20 24 H941 C989 24 989 94 941 94 H59 C11 94 11 164 59 164 H980"
                />
              </defs>
              <g fill="none" strokeLinecap="round">
                <use href="#lane" stroke="#c6d9ec" strokeWidth="27" />
                <use href="#lane" stroke="#092341" strokeWidth="21" />
                <use
                  href="#lane"
                  stroke="#ecf5ff"
                  strokeWidth="2"
                  strokeDasharray="10 11"
                />
                <use
                  href="#lane"
                  className="traveller"
                  stroke="#80d548"
                  strokeWidth="6"
                  strokeDasharray="34 3200"
                />
              </g>
            </svg>
            <span className="start">Start</span>
            <span className="finish">Goal</span>
          </div>
          <ol className="stops">
            <li>
              <span>01</span>
              <h3>Brand setup</h3>
              <p>
                Set up the website and social profiles. Choose a colour palette
                and design banners using campus photos and drone footage.
              </p>
            </li>
            <li>
              <span>02</span>
              <h3>Community outreach</h3>
              <p>
                Meet families at local events, run student awareness sessions
                and share highlights from the school community.
              </p>
            </li>
            <li>
              <span>03</span>
              <h3>Social media content</h3>
              <p>
                Create 30-second reels, posters and daily stories. Produce
                three-minute films about school life, facilities and teaching.
              </p>
            </li>
            <li>
              <span>04</span>
              <h3>Monthly publishing</h3>
              <p>
                Plan the month’s posts, write captions, schedule daily updates
                and reply to parents. Review which stories spark enquiries.
              </p>
            </li>
            <li>
              <span>05</span>
              <h3>Admissions growth</h3>
              <p>
                Review enquiries, visits and applications with each branch. Use
                family feedback to improve the next round of outreach.
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
export function Team() {
  return (
    <section className="wrap" id="team">
      <h2>Our Team</h2>
      <ul className="team-row">
        <li>
          <Icon name="briefcase" />
          Project Manager
        </li>
        <li>
          <Icon name="growth" />
          Marketing Strategist
        </li>
        <li>
          <Icon name="content" />
          Content Writer
        </li>
        <li>
          <Icon name="design" />
          Graphic Designer
        </li>
        <li>
          <Icon name="video" />
          Videographer
        </li>
        <li>
          <Icon name="edit" />
          Video Editor
        </li>
      </ul>
    </section>
  );
}
export function Survey() {
  return (
    <section id="survey" className="night center">
      <div className="wrap">
        <small>Real-world research</small>
        <h2>The Voice of Parents</h2>
        <a
          className="survey-video"
          href="https://drive.google.com/file/d/1fBVcJcAmdQTcDddSdY3D8kwKpyz5wstq/view"
          aria-label="Play the Rajam field survey video on Google Drive"
        >
          <img src="photo1.webp" alt="" />
          <span aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 4L20 12L7 20Z" />
            </svg>
          </span>
        </a>
        <h3>
          Beyond Admissions. Beyond Marketing.
          <br />
          <em>Building a Better DAV.</em>
        </h3>
        <p>PMK Nexa Solutions · Your Growth. Our Network.</p>
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <footer id="contact" className="night">
      <div className="wrap">
        <h2>Offices &amp; Connect</h2>
        <address>
          <div>
            <b>Head office</b>Vizag – Madhurawada,
            <br />
            Andhra Pradesh, India
          </div>
          <div>
            <b>Branch office</b>Krishna Complex (First Floor), Palakonda Road,
            Rajam, Srikakulam district, Andhra Pradesh, 532127
          </div>
          <div>
            <b>Contact PMK Nexa Solutions</b>
            <a href="tel:+918688007523">+91 86880 07523</a>
            <a
              href="https://pmknexa.vercel.app"
              title="Visit the PMK Nexa Solutions website"
            >
              info@pmknexasolutions.com
            </a>
            <a href="mailto:pmknexasolutions@gmail.com">
              pmknexasolutions@gmail.com
            </a>
          </div>
        </address>
        <div className="social">
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

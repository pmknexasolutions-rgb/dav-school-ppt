import Icon from "./Icon";
import { useRef, useState } from "react";
import { week, adExamples } from "./content";
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const periods = [
  "Morning · DAV facts",
  "Afternoon · School life",
  "Evening · Engagement",
];
const dayPhotos = [
  "photo3",
  "school",
  "photo0",
  "photo2",
  "school",
  "photo0",
  "photo1",
];
const formats = adExamples.map(([name]) => name + " Ads");
function Choices({ id, label, labels, value, onChange }) {
  return (
    <div id={id} role="group" aria-label={label}>
      {labels.map((text, i) => (
        <button
          key={text}
          className={value === i ? "selected" : ""}
          aria-pressed={value === i}
          onClick={() => onChange(i)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
export function Digital() {
  const [day, setDay] = useState(0);
  return (
    <section id="digital" className="tint">
      <div className="wrap">
        <div className="center">
          <small>02 / Online outreach</small>
          <h2>Digital Marketing</h2>
          <div className="fork">
            <a href="#presence">Digital Presence</a>
            <a href="#performance">Performance Marketing</a>
          </div>
        </div>
        <div id="presence">
          <h3>Digital Presence</h3>
          <h4>Social Media Marketing</h4>
          <div className="channels">
            <article>
              <span>Long videos</span>
              <b>YouTube</b>Publish full campus tours, teacher interviews and
              school event recordings.
            </article>
            <article>
              <span>Daily posts</span>
              <b>Instagram, Threads &amp; Facebook</b>Share three Instagram
              posts every day. Adapt the stories into Threads conversations and
              Facebook updates.
            </article>
            <article>
              <span>Professional content</span>
              <b>LinkedIn</b>Highlight teaching practices, faculty achievements
              and institutional partnerships.
            </article>
          </div>
        </div>
        <div className="split">
          <div>
            <h3>Instagram content calendar</h3>
            <strong>3 daily posts · 21 per week · 90 in 30 days</strong>
            <Choices
              id="days"
              label="Day of week"
              labels={days}
              value={day}
              onChange={setDay}
            />
            <div key={day} id="posts" aria-live="polite">
              {week[day].map((post, i) => (
                <div key={post}>
                  <b>{periods[i]}</b>
                  {post}
                </div>
              ))}
            </div>
          </div>
          <div className="phone">
            <b>◎ &nbsp; DAV &nbsp;·&nbsp; Post preview</b>
            <img
              id="postimg"
              src={dayPhotos[day] + ".webp"}
              alt="Illustrative school post"
            />
            <b>♡ &nbsp; ◯ &nbsp; ↗</b>
            <p id="caption">{week[day][1]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
export function WhyLink() {
  return (
    <section id="why-dav" className="wrap">
      <div className="feature">
        <small>DAV Public School</small>
        <h2>
          Why <em>DAV?</em>
        </h2>
        <p>
          What does a school day look like through a student’s eyes? Explore
          seven video ideas, from a flight over the campus to conversations with
          families.
        </p>
        <a className="btn" href="why.html">
          Explore Why DAV <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}
export function Performance() {
  const [ad, setAd] = useState(0);
  const demo = useRef(null);
  const [format, alt, caption, headline, cta, note] = adExamples[ad];
  function preview(index) {
    setAd(index);
    demo.current
      .querySelectorAll("#ads button")
      [index].focus({ preventScroll: true });
    demo.current.scrollIntoView({ block: "center" });
  }
  return (
    <section className="wrap" id="performance">
      <h2>Performance Marketing</h2>
      <h3>Meta Ads Structure Explained</h3>
      <p>
        One admissions campaign, two local audiences and two ads per audience.
      </p>
      <div className="meta-map">
        <div className="root-node">
          <Icon name="growth" />
          <div>
            <b>Campaign</b>Generate admission enquiries for DAV
          </div>
        </div>
        <div className="sets">
          <div className="set">
            <div className="audience">
              <Icon name="people" />
              <div>
                <b>Ad Set 1</b>Families in Rajam
              </div>
            </div>
            <div className="creatives">
              <button onClick={() => preview(1)}>
                <Icon name="video" />
                <b>Ad 1</b>Robotics video
              </button>
              <button onClick={() => preview(0)}>
                <Icon name="picture" />
                <b>Ad 2</b>Science photo
              </button>
            </div>
          </div>
          <div className="set">
            <div className="audience">
              <Icon name="people" />
              <div>
                <b>Ad Set 2</b>Families in Palakonda
              </div>
            </div>
            <div className="creatives">
              <button onClick={() => preview(1)}>
                <Icon name="video" />
                <b>Ad 1</b>Robotics video
              </button>
              <button onClick={() => preview(0)}>
                <Icon name="picture" />
                <b>Ad 2</b>Science photo
              </button>
            </div>
          </div>
        </div>
        <p>Choose an ad above to see its sample post below.</p>
      </div>
      <div className="meta-guide">
        <div>
          <h3>What does each level do?</h3>
          <dl>
            <dt>Campaign</dt>
            <dd>Choose the goal, such as receiving admission enquiries.</dd>
            <dt>Ad set</dt>
            <dd>Define the audience, placements and schedule.</dd>
            <dt>Ad</dt>
            <dd>
              Combine a photo or video with a headline, message and call to
              action.
            </dd>
          </dl>
        </div>
        <div>
          <h3>How does the budget work?</h3>
          <dl>
            <dt>Campaign</dt>
            <dd>Use one shared budget across both locations.</dd>
            <dt>Ad set</dt>
            <dd>
              Alternatively, set separate spending limits for Rajam and
              Palakonda.
            </dd>
            <dt>Ads</dt>
            <dd>
              Each pair shares its ad set’s allocation. Compare cost per enquiry
              across creatives.
            </dd>
          </dl>
        </div>
      </div>
      <div className="split ad-demo" ref={demo}>
        <div>
          <small>Choose an ad format</small>
          <Choices
            id="ads"
            label="Ad formats"
            labels={formats}
            value={ad}
            onChange={setAd}
          />
          <p id="ad-note" key={ad} aria-live="polite">
            {note}
          </p>
        </div>
        <figure className="ad-example">
          <div className="advert">
            <div className="ad-head">
              <span aria-hidden="true">DAV</span>
              <div>
                <b>DAV Public School</b>
                <div>
                  Sponsored · <span id="ad-format">{format}</span>
                </div>
              </div>
            </div>
            <p id="ad-caption">{caption}</p>
            <img src={"ad-" + ad + ".webp"} alt={alt} />
            <div className="ad-strip">
              <strong id="copy" key={ad}>
                {headline}
              </strong>
              <span id="ad-cta">{cta}</span>
            </div>
          </div>
          <figcaption>Sample ad · AI-generated image</figcaption>
        </figure>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import Icon from "./Icon";
import { Hero, Services, Objectives, Admissions } from "./Overview";
import { Digital, WhyLink, Performance } from "./Marketing";
import {
  Brand,
  Branches,
  Deliverables,
  Roadmap,
  Team,
  Survey,
  Contact,
} from "./Development";

const links = [
  ["home", "Home"],
  ["strategy", "Our Strategy"],
  ["admissions", "Admissions"],
  ["digital", "Digital Marketing"],
  ["brand", "Brand"],
  ["deliverables", "Deliverables"],
  ["roadmap", "Roadmap"],
];

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    function sync() {
      const item = links.findLast(
        ([id]) =>
          document.getElementById(id).getBoundingClientRect().top <= 150,
      );
      setActive(item?.[0] ?? "home");
    }
    function close(e) {
      if (e.key === "Escape") setOpen(false);
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    document.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", sync);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#home" onClick={() => setOpen(false)}>
          <img src="pmk.jpeg" alt="PMK Nexa Solutions" />
        </a>
        <nav id="navigation" className={open ? "open" : ""}>
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="btn watch download"
            href="DAV-School-Strategic-Proposal.pdf"
            download="DAV-School-Strategic-Proposal.pdf"
            aria-label="Download Strategic Proposal PDF"
            title="Download Strategic Proposal PDF"
            onClick={() => setOpen(false)}
          >
            <Icon name="download" />
            Download PDF
          </a>
          <a className="btn watch" href="#survey" onClick={() => setOpen(false)}>
            <Icon name="play" />
            Survey Video
          </a>
        </div>
        <button
          id="menu"
          aria-label="Toggle menu"
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("seen");
            observer.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px -8%" },
    );
    document
      .querySelectorAll("section,.grid,#ideas,.services,.message-flow")
      .forEach((el) => {
        observer.observe(el);
        if (el.tagName !== "SECTION")
          Array.from(el.children).forEach((child, i) =>
            child.style.setProperty("--delay", i * 0.07 + "s"),
          );
      });
    const id = window.location.hash.slice(1);
    if (id)
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Objectives />
        <Admissions />
        <Digital />
        <WhyLink />
        <Performance />
        <Brand />
        <Branches />
        <Deliverables />
        <Roadmap />
        <Team />
        <Survey />
      </main>
      <Contact />
    </>
  );
}

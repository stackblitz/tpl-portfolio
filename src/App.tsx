import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Grid2X2,
  List,
  Menu,
  X,
} from "lucide-react";
import { profile, projects, type Project } from "./content";

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      id="top"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          e.currentTarget.querySelector<HTMLButtonElement>(".menu")?.focus();
        }
      }}
    >
      <a className="logo" href="./" aria-label={profile.name + " home"}>
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <rect
              key={i}
              x="14.5"
              width="5"
              height="34"
              transform={"rotate(" + 30 * i + " 17 17)"}
            />
          ))}
        </svg>
        {profile.name}
      </a>
      <button
        className="menu"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        id="nav"
        className={open ? "open" : ""}
        onClick={() => setOpen(false)}
      >
        <a href="./#work">Work</a>
        <a href="./#about">About</a>
        <a href="./#experience">Experience</a>
      </nav>
      <a className="pill" href="#contact" onClick={() => setOpen(false)}>
        Contact <ArrowUpRight size={18} />
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>
          Independent
          <br />
          <em>Designer.</em>
          <svg
            className="arrow"
            viewBox="0 0 200 90"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 62C62 4 131 11 92 48C56 82 64 -3 186 49M163 25L190 50L157 59" />
          </svg>
        </h1>
        <div className="status">
          {profile.status}
          <span>{profile.location}</span>
        </div>
      </div>
      <img
        src="/sunny.svg"
        alt=""
        width="420"
        height="360"
        style={{ height: "auto" }}
      />
    </section>
  );
}

function Artwork({ project }: { project: Project }) {
  return (
    <div className="art">
      <img src={"/" + project.id + ".svg"} alt={project.alt} />
    </div>
  );
}

function Work() {
  const [list, setList] = useState(false);
  return (
    <section id="work">
      <div className="bar">
        <h2>
          Selected work <sup>({String(projects.length).padStart(2, "0")})</sup>
        </h2>
        <div className="views">
          <button
            aria-label="Grid view"
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <Grid2X2 size={18} />
          </button>
          <button
            aria-label="List view"
            aria-pressed={list}
            onClick={() => setList(true)}
          >
            <List size={20} />
          </button>
        </div>
      </div>
      <div className={list ? "list" : "grid"}>
        {projects.map((p) => (
          <a className="card" key={p.id} href={"?project=" + p.id}>
            <Artwork project={p} />
            <div className="label">
              <h3>{p.name}</h3>
              <span>{p.type}</span>
            </div>
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <section id="about" className="split">
        <img src="/evan.svg" loading="eager" alt={profile.name} />
        <div>
          <h2>About me</h2>
          <p>{profile.bio}</p>
          <p>{profile.approach}</p>
        </div>
      </section>
      <section className="clients">
        <h2>Selected clients</h2>
        <div>
          {projects.map((p) => (
            <a key={p.id} href={"?project=" + p.id}>
              {p.name}
            </a>
          ))}
        </div>
      </section>
      <section id="experience" className="split">
        <h2>Experience</h2>
        <div>
          {profile.experience.map(([role, company, dates]) => (
            <div key={company} className="job">
              <div>
                <h3>{role}</h3>
                <span>{company}</span>
              </div>
              {dates}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="inquiry">
      <h3>Project inquiry</h3>
      {sent ? (
        <div role="status">
          <p>
            Thanks! Your inquiry passed validation. This demo does not send
            email.
          </p>
          <button className="pill" onClick={() => setSent(false)}>
            New inquiry
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // Connect the delivery service here and wait for success before showing confirmation.
            setSent(true);
          }}
        >
          <label>
            Name
            <input name="name" autoComplete="name" required pattern=".*\S.*" />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Project details
            <textarea
              name="message"
              rows={3}
              required
              minLength={10}
              placeholder="Scope, timing and budget"
              onChange={(e) =>
                e.target.setCustomValidity(
                  e.target.value.trim().length < 10
                    ? "Please enter at least 10 characters."
                    : "",
                )
              }
            />
          </label>
          <small>Demo form. Use the email link above for delivery.</small>
          <button className="pill">
            Submit inquiry <ArrowUpRight size={19} />
          </button>
        </form>
      )}
    </div>
  );
}

function Detail({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article>
      <a href="./#work">
        <ArrowLeft size={18} /> All work
      </a>
      <h1>{project.name}</h1>
      <p>
        {project.type} · {project.year}
      </p>
      <Artwork project={project} />
      <div className="split">
        <div>
          <h2>The brief</h2>
          <p>{project.brief}</p>
        </div>
        <div>
          <h2>The design</h2>
          <p>{project.solution}</p>
        </div>
      </div>
      <div className="gallery">
        {project.gallery.map((label, i) => (
          <figure key={label}>
            <img
              loading="eager"
              width="600"
              height="440"
              src={"/" + project.id + "-" + (i + 1) + ".svg"}
              alt={project.name + " — " + label}
            />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
      <a className="pill" href={"?project=" + next.id}>
        Next: {next.name}
        <ArrowUpRight />
      </a>
    </article>
  );
}

export function App() {
  const project = projects.find(
    (p) => p.id === new URLSearchParams(location.search).get("project"),
  );
  useEffect(() => {
    document
      .getElementById(location.hash.slice(1))
      ?.scrollIntoView({ behavior: "instant" });
    document.title =
      profile.name + " — " + (project?.name ?? "Independent Designer");
  }, [project]);
  return (
    <>
      <Header />
      <main>
        {project ? (
          <Detail project={project} />
        ) : (
          <>
            <Hero />
            <Work />
            <About />
          </>
        )}
      </main>
      <footer id="contact">
        <h2>
          Let’s talk <ArrowDownRight />
        </h2>
        <a className="email" href={"mailto:" + profile.email}>
          {profile.email}
        </a>
        <Contact />
        <div className="bar">
          <small>
            © {new Date().getFullYear()} {profile.name}
          </small>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </footer>
    </>
  );
}

import Link from "next/link";
import {
  currently,
  currentlyUpdated,
  projects,
  story,
  links,
} from "@/lib/data";
import { getNotes } from "@/lib/notes";

export function Currently() {
  return (
    <section id="currently">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">The now page</span>
          <h2>Currently</h2>
          <span className="annotation">I will try to update this</span>
        </div>
        <div className="now-grid">
          {currently.map((item) => (
            <div
              key={item.label}
              className="now-note"
              style={{ background: item.color }}
            >
              <span className="label">{item.label}</span>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
        <p className="now-stamp">Last updated: {currentlyUpdated}</p>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="work">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">The work</span>
          <h2>Things I&apos;ve shipped</h2>
          <span className="annotation">Real clients, real deployments</span>
        </div>
        <div className="projects-grid">
          {projects.map((p) => (
            <article key={p.name} className="project-card">
              <h3>{p.name}</h3>
              <span className="project-year">{p.year}</span>
              <p>{p.story}</p>
              <div className="tag-row">
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section id="story">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">The origin story</span>
          <h2>The story so far</h2>
        </div>
        <div className="story-list">
          {story.map((s) => (
            <div key={s.year} className="story-row">
              <span className="story-year">{s.year}</span>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NotesPreview() {
  const allNotes = getNotes();
  const notes = allNotes.slice(0, 3);
  return (
    <section id="notes">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">The notes</span>
          <h2>Occasional writing</h2>
          <span className="annotation">When something&apos;s worth writing down</span>
        </div>
        <div className="notes-list">
          {notes.map((n) => (
            <Link key={n.slug} href={`/notes/${n.slug}`} className="note-card">
              <h3>{n.title}</h3>
              <span className="note-meta">{n.date}</span>
              <p>{n.excerpt}</p>
            </Link>
          ))}
        </div>
        {allNotes.length > notes.length && (
          <div className="notes-more">
            <Link href="/notes" className="btn">
              All notes ({allNotes.length}) →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer" id="hi">
      <div className="wrap">
        <h2>
          Got a project, a role, or a question?{" "}
          <span>My inbox is open.</span>
        </h2>
        <div className="footer-links">
          <a href={`mailto:${links.email}`} className="btn btn-primary">
            Email me
          </a>
          <a
            href={links.github}
            className="btn btn-cobalt"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a href={links.linkedin} className="btn" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
        <div className="footer-fine">
          <span>© 2026 Begad Moussa</span>
          <span>Designed and built by me, in Next.js</span>
        </div>
      </div>
    </footer>
  );
}

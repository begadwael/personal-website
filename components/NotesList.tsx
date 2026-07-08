"use client";

import Link from "next/link";
import { useState } from "react";

const PAGE_SIZE = 3;

type NoteMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
};

export default function NotesList({ notes }: { notes: NoteMeta[] }) {
  const [page, setPage] = useState(1);
  const pageCount = Math.ceil(notes.length / PAGE_SIZE);
  const visible = notes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const goTo = (p: number) => {
    setPage(p);
    document.getElementById("notes-top")?.scrollIntoView({ block: "start" });
  };

  return (
    <>
      <div className="notes-list" id="notes-top" style={{ scrollMarginTop: "84px" }}>
        {notes.length === 0 && <p>nothing here yet.</p>}
        {visible.map((n) => (
          <Link key={n.slug} href={`/notes/${n.slug}`} className="note-card">
            <h3>{n.title}</h3>
            <span className="note-meta">{n.date}</span>
            <p>{n.excerpt}</p>
          </Link>
        ))}
      </div>
      {pageCount > 1 && (
        <nav className="pagination" aria-label="notes pages">
          <button
            className="page-btn"
            onClick={() => goTo(page - 1)}
            disabled={page === 1}
            aria-label="previous page"
          >
            ←
          </button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={`page-btn${p === page ? " page-current" : ""}`}
              onClick={() => goTo(p)}
              aria-current={p === page ? "page" : undefined}
            >
              {p}
            </button>
          ))}
          <button
            className="page-btn"
            onClick={() => goTo(page + 1)}
            disabled={page === pageCount}
            aria-label="next page"
          >
            →
          </button>
        </nav>
      )}
    </>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { statuses } from "@/lib/data";

export default function Nav() {
  const [statusIdx, setStatusIdx] = useState(0);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link href="/" className="nav-logo">
          Begad<span>.</span>
        </Link>
        <nav className="nav-links">
          <a href="/#work" className="nav-hide-mobile">
            Work
          </a>
          <a href="/#currently" className="nav-hide-mobile">
            Currently
          </a>
          <Link href="/notes" className="nav-hide-mobile">
            Notes
          </Link>
          <a href="/#hi" className="nav-hide-mobile">
            Say hi
          </a>
          <button
            className="status-pill"
            onClick={() => setStatusIdx((i) => (i + 1) % statuses.length)}
            title="click me"
            aria-label={`Status: ${statuses[statusIdx]}. Click to cycle.`}
          >
            <span className="status-dot" aria-hidden />
            {statuses[statusIdx]}
          </button>
        </nav>
      </div>
    </header>
  );
}

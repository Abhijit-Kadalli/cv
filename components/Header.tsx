"use client";

import Link from "next/link";
import { useState } from "react";
import { nav, site } from "@/lib/content";
import ThemeToggle from "./ThemeToggle";

function sectionId(href: string) {
  return href.replace("/#", "#");
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <nav className="nav" aria-label="Primary">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            AK
          </span>
          <span className="brand-name">{site.name}</span>
        </Link>

        <div className="nav-right">
          <ul className={`nav-list ${open ? "is-open" : ""}`}>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={sectionId(item.href)} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}

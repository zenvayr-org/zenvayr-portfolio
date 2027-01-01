"use client";

import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { Brand } from "./brand";

const nav = ["Home", "Work", "Services", "About"] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("Home");

  useEffect(() => {
    const update = () => {
      const current = nav.filter(
        (n) =>
          (document.getElementById(n.toLowerCase())?.getBoundingClientRect()
            .top ?? Infinity) <= 135,
      );
      setActive(current.at(-1) ?? "Home");
    };
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <header>
      <div
        className="wrap header-row"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <nav id="main-nav" className={open ? "open" : ""} aria-label="Main">
          {nav.map((n) => (
            <a
              key={n}
              href={`#${n.toLowerCase()}`}
              aria-current={active === n ? "location" : undefined}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="tools">
          <a className="pill black" href="#contact">
            Start a project
            <MessageCircle size={18} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="main-nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

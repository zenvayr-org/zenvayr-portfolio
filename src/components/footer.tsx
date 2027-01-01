import { ArrowUp, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { githubUrl } from "@/lib/site";
import { Brand } from "./brand";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="wrap">
      <Brand />
      <nav className="footer-links" aria-label="Footer">
        <a href="#home">Home</a>
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        <a href={githubUrl} target="_blank" rel="noreferrer">
          GitHub
          <ArrowUpRight size={15} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />
        </a>
      </nav>
      <div className="footer-services" aria-label="Services">
        {services.map((s) => (
          <span key={s.id}>{s.name}</span>
        ))}
      </div>
      <span className="copyright">
        © {year} ZENVAYR — Software &amp; AI studio, Pakistan
      </span>
      <a className="back-to-top" href="#home">
        Back to top
        <ArrowUp size={17} aria-hidden="true" />
      </a>
    </footer>
  );
}

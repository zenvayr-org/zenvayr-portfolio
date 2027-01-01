"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  List,
  Plus,
  X,
} from "lucide-react";
import { projects } from "@/lib/projects";
import { prefillContact } from "./brand";
import { Reveal } from "./reveal";

export function Work() {
  const [list, setList] = useState(false);
  const [idx, setIdx] = useState(0);
  const [slide, setSlide] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const selected = projects[idx];
  const current = selected.gallery[slide];

  function show(i: number) {
    setIdx(i);
    setSlide(0);
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
  }

  function step(dir: 1 | -1) {
    const len = selected.gallery.length;
    setSlide((s) => (s + len + dir) % len);
  }

  function startSimilar() {
    prefillContact(
      selected.similarService,
      `Hi ZENVAYR, I'd like to build something similar to ${selected.name} (${selected.category}). `,
    );
    dialog.current?.close();
  }

  return (
    <section id="work" className="wrap work" aria-labelledby="work-heading">
      <div className="heading">
        <h2 id="work-heading">Selected work</h2>
        <div className="switch" role="group" aria-label="Work layout">
          <button
            type="button"
            aria-label="Grid view"
            title="Grid view"
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <LayoutGrid size={19} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="List view"
            title="List view"
            aria-pressed={list}
            onClick={() => setList(true)}
          >
            <List size={21} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={list ? "projects rows" : "projects"}>
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={reduce ? 0 : i * 0.08}>
            <button
              type="button"
              className={`project ${project.id}`}
              onClick={() => show(i)}
              aria-label={`View ${project.name} project`}
              aria-haspopup="dialog"
            >
              <span className="cover" aria-hidden="true">
                <Image
                  src={project.cover.src}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 90vw, (max-width: 1080px) 30vw, 460px"
                />
                <span className="mark">{project.mark}</span>
              </span>
              <span className="project-meta">
                <strong>{project.name}</strong>
                <span>{project.discipline}</span>
              </span>
              <span className="more" aria-hidden="true">
                <Plus size={19} />
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="sheet">
          <div className="dialog-head">
            <span>
              Project {selected.index} — {selected.status}
            </span>
            <button
              type="button"
              className="close"
              aria-label="Close project"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="dialog-body">
            <p className="dialog-category">{selected.category}</p>
            <h2 id="project-title">{selected.name}</h2>
            <p>{selected.overview}</p>

            <figure>
              <div className="preview">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.src}
                    initial={reduce ? undefined : { opacity: 0 }}
                    animate={reduce ? undefined : { opacity: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ width: "100%" }}
                  >
                    <Image
                      src={current.src}
                      alt={current.caption}
                      width={current.width}
                      height={current.height}
                      loading="eager"
                      sizes="(max-width: 860px) 90vw, 760px"
                    />
                  </motion.div>
                </AnimatePresence>
                <button
                  type="button"
                  className="gallery-nav prev"
                  aria-label="Previous image"
                  onClick={() => step(-1)}
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="gallery-nav next"
                  aria-label="Next image"
                  onClick={() => step(1)}
                >
                  <ChevronRight aria-hidden="true" />
                </button>
              </div>
              <figcaption aria-live="polite">
                <span>{current.caption}</span>
                <span>
                  {slide + 1} / {selected.gallery.length}
                </span>
              </figcaption>
            </figure>

            <div className="thumbs" role="group" aria-label="Project images">
              {selected.gallery.map((image, i) => (
                <button
                  type="button"
                  key={image.src}
                  onClick={() => setSlide(i)}
                  aria-label={image.caption}
                  aria-pressed={slide === i}
                >
                  <Image
                    src={image.src}
                    alt=""
                    width={200}
                    height={138}
                    loading="lazy"
                  />
                </button>
              ))}
            </div>

            <p>{selected.focus}</p>

            <div className="dialog-columns">
              <div>
                <h3>Key features</h3>
                <ul className="feature-list">
                  {selected.features.map((feature) => (
                    <li key={feature}>
                      <Check size={18} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Technology stack</h3>
                <ul className="stack-list">
                  {selected.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="actions">
              <a
                className="pill black"
                href={selected.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                Visit live website
                <ExternalLink size={17} aria-hidden="true" />
              </a>
              <a className="pill blue" href="#contact" onClick={startSimilar}>
                Start a similar project
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}

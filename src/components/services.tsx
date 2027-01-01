"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Cloud,
  Globe,
  PenTool,
  Plus,
  Server,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/services";
import { prefillContact } from "./brand";
import { Reveal } from "./reveal";

const icons: Record<string, LucideIcon> = {
  "web-development": Globe,
  "mobile-app-development": Smartphone,
  "ai-and-automation": Workflow,
  "ui-ux-design": PenTool,
  "api-and-backend-development": Server,
  "cloud-and-database-solutions": Cloud,
};

export function Services() {
  const [openId, setOpenId] = useState<string | null>(services[0].id);
  const reduce = useReducedMotion();

  return (
    <section
      className="wrap split section"
      id="services"
      aria-labelledby="services-heading"
    >
      <Reveal>
        <h2 id="services-heading">Our services</h2>
        <p className="section-intro">
          One team for design, development and AI — from the first prototype
          through launch and beyond.
        </p>
      </Reveal>
      <div className="services">
        {services.map((service) => {
          const Icon = icons[service.id];
          const open = openId === service.id;
          return (
            <div key={service.id}>
              <h3>
                <button
                  type="button"
                  className="service-head"
                  aria-expanded={open}
                  aria-controls={`service-panel-${service.id}`}
                  id={`service-button-${service.id}`}
                  onClick={() => setOpenId(open ? null : service.id)}
                >
                  <Icon aria-hidden="true" />
                  <span className="service-index" aria-hidden="true">
                    {service.index}
                  </span>
                  <span>{service.name}</span>
                  <Plus className="toggle" aria-hidden="true" />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={`service-panel-${service.id}`}
                    role="region"
                    aria-labelledby={`service-button-${service.id}`}
                    className="service-body"
                    initial={reduce ? undefined : { height: 0, opacity: 0 }}
                    animate={reduce ? undefined : { height: "auto", opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 0.68, 0.36, 1] }}
                  >
                    <div className="service-body-inner">
                      <p>{service.description}</p>
                      <ul className="capabilities">
                        {service.capabilities.map((capability) => (
                          <li key={capability}>{capability}</li>
                        ))}
                      </ul>
                      <a
                        className="service-cta"
                        href="#contact"
                        onClick={() => prefillContact(service.name)}
                      >
                        Discuss {service.name}
                        <ArrowRight size={18} aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

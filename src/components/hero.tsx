"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { LayoutGrid, MessageCircle } from "lucide-react";
import { Spark } from "./brand";

export function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 60, damping: 18 });
  const springY = useSpring(my, { stiffness: 60, damping: 18 });
  const rotate = useTransform(springX, [-1, 1], [-2.5, 2.5]);
  const shiftX = useTransform(springX, [-1, 1], [-10, 10]);
  const shiftY = useTransform(springY, [-1, 1], [-8, 8]);

  function onMouseMove(e: React.MouseEvent) {
    if (reduce || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  }

  const fadeUp = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 0.68, 0.36, 1] as const },
        };

  return (
    <section
      className="hero wrap"
      ref={sectionRef}
      onMouseMove={onMouseMove}
      aria-labelledby="hero-heading"
    >
      <div className="copy">
        <motion.div className="eyebrow" {...fadeUp(0)}>
          <Spark />
          Software &amp; AI studio
        </motion.div>
        <motion.h1 id="hero-heading" {...fadeUp(0.08)}>
          Intelligent software.
          <br />
          <span>Smarter businesses.</span>
        </motion.h1>
        <motion.p {...fadeUp(0.16)}>
          We design and build custom websites, mobile apps, and AI automations
          that help businesses grow.
        </motion.p>
        <motion.div className="actions" {...fadeUp(0.24)}>
          <a className="pill blue" href="#work">
            <LayoutGrid size={18} aria-hidden="true" />
            View our work
          </a>
          <a className="pill white" href="#contact">
            Let&rsquo;s talk
            <MessageCircle size={18} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
      <div className="art" aria-hidden="true">
        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.97 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={reduce ? undefined : { x: shiftX, y: shiftY, rotate }}
        >
        <motion.div
          animate={reduce ? undefined : { y: [0, -10, 0] }}
          transition={
            reduce
              ? undefined
              : { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Image
            src="/media/ribbon.webp"
            width={1254}
            height={1254}
            alt=""
            priority
            sizes="(max-width: 700px) 66vw, 40vw"
          />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

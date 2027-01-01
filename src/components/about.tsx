import { Reveal } from "./reveal";

const points = [
  {
    title: "Engineering expertise",
    text: "Full-stack development, AI/ML, computer vision, NLP, APIs and cloud — the skills to take a product from idea to a running system.",
  },
  {
    title: "Design philosophy",
    text: "Premium, minimal and clear. We design the simplest path through a task, then build the software behind each step.",
  },
  {
    title: "AI-first capabilities",
    text: "AI assistants, recommendations and automation are part of how we build, connected to real data and reviewed by people.",
  },
  {
    title: "International focus",
    text: "Based in Pakistan, working remotely with startups, SMEs and enterprises wherever they are — with clear communication at every step.",
  },
];

export function About() {
  return (
    <section
      className="wrap split section"
      id="about"
      aria-labelledby="about-heading"
    >
      <Reveal>
        <h2 id="about-heading">About ZENVAYR</h2>
      </Reveal>
      <Reveal delay={0.08}>
        <h3>We&rsquo;re a four-founder software company based in Pakistan.</h3>
        <p>
          Our mission is simple: intelligent software that makes businesses
          smarter. Our work starts with a specific task — booking a seat,
          choosing an outfit, getting a quote — and we design the clearest
          path through it.
        </p>
        <p>
          We work collaboratively with you from the first prototype through
          launch, bringing design, development and automation together in one
          team, and we present our portfolio work honestly as the concept
          demos they are.
        </p>
        <div className="about-points">
          {points.map((point) => (
            <div key={point.title}>
              <h4>{point.title}</h4>
              <p>{point.text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

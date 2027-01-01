export interface Service {
  id: string;
  index: string;
  name: string;
  description: string;
  capabilities: string[];
}

export const services: Service[] = [
  {
    id: "web-development",
    index: "01",
    name: "Web Development",
    description:
      "We build responsive websites, online stores and custom dashboards, and connect them to the tools your team already uses for payments, quotes and customer records.",
    capabilities: [
      "Custom websites",
      "E-commerce storefronts",
      "Dashboards & portals",
      "Performance & SEO",
    ],
  },
  {
    id: "mobile-app-development",
    index: "02",
    name: "Mobile App Development",
    description:
      "We design and develop mobile apps for iOS and Android, from the first sign-in to everyday tasks like booking a seat or finding a ticket.",
    capabilities: [
      "iOS & Android apps",
      "Booking & commerce flows",
      "Push notifications",
      "App store release support",
    ],
  },
  {
    id: "ai-and-automation",
    index: "03",
    name: "AI and Automation",
    description:
      "We connect AI assistants to your existing software to handle tasks like recommending products, sorting inquiries and drafting follow-ups for your team to review.",
    capabilities: [
      "AI assistants & chat",
      "Recommendations",
      "Workflow automation",
      "Document & data processing",
    ],
  },
  {
    id: "ui-ux-design",
    index: "04",
    name: "UI/UX Design",
    description:
      "We map how people move through your product, test ideas with clickable prototypes and turn the strongest designs into reusable interface components.",
    capabilities: [
      "Product & interface design",
      "Clickable prototypes",
      "Design systems",
      "Responsive layouts",
    ],
  },
  {
    id: "api-and-backend-development",
    index: "05",
    name: "API and Backend Development",
    description:
      "We build the secure backend behind your product — APIs, authentication and business logic that your website, app and partners can rely on.",
    capabilities: [
      "REST API development",
      "Third-party integrations",
      "Authentication & roles",
      "Payments & webhooks",
    ],
  },
  {
    id: "cloud-and-database-solutions",
    index: "06",
    name: "Cloud and Database Solutions",
    description:
      "We design databases and cloud setups that stay fast and affordable as you grow, with deployment pipelines your team can trust.",
    capabilities: [
      "PostgreSQL database design",
      "Cloud deployment",
      "Backups & monitoring",
      "Cost-conscious scaling",
    ],
  },
];

export const serviceNames = services.map((s) => s.name);

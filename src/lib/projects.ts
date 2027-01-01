export interface ProjectImage {
  src: string;
  caption: string;
  width: number;
  height: number;
}

export interface Project {
  id: "forma" | "velune" | "ventora";
  index: string;
  name: string;
  mark: string;
  category: string;
  discipline: string;
  /** Honest status label — these are portfolio/product-concept demos, not client work. */
  status: string;
  liveUrl: string;
  cover: ProjectImage;
  overview: string;
  focus: string;
  features: string[];
  stack: string[];
  gallery: ProjectImage[];
  /** Service preselected in the contact form for "Start a similar project". */
  similarService: string;
}

export const projects: Project[] = [
  {
    id: "forma",
    index: "01",
    name: "Forma Architecture",
    mark: "Forma",
    category: "Architecture and Web Development",
    discipline: "Web design & development",
    status: "Live portfolio project — concept demo",
    liveUrl: "https://forma-architecture-sage.vercel.app",
    cover: {
      src: "/media/forma.jpg",
      caption: "Architecture homepage",
      width: 1425,
      height: 1069,
    },
    overview:
      "A luxury architectural website where a visitor can explore a villa, compare it with other buildings and request a quote without leaving the studio's website. Large photographs set the pace, with filters and project details a click away.",
    focus:
      "The quotation builder breaks a long brief into visual choices. As visitors choose a building type, size and finish, a summary keeps their decisions in view and the estimate updates with them.",
    features: [
      "Luxury architectural website",
      "Interactive project galleries",
      "Responsive design",
      "Quotation builder",
      "Smooth animations",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Neon PostgreSQL", "Vercel"],
    gallery: [
      { src: "/media/forma.jpg", caption: "Architecture homepage", width: 1425, height: 1069 },
      { src: "/media/gallery.jpg", caption: "Filterable project gallery", width: 1424, height: 1068 },
      { src: "/media/quote.jpg", caption: "Interactive quote builder", width: 1425, height: 1069 },
    ],
    similarService: "Web Development",
  },
  {
    id: "velune",
    index: "02",
    name: "VÉLUNE",
    mark: "VÉLUNE",
    category: "AI-Powered Fashion E-commerce",
    discipline: "E-commerce & AI",
    status: "Product concept — live demo",
    liveUrl: "https://velune-ochre.vercel.app",
    cover: {
      src: "/media/winter.webp",
      caption: "Winter campaign",
      width: 1672,
      height: 941,
    },
    overview:
      "A luxury fashion storefront that brings an AI personal stylist into the shopping experience. Shoppers can browse a collection or describe an occasion and a budget to find a complete look.",
    focus:
      "The stylist pairs an outfit preview with individual items and prices. Shoppers can ask for a change, save a look or move the pieces into their bag. In this demo, payments and virtual try-on are simulated.",
    features: [
      "Luxury fashion storefront",
      "AI personal stylist",
      "Product recommendations",
      "Interactive lookbooks",
      "Product collections",
      "Shopping experience",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "Neon PostgreSQL"],
    gallery: [
      { src: "/media/winter.webp", caption: "Winter campaign", width: 1672, height: 941 },
      { src: "/media/summer.webp", caption: "Interactive summer lookbook", width: 1672, height: 941 },
      { src: "/media/collection.webp", caption: "Product collection", width: 1672, height: 941 },
      { src: "/media/stylist.webp", caption: "AI personal stylist", width: 1672, height: 941 },
    ],
    similarService: "AI and Automation",
  },
  {
    id: "ventora",
    index: "03",
    name: "VENTORA",
    mark: "VENTORA",
    category: "Event Management and Ticketing Platform",
    discipline: "Web platform & mobile design",
    status: "Portfolio platform — live demo",
    liveUrl: "https://ventora-ivory.vercel.app",
    cover: {
      src: "/media/concert.webp",
      caption: "Live event",
      width: 1912,
      height: 823,
    },
    overview:
      "An event discovery and ticketing platform that connects the audience's booking experience with an organizer's dashboard. Fans can discover a show, choose seats and keep their tickets in one place.",
    focus:
      "The booking flow keeps the event, seat and total visible through checkout, while the organizer side shows sales and ticket counts for each event. In this demo, payments run in test mode only — no real charges.",
    features: [
      "Event discovery",
      "Interactive seat selection",
      "Digital ticketing",
      "Organizer dashboard",
      "Event analytics",
      "Booking management",
      "Mobile application design",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "Neon PostgreSQL"],
    gallery: [
      { src: "/media/events.webp", caption: "Event discovery on mobile", width: 1536, height: 1024 },
      { src: "/media/seats.webp", caption: "Seat selection and checkout", width: 1536, height: 1024 },
      { src: "/media/reports.webp", caption: "Organizer analytics", width: 1586, height: 992 },
    ],
    similarService: "Web Development",
  },
];

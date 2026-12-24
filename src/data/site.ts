import schoolsImg from "../assets/images/schools.jpg";
import doctorsImg from "../assets/images/doctors.jpg";
import hospitalsImg from "../assets/images/hospitals.jpg";
import pharmacyImg from "../assets/images/pharmacy.jpg";
import aboutTeamImg from "../assets/images/about-team.jpg";
import consultationImg from "../assets/images/consultation.jpg";

export const IMAGES = {
  schools: schoolsImg,
  doctors: doctorsImg,
  hospitals: hospitalsImg,
  pharmacy: pharmacyImg,
  team: aboutTeamImg,
  consultation: consultationImg,
};

export const CONTACT = {
  brand: "Mcoordinators",
  phoneDisplay: "+91 76663 05325",
  phoneIntl: "+917666305325",
  phoneHref: "tel:+917666305325",
  whatsapp: "917666305325",
  email: "mcoordinators01@gmail.com",
  emailHref: "mailto:mcoordinators01@gmail.com",
  hours: "Monday – Saturday · 9:00 AM – 8:00 PM (IST)",
  serviceArea: "Serving healthcare & education leaders across India",
};

export const whatsappHref = (message?: string) =>
  `https://wa.me/${CONTACT.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const emailHrefWith = (subject?: string, body?: string) => {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const qs = params.toString();
  return `${CONTACT.emailHref}${qs ? `?${qs}` : ""}`;
};

export type NavItem = { label: string; to: string };

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Who We Serve", to: "/industries" },
  { label: "Contact", to: "/contact" },
];

export type ServiceIconKey = "code" | "layout" | "social";

export type Service = {
  id: string;
  icon: ServiceIconKey;
  name: string;
  short: string;
  description: string;
  points: string[];
  deliverables: string[];
};

export const SERVICES: Service[] = [
  {
    id: "website-development",
    icon: "code",
    name: "Website Development",
    short:
      "Custom, fast, and mobile-friendly full-scale websites built to establish trust and authority.",
    description:
      "We design and build complete institutional and brand websites — engineered for speed, search visibility and enquiries. Every build is custom, mobile-first and easy for your team to run.",
    points: [
      "Custom design aligned to your brand",
      "Mobile-first, lightning-fast pages",
      "SEO-ready structure & analytics",
      "Forms, booking & WhatsApp integration",
      "Easy content updates with guidance",
      "Secure hosting & ongoing care",
    ],
    deliverables: [
      "Up to 8–12 custom pages",
      "Responsive across every device",
      "WhatsApp & click-to-call integration",
      "Contact / appointment forms",
      "On-page SEO setup",
      "Performance & security basics",
      "14 days post-launch support",
    ],
  },
  {
    id: "landing-pages",
    icon: "layout",
    name: "Webpage & Landing Page Design",
    short:
      "Dedicated single-page websites designed for appointments, admissions, and quick patient/student access.",
    description:
      "When you need one high-performing page rather than a full website, we craft focused landing pages that guide visitors to call, book, enquire or take admission — quickly.",
    points: [
      "Appointment & booking links",
      "Admission enquiry flows",
      "Clear calls-to-action that convert",
      "Optimised for ads & social traffic",
      "Click-to-call & WhatsApp buttons",
      "Analytics & lead tracking",
    ],
    deliverables: [
      "One conversion-focused long page",
      "Booking / enquiry form",
      "Click-to-call + WhatsApp actions",
      "Instant lead notification setup",
      "Mobile speed optimisation",
      "A/B-ready CTA sections",
      "7 days post-launch support",
    ],
  },
  {
    id: "social-media-management",
    icon: "social",
    name: "Social Media Account Management",
    short:
      "End-to-end content creation, page handling, and audience engagement to keep your community informed and connected.",
    description:
      "We run your social presence like a dedicated department — planning content, designing creatives, publishing consistently and engaging with your patients, parents and students.",
    points: [
      "Monthly content calendar",
      "Post, reel & story design",
      "Caption + hashtag strategy",
      "Page handling & publishing",
      "Comment & DM management",
      "Monthly growth reports",
    ],
    deliverables: [
      "12–20 designed posts / month",
      "Reels & stories package",
      "Profile optimisation",
      "Community management",
      "Paid campaign support (optional)",
      "Monthly performance report",
    ],
  },
];

export type IndustryIconKey = "school" | "doctor" | "hospital" | "pharmacy";

export type Industry = {
  id: string;
  icon: IndustryIconKey;
  name: string;
  tagline: string;
  image: string;
  description: string;
  highlights: { title: string; detail: string }[];
};

export const INDUSTRIES: Industry[] = [
  {
    id: "schools",
    icon: "school",
    name: "Schools & Educational Institutes",
    tagline: "Admission portals, campus showcases & parent updates",
    image: IMAGES.schools,
    description:
      "We help schools, colleges and coaching institutes present their campus, courses and admissions online — and keep parents updated with the right information at the right time.",
    highlights: [
      {
        title: "Admission Portals",
        detail: "Online enquiry and application flows that turn visitors into admissions.",
      },
      {
        title: "Campus Showcases",
        detail: "Photo tours, facilities, faculty and achievements that build trust.",
      },
      {
        title: "Parent Updates",
        detail: "Notices, events, galleries and WhatsApp-ready updates for parents.",
      },
    ],
  },
  {
    id: "doctors",
    icon: "doctor",
    name: "Doctors & Clinics",
    tagline: "Personal branding, appointment booking & patient education",
    image: IMAGES.doctors,
    description:
      "We build credible personal brands for doctors and clinics — making it effortless for patients to find you, trust you and book an appointment.",
    highlights: [
      {
        title: "Personal Branding",
        detail: "A professional presence that reflects your expertise and care.",
      },
      {
        title: "Appointment Booking Links",
        detail: "One-tap calling, WhatsApp booking and consultation forms.",
      },
      {
        title: "Patient Education",
        detail: "Treatment explainers, FAQs and health content that reduce doubts.",
      },
    ],
  },
  {
    id: "hospitals",
    icon: "hospital",
    name: "Hospitals",
    tagline: "Multi-department portals, facility highlights & emergency info",
    image: IMAGES.hospitals,
    description:
      "We create structured multi-department web portals for hospitals so patients can find doctors, departments, facilities and emergency information within seconds.",
    highlights: [
      {
        title: "Multi-Department Portals",
        detail: "Doctors, specialties, OPD schedules and services in one place.",
      },
      {
        title: "Facility Highlights",
        detail: "Infrastructure, labs, ICU and technology showcased with clarity.",
      },
      {
        title: "Emergency Information",
        detail: "Prominent emergency numbers, location and one-tap ambulance action.",
      },
    ],
  },
  {
    id: "medical-stores",
    icon: "pharmacy",
    name: "Medical Stores & Pharmacies",
    tagline: "Local visibility, service listings & digital presence",
    image: IMAGES.pharmacy,
    description:
      "We bring local pharmacies and medical stores online with clean listings, availability information and direct enquiries or orders over WhatsApp.",
    highlights: [
      {
        title: "Local Visibility",
        detail: "Search-ready structure and local keywords so nearby customers find you.",
      },
      {
        title: "Service Listings",
        detail: "Medicines, surgical items, home delivery and doctor consultation tie-ups.",
      },
      {
        title: "Digital Presence",
        detail: "A trustworthy profile with hours, location, calls and WhatsApp orders.",
      },
    ],
  },
];

export const FAQS = [
  {
    q: "How long does it take to build a website?",
    a: "A focused landing page typically goes live in 5–10 working days. A full multi-page website usually takes 2–4 weeks depending on pages, content readiness and custom features. We share a clear timeline after our first discussion.",
  },
  {
    q: "Do you write the content for the website?",
    a: "Yes. We provide a simple content checklist and can craft or refine website copy using the information you share. Professional photography or video shoots can also be arranged if required.",
  },
  {
    q: "Will my website work on mobile phones?",
    a: "Every project is built mobile-first and tested across phones, tablets and desktops. Because most patients, parents and students visit from mobile, speed and tap-to-call / WhatsApp actions are prioritised.",
  },
  {
    q: "How do enquiries reach us?",
    a: "Your website includes click-to-call, WhatsApp chat and an inquiry form. Every inquiry reaches you instantly, and we can set up email notifications or a shared lead tracker as well.",
  },
  {
    q: "Do you work with clients outside your city?",
    a: "Yes. Mcoordinators coordinates projects entirely online across India — over calls, WhatsApp and video meetings — so location is never a barrier.",
  },
  {
    q: "Who owns the website and its content?",
    a: "You own your website, content, domain and all assets we create for you. We provide full cooperation for domain, hosting and handover whenever needed.",
  },
];

export const MARQUEE_ITEMS = [
  "Website Development",
  "Landing Pages",
  "Social Media Management",
  "Admission Portals",
  "Appointment Booking",
  "Brand Strategy",
  "SEO Setup",
  "Content Creation",
];


import { Link } from "react-router-dom";
import { Home, Phone } from "lucide-react";
import { LogoMark } from "../components/Logo";
import { CONTACT } from "../data/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72vh] items-center overflow-hidden bg-[#F8FAFC] py-20">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,#000_20%,transparent_75%)]"
      />
      <div aria-hidden className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl" />
      <div aria-hidden className="absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />

      <div className="container-x relative text-center">
        <LogoMark className="mx-auto h-28 w-auto animate-float" cut="#F8FAFC" />
        <p className="mt-9 bg-gradient-to-r from-navy-800 via-teal-600 to-orange-500 bg-clip-text font-display text-8xl font-extrabold leading-none text-transparent">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl">This page took a wrong turn</h1>
        <p className="mx-auto mt-4 max-w-md text-[15.5px] leading-relaxed text-navy-600">
          The page you are looking for doesn&apos;t exist or may have moved. Let&apos;s get your
          organisation back on the digital growth path.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-primary px-8 py-4 text-base">
            <Home className="h-5 w-5" />
            Back to Home
          </Link>
          <a href={CONTACT.phoneHref} className="btn-outline px-8 py-4 text-base">
            <Phone className="h-5 w-5" />
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

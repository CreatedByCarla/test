import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore The Big Bite's services: data & reporting dashboards, paid media, organic social optimisation, and AI search growth for UK small businesses.",
};

const SERVICES = [
  {
    title: "Data & Reporting Dashboards",
    href: "/services/data-reporting-dashboards",
    desc: "Clear, live dashboards so you always know what's working and what isn't.",
  },
  {
    title: "Paid Media",
    href: "/services/paid-media",
    desc: "AI-optimised ad campaigns across search and social that bring in real leads.",
  },
  {
    title: "Organic Social Optimisation",
    href: "/services/organic-social-optimisation",
    desc: "Grow your audience and engagement without throwing cash at ads.",
  },
  {
    title: "AI Search Growth",
    href: "/services/ai-search-growth",
    desc: "Get found by Google and AI assistants like ChatGPT and Claude.",
  },
];

export default function Services() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <h1 className="text-4xl mb-4 text-center">Services</h1>
      <p className="text-lg mb-12 text-center max-w-2xl mx-auto">
        Whatever stage your business is at, we&apos;ve got an AI-powered way
        to help you grow.
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        {SERVICES.map((service) => (
          <Link
            key={service.href}
            href={service.href}
            className="block border-2 border-cobalt rounded-2xl p-6 hover:bg-tangerine/10 transition-colors"
          >
            <h2 className="text-xl mb-2">{service.title}</h2>
            <p>{service.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

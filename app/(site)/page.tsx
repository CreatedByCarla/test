import Link from "next/link";
import Doodle from "@/components/Doodle";

export default function Home() {
  return (
    <>
      <section className="relative bg-cobalt text-cream overflow-hidden">
        <Doodle
          shape="spiral"
          motionType="spin"
          className="absolute top-10 left-6 opacity-40"
        />
        <Doodle
          shape="dashedCircle"
          motionType="float"
          className="absolute bottom-10 right-10 opacity-40"
          size={80}
        />
        <div className="max-w-4xl mx-auto px-6 py-28 text-center relative">
          <h1 className="text-4xl md:text-6xl mb-4">
            Small businesses. Mighty bites.
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            The Big Bite helps UK small businesses attract customers and
            generate leads using AI tools, data, and automation.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-tangerine text-cobalt font-heading px-8 py-3 rounded-full hover:opacity-90 transition-opacity"
          >
            Get in touch
          </Link>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl mb-8 text-center">What we do</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: "Data & Reporting Dashboards",
              href: "/services/data-reporting-dashboards",
              desc: "Clear, live dashboards so you always know what's working.",
            },
            {
              title: "Paid Media",
              href: "/services/paid-media",
              desc: "AI-optimised ad campaigns that bring in real leads.",
            },
            {
              title: "Organic Social Optimisation",
              href: "/services/organic-social-optimisation",
              desc: "Grow your audience without throwing cash at ads.",
            },
            {
              title: "AI Search Growth",
              href: "/services/ai-search-growth",
              desc: "Get found by Google and AI assistants alike.",
            },
          ].map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="block border-2 border-cobalt rounded-2xl p-6 hover:bg-tangerine/10 transition-colors"
            >
              <h3 className="text-xl mb-2">{service.title}</h3>
              <p>{service.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

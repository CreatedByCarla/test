import type { Metadata } from "next";
import Doodle from "@/components/Doodle";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet The Big Bite: an AI-powered marketing agency run by Carla, a freelance digital marketing consultant and SEO/AEO specialist based in Brighton, UK.",
};

export default function About() {
  return (
    <section className="relative max-w-3xl mx-auto px-6 py-20">
      <Doodle
        shape="blob"
        motionType="wobble"
        className="absolute -top-4 right-0 text-tangerine opacity-50"
      />
      <h1 className="text-4xl mb-6">About The Big Bite</h1>
      <p className="text-lg mb-4">
        The Big Bite is an AI-powered marketing agency helping small
        businesses across the UK attract customers and generate leads using
        AI tools, data, and automation.
      </p>
      <p className="text-lg mb-4">
        It&apos;s built and run by Carla, a freelance digital marketing
        consultant and SEO/AEO specialist based in Brighton, UK. After years
        helping brands get found in traditional search, Carla now blends
        that expertise with AI-driven workflows &mdash; so small businesses
        can compete with the big players without a big-business budget.
      </p>
      <p className="text-lg">
        Small businesses. Mighty bites.
      </p>
    </section>
  );
}

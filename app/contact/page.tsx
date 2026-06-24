import type { Metadata } from "next";
import Doodle from "@/components/Doodle";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with The Big Bite to start attracting more customers with AI-powered marketing. Based in Brighton, working with small businesses across the UK.",
};

export default function Contact() {
  return (
    <section className="relative max-w-2xl mx-auto px-6 py-20">
      <Doodle
        shape="dashedCircle"
        motionType="float"
        className="absolute -top-2 left-0 text-tangerine opacity-50"
        size={56}
      />
      <h1 className="text-4xl mb-6">Let&apos;s talk</h1>
      <p className="text-lg mb-8">
        Ready to attract more customers with AI-powered marketing? Drop us a
        line and we&apos;ll be in touch.
      </p>
      <a
        href="mailto:Hello@createdbycarla.co.uk"
        className="inline-block bg-tangerine text-cobalt font-heading px-8 py-3 rounded-full hover:opacity-90 transition-opacity"
      >
        Hello@createdbycarla.co.uk
      </a>
    </section>
  );
}

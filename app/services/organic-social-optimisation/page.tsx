import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Organic Social Optimisation",
  description:
    "Grow your social audience and engagement organically. The Big Bite helps UK small businesses build a following without relying on ad spend.",
};

export default function OrganicSocialOptimisation() {
  return (
    <ServicePage
      title="Organic Social Optimisation"
      url="https://thebigbite.co.uk/services/organic-social-optimisation"
      intro="We help small businesses grow their social presence organically — building an engaged audience without relying on ad spend."
      benefits={[
        "Content strategy tailored to your brand and audience",
        "AI-assisted content planning and scheduling",
        "Profile and bio optimisation to convert visitors into followers",
        "Performance tracking to see what content actually drives growth",
      ]}
      faqs={[
        {
          question: "Which platforms do you cover?",
          answer:
            "Typically Instagram, Facebook, LinkedIn, and TikTok — we'll recommend the platforms where your customers actually spend time.",
        },
        {
          question: "Do you create the content for me?",
          answer:
            "We can plan, write, and schedule content for you, or work alongside your team to optimise what you're already creating.",
        },
        {
          question: "Can this work alongside paid social ads?",
          answer:
            "Yes — organic and paid social work well together, and we can manage both as part of a combined strategy.",
        },
      ]}
    />
  );
}

import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Paid Media",
  description:
    "AI-optimised paid media campaigns for UK small businesses. The Big Bite runs search and social ads that bring in real, qualified leads.",
};

export default function PaidMedia() {
  return (
    <ServicePage
      title="Paid Media"
      url="https://thebigbite.co.uk/services/paid-media"
      intro="We run AI-optimised ad campaigns across Google, Meta, and beyond — built to bring in real leads, not just clicks."
      benefits={[
        "Campaign setup and ongoing management across search and social",
        "AI-driven bidding and audience targeting to cut wasted spend",
        "Conversion tracking tied directly into your reporting dashboard",
        "Transparent monthly spend and performance reviews",
      ]}
      faqs={[
        {
          question: "What's the minimum ad budget you work with?",
          answer:
            "We work with small businesses, so budgets are tailored to what you can realistically commit — there's no inflated minimum spend.",
        },
        {
          question: "Which platforms do you advertise on?",
          answer:
            "Most commonly Google Ads and Meta (Facebook/Instagram), with other platforms added where they make sense for your audience.",
        },
        {
          question: "How quickly will I see results?",
          answer:
            "Early signals usually appear within the first couple of weeks, with campaigns optimised continuously as data comes in.",
        },
      ]}
    />
  );
}

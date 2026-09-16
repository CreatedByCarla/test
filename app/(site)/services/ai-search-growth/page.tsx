import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "AI Search Growth",
  description:
    "Get found by Google and AI assistants like ChatGPT and Claude. The Big Bite specialises in SEO and AEO for UK small businesses.",
};

export default function AiSearchGrowth() {
  return (
    <ServicePage
      title="AI Search Growth"
      url="https://thebigbite.co.uk/services/ai-search-growth"
      intro="We optimise your website and content so you get found by traditional search engines and AI assistants like ChatGPT, Claude, and Gemini alike."
      benefits={[
        "Technical SEO audits and fixes",
        "Content structured to directly answer the questions your customers ask AI tools",
        "Schema markup so search engines and AI crawlers understand your business",
        "Ongoing tracking of both search rankings and AI-driven mentions",
      ]}
      faqs={[
        {
          question: "What is AEO and how is it different from SEO?",
          answer:
            "AEO (Answer Engine Optimisation) is about making your content easy for AI assistants to find, understand, and quote directly — it builds on classic SEO but focuses on clear, direct answers rather than just keyword rankings.",
        },
        {
          question: "Will this help me show up in tools like ChatGPT?",
          answer:
            "Yes — by structuring your content clearly and adding proper schema markup, we make it easier for AI tools to surface your business when people ask relevant questions.",
        },
        {
          question: "Do I need a content management system for this?",
          answer:
            "No. Our approach works for hand-built sites too — we manually optimise titles, descriptions, headings, and structured data for every page.",
        },
      ]}
    />
  );
}

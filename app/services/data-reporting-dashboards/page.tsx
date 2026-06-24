import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = {
  title: "Data & Reporting Dashboards",
  description:
    "Get clear, live marketing dashboards built for small businesses. The Big Bite turns your data into decisions you can actually act on.",
};

export default function DataReportingDashboards() {
  return (
    <ServicePage
      title="Data & Reporting Dashboards"
      url="https://thebigbite.co.uk/services/data-reporting-dashboards"
      intro="We build clear, live dashboards that pull your marketing data into one place — so you always know what's working, what isn't, and where to spend next."
      benefits={[
        "A single dashboard combining website, ads, and social data",
        "Plain-English reporting, no jargon or vanity metrics",
        "Automated updates — no more manual spreadsheet wrangling",
        "Monthly walkthroughs so you understand the numbers, not just see them",
      ]}
      faqs={[
        {
          question: "Do I need my own analytics tools already set up?",
          answer:
            "No. We'll set up tracking (Google Analytics, Meta, ad platforms) from scratch if you don't have it, or tidy up what's already there.",
        },
        {
          question: "How often is the dashboard updated?",
          answer:
            "Data refreshes automatically, usually daily, so you're always looking at current numbers rather than a static report.",
        },
        {
          question: "Is this suitable for a very small business?",
          answer:
            "Yes — dashboards are scaled to the size of your business and the data you actually have, so you're not paying for complexity you don't need.",
        },
      ]}
    />
  );
}

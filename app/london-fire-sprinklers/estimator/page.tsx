import type { Metadata } from "next";
import EstimatorClient from "@/components/lfs/EstimatorClient";

export const metadata: Metadata = {
  title: "Instant Sprinkler Cost Estimator (Concept) | London Fire Sprinklers",
  description:
    "Concept mockup of an instant estimator tool for London Fire Sprinklers Ltd — built by The Big Bite.",
  robots: { index: false, follow: false },
};

export default function LondonFireSprinklersEstimatorPage() {
  return <EstimatorClient />;
}

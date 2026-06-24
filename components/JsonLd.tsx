interface JsonLdProps {
  data: Record<string, unknown>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Big Bite",
  description:
    "AI-powered marketing agency helping small businesses across the UK attract customers and generate leads using AI tools, data, and automation.",
  url: "https://thebigbite.co.uk",
  areaServed: "GB",
  slogan: "Small businesses. Mighty bites.",
};

export function serviceSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: {
      "@type": "Organization",
      name: "The Big Bite",
    },
    areaServed: "GB",
  };
}

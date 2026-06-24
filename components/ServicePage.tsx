import JsonLd, { serviceSchema } from "@/components/JsonLd";

interface FaqItem {
  question: string;
  answer: string;
}

interface ServicePageProps {
  title: string;
  intro: string;
  url: string;
  benefits: string[];
  faqs: FaqItem[];
}

export default function ServicePage({
  title,
  intro,
  url,
  benefits,
  faqs,
}: ServicePageProps) {
  return (
    <section className="max-w-3xl mx-auto px-6 py-20">
      <JsonLd data={serviceSchema({ name: title, description: intro, url })} />
      <h1 className="text-4xl mb-6">{title}</h1>
      <p className="text-lg mb-10">{intro}</p>

      <h2 className="text-2xl mb-4">What you get</h2>
      <ul className="list-disc pl-6 mb-10 space-y-2 text-lg">
        {benefits.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>

      <h2 className="text-2xl mb-4">Frequently asked questions</h2>
      <div className="space-y-6">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3 className="text-xl mb-1">{faq.question}</h3>
            <p className="text-lg">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

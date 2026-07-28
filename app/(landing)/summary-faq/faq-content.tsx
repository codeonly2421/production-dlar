import Link from "next/link";

import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

import FAQItem from "./faq-item";
import { faqData } from "./faq-data";

export default function FAQContent() {
  return (
    <div>
      {/* Heading */}

      <div
        className="
          mx-auto
          max-w-3xl
          text-center
        "
      >
        <div
          className="
            inline-flex
            items-center
            rounded-full
            border
            border-[#068F41]/20
            bg-[#068F41]/10
            px-4
            py-2
            text-sm
            font-medium
            text-[#068F41]
          "
        >
          {faqData.badge}
        </div>

        <h2
          className="
            mt-8
            text-4xl
            font-extrabold
            leading-tight
            tracking-tight
            text-slate-900

            lg:text-5xl
          "
        >
          {faqData.title}

          <span
            className="
              block
              text-[#004AAD]
            "
          >
            {faqData.highlight}
          </span>
        </h2>

        <p
          className="
            mt-6
            text-lg
            leading-8
            text-slate-600
          "
        >
          {faqData.description}
        </p>
      </div>

      {/* Accordion */}

      <div
        className="
          mx-auto
          mt-16
          max-w-3xl
        "
      >
        <Accordion
          type="single"
          collapsible
          className="
            space-y-6
          "
        >
          {faqData.items.map((item) => (
            <FAQItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </Accordion>
      </div>

      {/* CTA */}

      <div
        className="
          flex
          justify-center
        "
      >
        <Button
          asChild
          size="lg"
          className="
            mt-10
            bg-[#004AAD]
            px-8
            hover:bg-[#003E91]
          "
        >
          <Link href={faqData.button.href}>{faqData.button.label}</Link>
        </Button>
      </div>
    </div>
  );
}

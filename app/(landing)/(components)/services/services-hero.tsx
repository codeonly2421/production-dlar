import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import { COMPANY } from "../../constants";

export default function ServicesHero() {
  return (
    <section
      className="
        mx-auto
        max-w-5xl
        text-center
      "
    >
      {/* Badge */}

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
        Professional Business Solutions
      </div>

      {/* Heading */}

      <h1
        className="
          mt-8
          text-4xl
          font-extrabold
          leading-tight
          tracking-tight
          text-slate-900

          sm:text-5xl

          lg:text-6xl
        "
      >
        Professional Solutions
        <span className="block text-[#004AAD]">
          For Every Stage of Your Business
        </span>
      </h1>

      {/* Description */}

      <p
        className="
          mx-auto
          mt-8
          max-w-3xl
          text-base
          leading-8
          text-slate-600

          sm:text-lg
        "
      >
        Whether you're launching a startup, managing daily operations, or
        expanding your company, DLAR Consultation and Document Processing
        delivers professional business solutions designed to keep your
        organization compliant, organized, and focused on long-term growth.
      </p>

      {/* Buttons */}

      <div
        className="
          mt-10
          flex
          flex-col
          justify-center
          gap-4

          sm:flex-row
        "
      >
        <Button asChild size="lg" className="bg-[#004AAD] hover:bg-[#003E91]">
          <a href={COMPANY.messenger} target="_blank" rel="noopener noreferrer">
            Contact Admin
          </a>
        </Button>

        <Button
          asChild
          size="lg"
          variant="outline"
          className="
            border-[#068F41]
            text-[#068F41]
            hover:bg-[#068F41]
            hover:text-white
          "
        >
          <Link href="/about">
            Learn More
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

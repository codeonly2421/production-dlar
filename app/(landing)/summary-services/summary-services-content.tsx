import Link from "next/link";

import { Button } from "@/components/ui/button";

import SummaryServiceCard from "./summary-service-card";
import { summaryServices } from "./summary-services-data";

export default function SummaryServicesContent() {
  return (
    <div>
      {/* Header */}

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
          {summaryServices.badge}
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
          {summaryServices.title}

          <span
            className="
              block
              text-[#004AAD]
            "
          >
            {summaryServices.highlight}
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
          {summaryServices.description}
        </p>
      </div>

      {/* Cards */}

      <div
        className="
          mt-16
          grid
          grid-cols-1
          gap-8

          sm:grid-cols-2

          lg:grid-cols-4
        "
      >
        {summaryServices.services.map((service) => (
          <SummaryServiceCard key={service.title} service={service} />
        ))}
      </div>

      {/* CTA */}

      <div className="flex justify-center">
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
          <Link href="/services">Explore More Services</Link>
        </Button>
      </div>
    </div>
  );
}

import { CheckCircle2 } from "lucide-react";

import ServicesImage from "./services-image";

import type { Service } from "./services-data";

interface ServicesItemProps {
  service: Service;
}

export default function ServicesItem({ service }: ServicesItemProps) {
  return (
    <section
      className={`
        grid
        items-center
        gap-10
        py-14

        md:gap-14

        lg:grid-cols-2
        lg:gap-20
        lg:py-24

        ${
          service.imageLeft
            ? ""
            : "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1"
        }
      `}
    >
      <ServicesImage src={service.image} alt={service.imageAlt} />

      <div>
        <div
          className="
            inline-flex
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
          {service.badge}
        </div>

        <h2
          className="
            mt-6
            text-3xl
            font-bold
            text-slate-900

            sm:text-4xl

            lg:text-5xl
          "
        >
          {service.title}
        </h2>

        <p
          className="
            mt-6
            text-base
            leading-8
            text-slate-600

            sm:text-lg
          "
        >
          {service.description}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {service.items.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#068F41]" />

              <span className="text-slate-600">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

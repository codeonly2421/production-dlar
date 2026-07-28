import { CheckCircle2 } from "lucide-react";

import ServicesImage from "./services-image";

import type { Service } from "./services-data";

interface ServicesItemProps {
  service: Service;
}

export default function ServicesItem({ service }: ServicesItemProps) {
  return (
    <section
      id="services"
      className={`
        grid
        items-center
        gap-8
        py-10

        sm:gap-10
        sm:py-14

        md:gap-12
        md:py-16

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
            px-3
            py-1.5
            text-xs
            font-medium
            text-[#068F41]

            sm:px-4
            sm:py-2
            sm:text-sm
          "
        >
          {service.badge}
        </div>

        <h2
          className="
            mt-4
            text-2xl
            font-bold
            leading-tight
            text-slate-900

            sm:mt-5
            sm:text-3xl

            md:text-4xl

            lg:mt-6
            lg:text-5xl
          "
        >
          {service.title}
        </h2>

        <p
          className="
            mt-4
            text-base
            leading-7
            text-slate-600

            sm:mt-5
            sm:text-lg
            sm:leading-8
          "
        >
          {service.description}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2">
          {service.items.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#068F41]" />

              <span className="text-sm leading-6 text-slate-600 sm:text-base">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

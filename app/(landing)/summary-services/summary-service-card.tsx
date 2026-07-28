import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

type Props = {
  service: {
    title: string;
    image: string;
    description: string;
    features: string[];
  };
};

export default function SummaryServiceCard({ service }: Props) {
  return (
    <div
      className="
        group
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
    >
      {/* Image */}
      <div
        className="
    relative
    aspect-[16/10]
    overflow-hidden
  "
      >
        <Image
          src={service.image}
          alt={service.title}
          width={600}
          height={375}
          sizes="
      (max-width: 640px) 100vw,
      (max-width: 1024px) 50vw,
      25vw
    "
          className="
      h-full
      w-full
      object-cover
      transition-transform
      duration-500
      group-hover:scale-105
    "
        />
      </div>

      {/* Content */}
      <div
        className="
          p-6
        "
      >
        <h3
          className="
            text-xl
            font-bold
            text-slate-900
          "
        >
          {service.title}
        </h3>

        <p
          className="
            mt-3
            text-sm
            leading-6
            text-slate-600
          "
        >
          {service.description}
        </p>

        <div
          className="
            mt-5
            space-y-3
          "
        >
          {service.features.map((feature) => (
            <div
              key={feature}
              className="
                flex
                items-center
                gap-2
              "
            >
              <CheckCircle2
                className="
                  h-4
                  w-4
                  shrink-0
                  text-[#068F41]
                "
                strokeWidth={2.5}
              />

              <span
                className="
                  text-sm
                  text-slate-700
                "
              >
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

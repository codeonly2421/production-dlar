import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { summaryAbout } from "./summary-data";

export default function SummaryAboutContent() {
  return (
    <div className="max-w-xl">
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
        {summaryAbout.badge}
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
        {summaryAbout.title}

        <span className="block text-[#004AAD]">{summaryAbout.highlight}</span>
      </h2>

      <p
        className="
          mt-8
          text-lg
          leading-8
          text-slate-600
        "
      >
        {summaryAbout.description}
      </p>

      <div className="mt-8 space-y-4">
        {summaryAbout.features.map((feature) => (
          <div key={feature} className="flex items-center gap-3">
            <CheckCircle2
              className="h-5 w-5 text-[#068F41]"
              strokeWidth={2.5}
            />

            <span className="text-slate-700">{feature}</span>
          </div>
        ))}
      </div>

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
        <Link href={summaryAbout.button.href}>{summaryAbout.button.label}</Link>
      </Button>
    </div>
  );
}

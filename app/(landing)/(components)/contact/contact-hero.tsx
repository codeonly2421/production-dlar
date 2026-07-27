import Link from "next/link";
import Image from "next/image";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import { COMPANY } from "../../constants";

export default function ContactHero() {
  return (
    <section
      className="
        grid
        items-center
        gap-12

        lg:grid-cols-2
        lg:gap-20
      "
    >
      {/* Left */}
      <div>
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
          Contact DLAR
        </div>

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
          Let's Talk About
          <span className="block text-[#004AAD]">Your Business</span>
        </h1>

        <p
          className="
            mt-8
            text-base
            leading-8
            text-slate-600

            sm:text-lg
          "
        >
          Whether you need assistance with business registration, tax
          compliance, bookkeeping, HR outsourcing, land titling, or business
          management solutions, our team is ready to assist you. We'd be happy
          to discuss your requirements and recommend the most suitable solution
          for your business.
        </p>

        {/* Uncomment if you want the buttons back */}
        {/* <div
          className="
            mt-10
            flex
            flex-col
            gap-4

            sm:flex-row
          "
        >
          <Button
            asChild
            size="lg"
            className="bg-[#004AAD] hover:bg-[#003E91]"
          >
            <a
              href={COMPANY.messenger}
              target="_blank"
              rel="noopener noreferrer"
            >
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
            <Link href="/services">
              View Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div> */}
      </div>

      {/* Right */}
      <div className="relative">
        <div className="absolute -left-8 -top-8 h-48 w-48 rounded-full bg-[#004AAD]/10 blur-3xl" />

        <div className="absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-[#068F41]/10 blur-3xl" />

        <div
          className="
            relative
            overflow-hidden
            rounded-3xl
            border
            border-slate-200
            bg-slate-100
            shadow-xl

            aspect-[5/6]
            w-full
            max-w-xl
            mx-auto
          "
        >
          <Image
            src="/contact/contact-hero.png"
            alt="Contact DLAR Business Hub"
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

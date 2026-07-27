import Link from "next/link";

import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";

import { COMPANY } from "../../constants";

export default function ContactCTA() {
  return (
    <section className="pt-4 sm:pt-8">
      <div
        className="
          relative
          overflow-hidden
          rounded-3xl
          bg-gradient-to-r
          from-[#004AAD]
          to-[#068F41]
          px-6
          py-12
          text-white
          shadow-2xl

          sm:px-10
          sm:py-16

          lg:px-16
          lg:py-20
        "
      >
        {/* Blur */}

        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium">
            Ready to Get Started?
          </div>

          <h2
            className="
              mt-8
              text-3xl
              font-extrabold

              sm:text-4xl

              lg:text-5xl
            "
          >
            Let's Build Your Business Together
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              text-base
              leading-8
              text-white/90

              sm:text-lg
            "
          >
            Whether you're starting a new business, managing compliance,
            organizing your financial records, or looking for a secure digital
            business platform, DLAR Consultation and Document Processing is
            ready to help every step of the way.
          </p>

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
            <Button
              asChild
              size="lg"
              className="bg-white text-[#004AAD] hover:bg-slate-100"
            >
              <a
                href="##"
                // href={COMPANY.messenger}
                // target="_blank"
                // rel="noopener noreferrer"
              >
                Contact Admin
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="
                border-white
                bg-transparent
                text-white

                hover:bg-white
                hover:text-[#004AAD]
              "
            >
              <Link href="/services">
                Explore Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div
            className="
              mt-12
              flex
              flex-col
              items-center
              gap-3
              border-t
              border-white/20
              pt-8

              sm:flex-row
              sm:justify-center
            "
          >
            <Phone className="h-5 w-5" />

            <span>Davao City, Philippines</span>

            <span className="hidden sm:block">•</span>

            <span>0929 245 6848</span>
          </div>
        </div>
      </div>
    </section>
  );
}

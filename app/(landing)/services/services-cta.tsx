// import Link from "next/link";

// import { ArrowRight, Phone } from "lucide-react";

// import { Button } from "@/components/ui/button";

// import { COMPANY } from "../constants";

// export default function ServicesCTA() {
//   return (
//     <section className="mt-16 sm:mt-20 md:mt-24 lg:mt-32 xl:mt-36">
//       <div
//         className="
//           relative
//           overflow-hidden
//           rounded-2xl
//           bg-gradient-to-r
//           from-[#004AAD]
//           to-[#068F41]
//           px-5
//           py-10
//           text-white
//           shadow-2xl

//           sm:rounded-3xl
//           sm:px-8
//           sm:py-14

//           md:px-10
//           md:py-16

//           lg:px-16
//           lg:py-20
//         "
//       >
//         <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl sm:-left-16 sm:-top-16 sm:h-56 sm:w-56 lg:-left-20 lg:-top-20 lg:h-72 lg:w-72" />

//         <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-3xl sm:-bottom-16 sm:-right-16 sm:h-56 sm:w-56 lg:-bottom-20 lg:-right-20 lg:h-72 lg:w-72" />

//         <div className="relative mx-auto max-w-4xl text-center">
//           <div
//             className="
//               inline-flex
//               rounded-full
//               border
//               border-white/20
//               bg-white/10
//               px-3
//               py-1.5
//               text-xs
//               font-medium

//               sm:px-4
//               sm:py-2
//               sm:text-sm
//             "
//           >
//             Let's Work Together
//           </div>

//           <h2
//             className="
//               mt-6
//               text-2xl
//               font-extrabold
//               leading-tight

//               sm:mt-8
//               sm:text-3xl

//               md:text-4xl

//               lg:text-5xl
//             "
//           >
//             Ready to Simplify Your Business?
//           </h2>

//           <p
//             className="
//               mx-auto
//               mt-5
//               max-w-3xl
//               text-base
//               leading-7
//               text-white/90

//               sm:mt-6
//               sm:text-lg
//               sm:leading-8
//             "
//           >
//             Whether you need assistance with business registration, accounting,
//             tax compliance, HR outsourcing, property documentation, or business
//             management, DLAR is ready to help your business move forward with
//             confidence.
//           </p>

//           <div
//             className="
//               mt-8
//               flex
//               flex-col
//               gap-3

//               sm:mt-10
//               sm:flex-row
//               sm:justify-center
//               sm:gap-4
//             "
//           >
//             <Button
//               asChild
//               size="lg"
//               className="w-full bg-white text-[#004AAD] hover:bg-slate-100 sm:w-auto"
//             >
//               <a
//                 // href={COMPANY.messenger}
//                 href="##"
//                 // target="_blank"
//                 // rel="noopener noreferrer"
//               >
//                 Learn More
//               </a>
//             </Button>

//             <Button
//               asChild
//               size="lg"
//               variant="outline"
//               className="
//                 w-full
//                 border-white
//                 bg-transparent
//                 text-white
//                 hover:bg-white
//                 hover:text-[#004AAD]

//                 sm:w-auto
//               "
//             >
//               <Link href="##">
//                 Contact Admin
//                 {/* <ArrowRight className="ml-2 h-4 w-4" /> */}
//               </Link>
//             </Button>
//           </div>

//           <div
//             className="
//               mt-10
//               flex
//               flex-col
//               items-center
//               gap-2
//               border-t
//               border-white/20
//               pt-6
//               text-sm
//               text-white/90

//               sm:mt-12
//               sm:flex-row
//               sm:justify-center
//               sm:gap-4
//               sm:pt-8
//               sm:text-base
//             "
//           >
//             <Phone className="h-5 w-5 shrink-0" />

//             <span>Davao City, Philippines</span>

//             <span className="hidden sm:block">•</span>

//             <span>0929 245 6848</span>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import Link from "next/link";

import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function ServicesCTA() {
  return (
    <section className="mt-16 sm:mt-20 md:mt-24 lg:mt-32 xl:mt-36">
      <div
        className="
          relative
          overflow-hidden
          rounded-2xl
          bg-gradient-to-r
          from-[#004AAD]
          to-[#068F41]
          px-5
          py-10
          text-white
          shadow-2xl

          sm:rounded-3xl
          sm:px-8
          sm:py-14

          md:px-10
          md:py-16

          lg:px-16
          lg:py-20
        "
      >
        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl sm:-left-16 sm:-top-16 sm:h-56 sm:w-56 lg:-left-20 lg:-top-20 lg:h-72 lg:w-72" />

        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-3xl sm:-bottom-16 sm:-right-16 sm:h-56 sm:w-56 lg:-bottom-20 lg:-right-20 lg:h-72 lg:w-72" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div
            className="
              inline-flex
              rounded-full
              border
              border-white/20
              bg-white/10
              px-3
              py-1.5
              text-xs
              font-medium

              sm:px-4
              sm:py-2
              sm:text-sm
            "
          >
            Let's Work Together
          </div>

          <h2
            className="
              mt-6
              text-2xl
              font-extrabold
              leading-tight

              sm:mt-8
              sm:text-3xl

              md:text-4xl

              lg:text-5xl
            "
          >
            Ready to Simplify Your Business?
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-3xl
              text-base
              leading-7
              text-white/90

              sm:mt-6
              sm:text-lg
              sm:leading-8
            "
          >
            Whether you need assistance with business registration, accounting,
            tax compliance, HR outsourcing, property documentation, or business
            management, DLAR is ready to help your business move forward with
            confidence.
          </p>

          <div className="mt-8 flex justify-center sm:mt-10">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="
                border-white
                bg-transparent
                px-8
                text-white
                hover:bg-white
                hover:text-[#004AAD]
              "
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>

          <div
            className="
              mt-10
              flex
              flex-col
              items-center
              gap-2
              border-t
              border-white/20
              pt-6
              text-sm
              text-white/90

              sm:mt-12
              sm:flex-row
              sm:justify-center
              sm:gap-4
              sm:pt-8
              sm:text-base
            "
          >
            <Phone className="h-5 w-5 shrink-0" />

            <span>Davao City, Philippines</span>

            <span className="hidden sm:block">•</span>

            <span>0929 245 6848</span>
          </div>
        </div>
      </div>
    </section>
  );
}

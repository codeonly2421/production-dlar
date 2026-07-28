// import Link from "next/link";

// import { ArrowRight } from "lucide-react";

// import { Button } from "@/components/ui/button";

// import { COMPANY } from "../constants";

// export default function ServicesHero() {
//   return (
//     <section
//       className="
//         mx-auto
//         max-w-5xl
//         text-center
//       "
//     >
//       {/* Badge */}

//       <div
//         className="
//           inline-flex
//           items-center
//           rounded-full
//           border
//           border-[#068F41]/20
//           bg-[#068F41]/10
//           px-3
//           py-1.5
//           text-xs
//           font-medium
//           text-[#068F41]

//           sm:px-4
//           sm:py-2
//           sm:text-sm
//         "
//       >
//         Professional Business Solutions
//       </div>

//       {/* Heading */}

//       <h1
//         className="
//           mt-6
//           text-3xl
//           font-extrabold
//           leading-tight
//           tracking-tight
//           text-slate-900

//           sm:mt-8
//           sm:text-4xl

//           md:text-5xl

//           lg:text-6xl
//         "
//       >
//         Professional Solutions
//         <span className="block text-[#004AAD]">
//           For Every Stage of Your Business
//         </span>
//       </h1>

//       {/* Description */}

//       <p
//         className="
//           mx-auto
//           mt-5
//           max-w-3xl
//           text-base
//           leading-7
//           text-slate-600

//           sm:mt-6
//           sm:text-lg
//           sm:leading-8
//         "
//       >
//         Whether you're launching a startup, managing daily operations, or
//         expanding your company, DLAR Consultation and Document Processing
//         delivers professional business solutions designed to keep your
//         organization compliant, organized, and focused on long-term growth.
//       </p>

//       {/* Buttons */}

//       <div
//         className="
//           mt-8
//           flex
//           flex-col
//           items-stretch
//           justify-center
//           gap-3

//           sm:mt-10
//           sm:flex-row
//           sm:items-center
//           sm:gap-4
//         "
//       >
//         <Button
//           asChild
//           size="lg"
//           className="w-full bg-[#004AAD] hover:bg-[#003E91] sm:w-auto"
//         >
//           {/* <a href={COMPANY.messenger} target="_blank" rel="noopener noreferrer"> */}
//           <a href="##">Client Login</a>
//         </Button>

//         <Button
//           asChild
//           size="lg"
//           variant="outline"
//           className="
//             w-full
//             border-[#068F41]
//             text-[#068F41]
//             hover:bg-[#068F41]
//             hover:text-white

//             sm:w-auto
//           "
//         >
//           <Link href="##">Contact Admin</Link>
//         </Button>
//       </div>
//     </section>
//   );
// }

import Link from "next/link";
import { ChevronDown } from "lucide-react";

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
        Professional Business Solutions
      </div>

      {/* Heading */}

      <h1
        className="
          mt-6
          text-3xl
          font-extrabold
          leading-tight
          tracking-tight
          text-slate-900

          sm:mt-8
          sm:text-4xl

          md:text-5xl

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
          mt-5
          max-w-3xl
          text-base
          leading-7
          text-slate-600

          sm:mt-6
          sm:text-lg
          sm:leading-8
        "
      >
        Whether you're launching a startup, managing daily operations, or
        expanding your company, DLAR Consultation and Document Processing
        delivers professional business solutions designed to keep your
        organization compliant, organized, and focused on long-term growth.
      </p>

      {/* Scroll Indicator */}

      <Link
        href="#services"
        aria-label="Scroll to services"
        className="
          group
          mt-14
          inline-flex
          flex-col
          items-center
          gap-3
          text-sm
          font-medium
          text-slate-500
          transition-colors
          duration-300
          hover:text-[#004AAD]
        "
      >
        <span className="tracking-wide">Scroll to explore</span>

        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            border
            border-slate-200
            bg-white
            shadow-sm
            transition-all
            duration-300
            group-hover:border-[#004AAD]/40
            group-hover:shadow-md
          "
        >
          <ChevronDown className="animate-float-down h-5 w-5" />
        </div>
      </Link>
    </section>
  );
}

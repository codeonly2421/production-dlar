import Image from "next/image";

interface ServicesImageProps {
  src: string;
  alt: string;
}

export default function ServicesImage({ src, alt }: ServicesImageProps) {
  return (
    <div className="relative">
      <div className="absolute -left-4 -top-4 h-24 w-24 rounded-full bg-[#004AAD]/10 blur-3xl sm:-left-6 sm:-top-6 sm:h-32 sm:w-32 lg:-left-8 lg:-top-8 lg:h-40 lg:w-40" />

      <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-[#068F41]/10 blur-3xl sm:-bottom-6 sm:-right-6 sm:h-32 sm:w-32 lg:-bottom-8 lg:-right-8 lg:h-40 lg:w-40" />

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:rounded-3xl">
        <Image
          src={src}
          alt={alt}
          width={900}
          height={700}
          className="
            h-56
            w-full
            object-cover
            transition-transform
            duration-500
            hover:scale-105

            sm:h-72
            md:h-80
            lg:h-[430px]
          "
        />
      </div>

      <div
        className="
          absolute
          bottom-3
          left-3

          rounded-xl
          border
          border-slate-200
          bg-white/95
          px-3
          py-2
          shadow-lg
          backdrop-blur

          sm:bottom-5
          sm:left-5
          sm:rounded-2xl
          sm:px-4
          sm:py-3

          lg:bottom-6
          lg:left-6
        "
      >
        <p className="text-sm font-bold text-[#004AAD] sm:text-base">
          Trusted Expertise
        </p>

        <p className="text-xs text-slate-500 sm:text-sm">
          Professional Business Solutions
        </p>
      </div>
    </div>
  );
}

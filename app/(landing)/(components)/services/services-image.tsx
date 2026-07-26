import Image from "next/image";

interface ServicesImageProps {
  src: string;
  alt: string;
}

export default function ServicesImage({ src, alt }: ServicesImageProps) {
  return (
    <div className="relative">
      <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-[#004AAD]/10 blur-3xl" />

      <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-[#068F41]/10 blur-3xl" />

      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        <Image
          src={src}
          alt={alt}
          width={900}
          height={700}
          className="
            h-72
            w-full
            object-cover
            transition-transform
            duration-500
            hover:scale-105

            sm:h-80

            md:h-96

            lg:h-[430px]
          "
        />
      </div>

      <div
        className="
          absolute
          bottom-4
          left-4

          rounded-2xl
          border
          border-slate-200
          bg-white/95
          px-4
          py-3
          shadow-xl
          backdrop-blur

          sm:bottom-6
          sm:left-6
        "
      >
        <p className="font-bold text-[#004AAD]">Trusted Expertise</p>

        <p className="text-sm text-slate-500">
          Professional Business Solutions
        </p>
      </div>
    </div>
  );
}

import Image from "next/image";

export default function AboutImage() {
  return (
    <div className="relative">
      <div className="absolute -left-6 -top-6 h-48 w-48 rounded-full bg-[#004AAD]/10 blur-3xl" />
      <div className="absolute -bottom-6 -right-6 h-48 w-48 rounded-full bg-[#068F41]/10 blur-3xl" />

      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-xl">
        <Image
          src="/about-placeholder.jpg"
          alt="About DLAR Business Hub"
          width={700}
          height={800}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

import Image from "next/image";

export default function SummaryAboutImage() {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-3xl shadow-xl">
        <Image
          src="/about-hero.png"
          alt="DLAR Consultation and Document Processing"
          width={700}
          height={700}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

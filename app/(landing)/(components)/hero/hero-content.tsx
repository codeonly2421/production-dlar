import HeroActions from "./hero-actions";
import HeroStats from "./hero-stats";

export default function HeroContent() {
  return (
    <div className="max-w-xl">
      {/* Badge */}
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
        Manage Your Business with Confidence.
      </div>

      {/* Heading */}
      <h1
        className="
          mt-8
          text-5xl
          font-extrabold
          leading-tight
          tracking-tight
          text-slate-900
          lg:text-6xl
        "
      >
        Manage your Business
        <span className="block text-[#004AAD]">Documents in One Platform </span>
      </h1>

      {/* Description */}
      <p
        className="
          mt-8
          text-lg
          leading-8
          text-slate-600
        "
      >
        DLAR Business Hub is a secure business management platform that helps
        you organize business records, manage compliance, and access important
        documents from one centralized workspace. Stay connected, keep your
        records organized, and manage your business with confidence—anytime,
        anywhere.
      </p>

      <HeroActions />

      <HeroStats />
    </div>
  );
}

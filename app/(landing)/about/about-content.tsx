import AboutCompany from "./about-company";
import AboutFeatures from "./about-features";
import AboutImage from "./about-image";
import AboutMission from "./about-mission";
import AboutValues from "./about-values";

export default function AboutContent() {
  return (
    <div className="grid items-center gap-16 lg:grid-cols-2">
      <AboutImage />

      <div>
        <div className="inline-flex items-center rounded-full border border-[#068F41]/20 bg-[#068F41]/10 px-4 py-2 text-sm font-medium text-[#068F41]">
          About DLAR Business Hub
        </div>

        <h2 className="mt-8 text-4xl font-extrabold leading-tight text-slate-900 lg:text-5xl">
          Built to Simplify
          <span className="block text-[#004AAD]">Business Management</span>
        </h2>

        <p className="mt-8 text-lg leading-8 text-slate-600">
          DLAR Business Hub is a business management and compliance platform
          developed by{" "}
          <strong>DLAR Consultation and Document Processing</strong> to help
          businesses organize records, manage compliance requirements, and
          securely access important business information from one centralized
          workspace.
        </p>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          Designed with simplicity, security, and efficiency in mind, the
          platform enables business owners to monitor business records, securely
          store documents, and manage essential information anytime, anywhere.
          Whether you are a startup, a growing business, or an established
          company, DLAR Business Hub helps simplify day-to-day operations while
          keeping your records organized and accessible.
        </p>

        <AboutMission />
      </div>

      <div className="lg:col-span-2">
        <AboutValues />
      </div>

      <div className="lg:col-span-2">
        <AboutFeatures />
      </div>

      <div className="lg:col-span-2">
        <AboutCompany />
      </div>
    </div>
  );
}

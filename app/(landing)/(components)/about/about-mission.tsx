export default function AboutMission() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-[#004AAD]">Our Mission</h3>

        <p className="mt-3 leading-7 text-slate-600">
          To simplify business management by providing secure, reliable, and
          efficient digital solutions that help businesses stay organized,
          compliant, and focused on growth.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-[#068F41]">Our Vision</h3>

        <p className="mt-3 leading-7 text-slate-600">
          To become one of the Philippines' trusted business management
          platforms by combining technology, professional expertise, and
          excellent client service into one integrated solution.
        </p>
      </div>
    </div>
  );
}

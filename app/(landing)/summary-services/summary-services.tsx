import SummaryServicesContent from "./summary-services-content";

export default function SummaryServices() {
  return (
    <section
      className="
        py-20

        sm:py-24

        lg:py-28
      "
    >
      <div
        className="
          mx-auto
          max-w-7xl
          px-6

          lg:px-8
        "
      >
        <SummaryServicesContent />
      </div>
    </section>
  );
}

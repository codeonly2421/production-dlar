import Container from "../ui/container";

import ServicesContent from "./services-content";

export default function Services() {
  return (
    <main className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
      {/* Background Blur */}
      <div className="absolute left-0 top-0 h-48 w-48 rounded-full bg-[#004AAD]/10 blur-3xl sm:h-64 sm:w-64 lg:h-72 lg:w-72" />

      <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-[#068F41]/10 blur-3xl sm:h-64 sm:w-64 lg:h-72 lg:w-72" />

      <Container>
        <div
          className="
            py-12
            sm:py-16
            md:py-20
            lg:py-24
            xl:py-28
          "
        >
          <ServicesContent />
        </div>
      </Container>
    </main>
  );
}

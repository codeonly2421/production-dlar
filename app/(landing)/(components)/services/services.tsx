import Container from "../ui/container";

import ServicesContent from "./services-content";

export default function Services() {
  return (
    <main className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
      {/* Background Blur */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#004AAD]/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#068F41]/10 blur-3xl" />

      <Container>
        <div
          className="
            py-16
            sm:py-20
            lg:py-28
          "
        >
          <ServicesContent />
        </div>
      </Container>
    </main>
  );
}

import Container from "../ui/container";

import SummaryAboutContent from "./summary-about-content";
import SummaryAboutImage from "./summary-about-image";

export default function SummaryAbout() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <div
          className="
            grid
            items-center
            gap-16
            lg:grid-cols-2
          "
        >
          <SummaryAboutImage />

          <SummaryAboutContent />
        </div>
      </Container>
    </section>
  );
}

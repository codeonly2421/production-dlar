import Container from "../ui/container";
import AboutContent from "./about-content";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-24 lg:py-32"
    >
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#004AAD]/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#068F41]/10 blur-3xl" />

      <Container>
        <AboutContent />
      </Container>
    </section>
  );
}

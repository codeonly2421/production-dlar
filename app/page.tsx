import Footer from "./(landing)/footer/footer";
import Header from "./(landing)/header/header";
import Hero from "./(landing)/hero/hero";
import SummaryAbout from "./(landing)/summary-about/summary-about";
import FAQ from "./(landing)/summary-faq/faq";
import SummaryServices from "./(landing)/summary-services/summary-services";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SummaryAbout />
        <SummaryServices />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

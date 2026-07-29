import ContactCTA from "./contact-cta";
import ContactDetails from "./contact-details";
import ContactForm from "./contact-form";
import ContactHero from "./contact-hero";
import ContactMap from "./contact-map";

export default function ContactContent() {
  return (
    <>
      <ContactHero />

      <div
        className="
          mt-16
          space-y-16

          sm:mt-20
          sm:space-y-20

          lg:mt-24
          lg:space-y-24
        "
      >
        <ContactForm />
        <ContactDetails />

        {/*
        <ContactMap /> */}

        {/* <ContactCTA /> */}
      </div>
    </>
  );
}

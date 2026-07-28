import { services } from "./services-data";

import ServicesCTA from "./services-cta";
import ServicesHero from "./services-hero";
import ServicesItem from "./services-item";

export default function ServicesContent() {
  return (
    <>
      <ServicesHero />

      <div
        className="
          mt-14
          space-y-12

          sm:mt-16
          sm:space-y-16

          md:mt-20
          md:space-y-20

          lg:mt-24
          lg:space-y-24

          xl:mt-28
          xl:space-y-28
        "
      >
        {services.map((service) => (
          <ServicesItem key={service.title} service={service} />
        ))}
      </div>

      <ServicesCTA />
    </>
  );
}

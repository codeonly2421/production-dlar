import { Building2, Clock3, Globe, Mail, MapPin, Phone } from "lucide-react";

import { contact } from "./contact-data";

export default function ContactDetails() {
  return (
    <section>
      <div className="mx-auto max-w-3xl text-center">
        <div
          className="
            inline-flex
            rounded-full
            border
            border-[#068F41]/20
            bg-[#068F41]/10
            px-4
            py-2
            text-sm
            font-medium
            text-[#068F41]
          "
        >
          Office Information
        </div>

        <h2
          className="
            mt-6
            text-3xl
            font-bold
            text-slate-900

            sm:text-4xl
          "
        >
          Visit or Contact Us
        </h2>

        <p
          className="
            mt-5
            text-base
            leading-8
            text-slate-600

            sm:text-lg
          "
        >
          We are committed to providing professional, reliable, and personalized
          business solutions. Reach out using any of the contact details below.
        </p>
      </div>

      <div
        className="
          mt-12
          grid
          gap-6

          md:grid-cols-2

          xl:grid-cols-3
        "
      >
        {/* Office */}

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <Building2 className="h-8 w-8 text-[#004AAD]" />

          <h3 className="mt-5 text-xl font-semibold text-slate-900">Office</h3>

          <p className="mt-4 font-medium text-slate-700">{contact.company}</p>

          <div className="mt-5 flex gap-3">
            <MapPin className="mt-1 h-5 w-5 text-[#068F41]" />

            <div className="space-y-3 text-slate-600">
              <div>
                <p className="font-semibold text-slate-900">Main Office</p>

                {contact.office.main.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <div>
                <p className="font-semibold text-slate-900">Weekend Office</p>

                {contact.office.weekend.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact */}

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <Phone className="h-8 w-8 text-[#004AAD]" />

          <h3 className="mt-5 text-xl font-semibold text-slate-900">Contact</h3>

          <div className="mt-5 space-y-5 text-slate-600">
            <div className="flex gap-3">
              <Phone className="mt-1 h-5 w-5 text-[#068F41]" />

              <div>
                <p className="font-semibold text-slate-900">Mobile</p>

                <p>{contact.mobile}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Phone className="mt-1 h-5 w-5 text-[#068F41]" />

              <div>
                <p className="font-semibold text-slate-900">Landline</p>

                <p>{contact.landline}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Mail className="mt-1 h-5 w-5 text-[#068F41]" />

              <div>
                <p className="font-semibold text-slate-900">Email</p>

                <p>{contact.email}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Globe className="mt-1 h-5 w-5 text-[#068F41]" />

              <div>
                <p className="font-semibold text-slate-900">Website</p>

                <p>dlar-system.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Hours */}

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:col-span-2 xl:col-span-1">
          <Clock3 className="h-8 w-8 text-[#004AAD]" />

          <h3 className="mt-5 text-xl font-semibold text-slate-900">
            Business Hours
          </h3>

          <div className="mt-6 divide-y divide-slate-200">
            {contact.hours.map((item) => (
              <div
                key={item.day}
                className="flex items-center justify-between py-4"
              >
                <span className="font-medium text-slate-700">{item.day}</span>

                <span className="text-slate-600">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// import Image from "next/image";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";

// export default function ContactForm() {
//   return (
//     <section
//       className="
//         grid
//         items-center
//         gap-10

//         lg:grid-cols-2
//         lg:gap-16
//       "
//     >
//       <div className="relative">
//         <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-[#004AAD]/10 blur-3xl" />

//         <div className="absolute -bottom-6 -right-6 h-40 w-40 rounded-full bg-[#068F41]/10 blur-3xl" />

//         <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
//           <Image
//             src="/contact/contact-dlar.png"
//             alt="Contact DLAR"
//             width={900}
//             height={1000}
//             className="
//               h-80
//               w-full
//               object-cover

//               sm:h-96

//               lg:h-[620px]
//             "
//           />
//         </div>
//       </div>

//       <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:p-10">
//         <div
//           className="
//             inline-flex
//             rounded-full
//             border
//             border-[#068F41]/20
//             bg-[#068F41]/10
//             px-4
//             py-2
//             text-sm
//             font-medium
//             text-[#068F41]
//           "
//         >
//           Send Us a Message
//         </div>

//         <h2 className="mt-6 text-3xl font-bold text-slate-900">
//           We'd Love to Hear From You
//         </h2>

//         <p className="mt-4 leading-7 text-slate-600">
//           Fill out the form below and our team will get back to you as soon as
//           possible.
//         </p>

//         <form className="mt-8 space-y-5">
//           <Input placeholder="Full Name *" />

//           <Input placeholder="Company Name (Optional)" />

//           <Input type="email" placeholder="Email Address *" />

//           <Input placeholder="Mobile Number *" />

//           <Input placeholder="Subject / Concern *" />

//           <Textarea rows={6} placeholder="How can we help you?" />

//           <Button className="w-full bg-[#004AAD] hover:bg-[#003E91]">
//             Send Message
//           </Button>
//         </form>
//       </div>
//     </section>
//   );
// }

"use client";

import { useState } from "react";
import { toast } from "sonner";

import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    turnstileToken: "temporary",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error ?? "Something went wrong.");
        return;
      }

      toast.success(data.message);

      setForm({
        fullName: "",
        company: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        turnstileToken: "temporary",
      });
    } catch {
      toast.error("Unable to send your message.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      className="
        grid
        items-center
        gap-10
        lg:grid-cols-2
        lg:gap-16
      "
    >
      <div className="relative">
        <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-[#004AAD]/10 blur-3xl" />

        <div className="absolute -bottom-6 -right-6 h-40 w-40 rounded-full bg-[#068F41]/10 blur-3xl" />

        <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
          <Image
            src="/contact/contact-dlar.png"
            alt="Contact DLAR"
            width={900}
            height={1000}
            className="
              h-80
              w-full
              object-cover
              sm:h-96
              lg:h-[620px]
            "
          />
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:p-10">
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
          Send Us a Message
        </div>

        <h2 className="mt-6 text-3xl font-bold text-slate-900">
          We'd Love to Hear From You
        </h2>

        <p className="mt-4 leading-7 text-slate-600">
          Fill out the form below and our team will get back to you as soon as
          possible.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Input
            name="fullName"
            placeholder="Full Name *"
            value={form.fullName}
            onChange={handleChange}
            required
          />

          <Input
            name="company"
            placeholder="Company Name (Optional)"
            value={form.company}
            onChange={handleChange}
          />

          <Input
            name="email"
            type="email"
            placeholder="Email Address *"
            value={form.email}
            onChange={handleChange}
            required
          />

          <Input
            name="phone"
            placeholder="Mobile Number *"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <Input
            name="subject"
            placeholder="Subject / Concern *"
            value={form.subject}
            onChange={handleChange}
            required
          />

          <Textarea
            name="message"
            rows={6}
            placeholder="How can we help you?"
            value={form.message}
            onChange={handleChange}
            required
          />

          <Button
            disabled={loading}
            className="w-full bg-[#004AAD] hover:bg-[#003E91]"
          >
            {loading ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </div>
    </section>
  );
}

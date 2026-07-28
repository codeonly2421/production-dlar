export default function ContactMap() {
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
          Visit Our Office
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
          Find Us in Davao City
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
          We'd be happy to welcome you to our office. Schedule a consultation or
          stop by during our business hours.
        </p>
      </div>

      <div
        className="
          mt-12
          overflow-hidden
          rounded-3xl
          border
          border-slate-200
          bg-slate-100
          shadow-xl
        "
      >
        {/* Replace this with Google Maps Embed */}

        <div
          className="
            flex
            h-[320px]
            items-center
            justify-center

            sm:h-[420px]

            lg:h-[520px]
          "
        >
          <div className="text-center">
            <p className="text-lg font-semibold text-slate-700">Google Maps</p>

            <p className="mt-2 text-slate-500">
              Embed your office location here
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

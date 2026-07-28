import { values } from "./about-data";

export default function AboutValues() {
  return (
    <div>
      <div className="text-center">
        <h3 className="text-3xl font-bold text-slate-900">Our Core Values</h3>

        <p className="mt-4 text-slate-600">
          The principles that guide how we build our platform and serve our
          clients.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {values.map((value) => (
          <div
            key={value.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#004AAD]/30 hover:shadow-lg"
          >
            <h4 className="text-xl font-semibold text-slate-900">
              {value.title}
            </h4>

            <p className="mt-3 leading-7 text-slate-600">{value.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

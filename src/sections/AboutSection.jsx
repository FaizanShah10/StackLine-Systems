import { MdArrowForward } from "react-icons/md";

const AboutSection = () => {
  return (
    <section className="w-full bg-white py-24">
      <div className="mx-auto max-w-7xl md:mt-40 mt-100 px-4 sm:px-6 lg:px-8">

        <div className="grid gap-16 lg:grid-cols-2 items-center">

          {/* LEFT – IMAGES */}
          <div className="relative">

            {/* Main image */}
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
              alt="Team collaboration"
              className="rounded-3xl object-cover md:h-120 shadow-2xl"
            />

            {/* Floating image */}
            <div className="absolute -bottom-10 -right-10 hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1556761175-4b46a572b786"
                alt="System dashboard"
                className="
                  w-56 rounded-2xl object-cover
                  
                  shadow-xl
                  transition-transform duration-300
                  hover:-translate-y-2
                "
              />
            </div>
          </div>

          {/* RIGHT – CONTENT */}
          <div>

            {/* Eyebrow */}
            <p className="mb-4 text-sm poppins-medium tracking-widest text-emerald-500">
              ABOUT STACKLINE SYSTEMS
            </p>

            {/* Heading */}
            <h2 className="mb-6 text-4xl sm:text-5xl poppins-semibold text-zinc-900 leading-tight">
              Engineering Reliable Systems{" "}
              <span className="text-emerald-500">Since Day One</span>
            </h2>

            {/* Text */}
            <p className="mb-6 poppins-regular text-zinc-700">
              We help growing businesses design, build, and scale digital systems
              that support real operations—not just ideas.
            </p>

            <p className="mb-10 poppins-regular text-zinc-700">
              From internal tools to customer-facing platforms, our work focuses
              on clarity, performance, and long-term maintainability.
            </p>

            {/* Stats */}
            <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-6">

              <StatCard value="50+" label="Systems Delivered" />
              <StatCard value="10+" label="Years Combined Experience" />

            </div>

            {/* CTA */}
            <button
              className="
                inline-flex items-center gap-2
                rounded-xl bg-emerald-500 px-6 py-3
                poppins-medium text-black
                transition-all duration-300 cursor-pointer
                hover:bg-emerald-400 hover:gap-3
              "
            >
              Discover Our Approach
              <MdArrowForward size={20} />
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;

const StatCard = ({ value, label }) => {
  return (
    <div
      className="
        group rounded-2xl border border-zinc-800
        bg-zinc-900 p-6
        transition-all duration-300
        hover:-translate-y-2 hover:border-emerald-500/50
      "
    >
      <p className="mb-1 text-3xl poppins-semibold text-emerald-500">
        {value}
      </p>
      <p className="poppins-regular text-zinc-400">
        {label}
      </p>

      {/* subtle glow */}
      <span
        className="
          pointer-events-none absolute inset-0
          rounded-2xl
          bg-linear-to-br from-emerald-500/10 via-transparent to-transparent
          opacity-0 transition-opacity duration-300
          group-hover:opacity-100
        "
      />
    </div>
  );
};




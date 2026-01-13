import { FaNfcDirectional } from "react-icons/fa6";
import { LuBrain } from "react-icons/lu";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { PiTreeStructureFill } from "react-icons/pi";

const HeroSection = () => {
  return (
    <section className="w-full bg-white px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-305">
        
        {/* HERO OUTER WRAPPER */}
        <div className="relative">

          {/* IMAGE + OVERLAY WRAPPER (handles rounded + clipping) */}
          <div className="relative rounded-3xl overflow-hidden">

            {/* Background Image */}
            <img
              src="https://images.unsplash.com/photo-1603202662747-00e33e7d1468?w=1200&auto=format&fit=crop&q=60"
              alt="Team collaboration"
              className="h-[460px] w-full object-cover sm:h-[520px] lg:h-[600px]"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* HERO CONTENT */}
            <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10 md:p-14">
              
              {/* TEXT BLOCK */}
              <div className="max-w-lg text-white">
                <h1 className="mb-4 text-3xl poppins-medium leading-tight sm:text-4xl lg:text-5xl">
                  We Build Scalable Digital Systems for Growing Businesses
                </h1>

                <p className="poppins-regular">
                  Custom web applications, internal tools, and automation
                  solutions designed to reduce operational friction and drive
                  measurable business results.
                </p>

                <div className="mt-6 flex flex-wrap gap-4">
                  <button className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm poppins-medium text-white hover:bg-emerald-600 transition">
                    Get a Free Consultation
                  </button>

                  <button className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm poppins-medium text-white hover:bg-white/20 transition">
                    See How We Work
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* INFO CARD (floats outside hero) */}
          <div className="absolute md:bottom-0 -bottom-50 left-1/2 z-20 w-full -translate-x-1/2 translate-y-1/2 px-4 ">
            <div className="mx-auto max-w-5xl rounded-3xl bg-white/70 backdrop-blur-md md:px-16 px-10 py-8 shadow-xl lg:flex flex-col lg:items-center lg:justify-between lg:gap-10">

              <h2 className="mb-4 text-xl poppins-semibold text-zinc-900 lg:mb-0">
                What Sets Us Apart
              </h2>

              {/* FEATURES */}
              <div className="grid gap-4 w-full  md:justify-items-center sm:grid-cols-3">
                <div className="flex items-center gap-3">
                  <span className="text-emerald-500"><FaNfcDirectional /></span>
                  <div>
                    <p className="text-md poppins-semibold text-zinc-900">
                      Purpose-Driven Design
                    </p>
                    <p className="text-sm poppins-regular text-zinc-500">
                      Creative concepts
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-emerald-500"><LuBrain /></span>
                  <div>
                    <p className="text-md poppins-semibold text-zinc-900">
                      Intelligent Functionality
                    </p>
                    <p className="text-sm poppins-regular text-zinc-500">
                      Scalable solutions
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-emerald-500"><PiTreeStructureFill /></span>
                  <div>
                    <p className="text-md poppins-semibold text-zinc-900">
                      Clear System Structure
                    </p>
                    <p className="text-sm poppins-regular text-zinc-500">
                      Maintainable systems
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-6 flex md:flex-row flex-col md:items-center items-start justify-between w-full gap-3 lg:mt-0">
                <p className="text-sm poppins-medium text-zinc-900">
                  Start your journey with exploring our{" "}
                  <span className="font-semibold text-emerald-600">
                    mission
                  </span>
                </p>

                <button className="flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-3 text-sm poppins-medium text-white hover:bg-zinc-800 transition">
                  Get started
                  <MdOutlineKeyboardArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;

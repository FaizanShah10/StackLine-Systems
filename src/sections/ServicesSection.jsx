import { HiOutlineCode, HiOutlineColorSwatch } from "react-icons/hi";
import { MdOutlineAutoGraph } from "react-icons/md";
import { BsArrowRight, BsSpeedometer2 } from "react-icons/bs";

const ServicesSection = () => {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT CONTENT */}
          <div className="max-w-xl">
            <p className="mb-3 text-sm poppins-medium text-zinc-500">
              SERVICES
            </p>

            <h2 className="mb-4 text-3xl poppins-semibold text-zinc-900 sm:text-4xl">
              Solutions Designed for Real Business Needs
            </h2>

            <p className="mb-8 poppins-regular text-zinc-600">
              We help companies streamline operations, improve customer
              experiences, and launch reliable digital products.
            </p>

            <button className="flex items-center cursor-pointer gap-3 rounded-full bg-zinc-900 px-6 py-3 text-sm poppins-medium text-white hover:bg-zinc-800 transition">
              More about services
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-zinc-900">
                <BsArrowRight />
              </span>
            </button>
          </div>

          {/* RIGHT CARDS */}
          <div className="grid gap-6 sm:grid-cols-2">

            {/* Card 1 */}
            <ServiceCard
              icon={<HiOutlineCode size={22} />}
              title="Web Application Development"
              text="Custom dashboards, SaaS platforms, and internal systems built using modern, maintainable technologies."
            />

            {/* Card 2 */}
            <ServiceCard
              icon={<HiOutlineColorSwatch size={22} />}
              title="UI / UX Design"
              text="Clean, conversion-focused interfaces designed for usability, clarity, and real user behavior."
            />

            {/* Card 3 */}
            <ServiceCard
              icon={<MdOutlineAutoGraph size={22} />}
              title="Business Automation"
              text="Replace manual processes with smart systems that save time, reduce errors, and improve efficiency."
            />

            {/* Card 4 */}
            <ServiceCard
              icon={<BsSpeedometer2 size={22} />}
              title="SEO & Performance Optimization"
              text="Technical optimization to ensure your product loads fast, ranks well, and scales without friction."
            />

          </div>
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ icon, title, text }) => {
  return (
    <div className="rounded-2xl bg-zinc-900 p-6 text-white transition hover:bg-zinc-800">
      <div className="mb-4 text-emerald-400">
        {icon}
      </div>

      <h3 className="mb-2 text-base poppins-semibold">
        {title}
      </h3>

      <p className="text-sm poppins-regular text-zinc-300">
        {text}
      </p>
    </div>
  );
};

export default ServicesSection;

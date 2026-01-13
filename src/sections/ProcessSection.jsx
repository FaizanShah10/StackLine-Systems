import {
  HiOutlineRocketLaunch,
} from "react-icons/hi2";

import { HiOutlineCode, HiOutlinePencilAlt, HiOutlineLightBulb  } from "react-icons/hi";


const steps = [
  {
    title: "Discovery & Planning",
    desc: "We understand your business goals and technical constraints.",
    icon: HiOutlineLightBulb,
  },
  {
    title: "Design & Architecture",
    desc: "We plan scalable solutions before writing code.",
    icon: HiOutlinePencilAlt,
  },
  {
    title: "Development & Testing",
    desc: "Clean implementation with continuous validation.",
    icon: HiOutlineCode,
  },
  {
    title: "Launch & Support",
    desc: "Smooth deployment with post-launch support.",
    icon: HiOutlineRocketLaunch,
  },
];

const ProcessSection = () => {
  return (
    <section className="w-full bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-20 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl poppins-semibold text-zinc-900">
            How We Work With Clients
          </h2>
        </div>

        {/* Process */}
        <div className="relative">

          {/* Center line (desktop only) */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-zinc-200 md:block" />

          <div className="flex flex-col gap-16">
            {steps.map((step, index) => (
              <StepRow key={index} step={step} index={index} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <button className="rounded-full cursor-pointer bg-zinc-900 px-8 py-3 poppins-medium text-white hover:bg-zinc-800 transition">
            Start Your Project
          </button>
        </div>

      </div>
    </section>
  );
};

export default ProcessSection;

const StepRow = ({ step, index }) => {
  const isLeft = index % 2 === 0;
  const Icon = step.icon;

  return (
    <div className="relative flex flex-col md:flex-row md:items-center">

      {/* Left side */}
      <div className={`md:w-1/2 md:block hidden ${isLeft ? "md:pr-16 md:text-right" : ""}`}>
        {isLeft && <StepCard step={step} />}
      </div>

      {/* Center number */}
      <div className="absolute left-1/2 hidden -translate-x-1/2 md:flex">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-300 bg-white poppins-medium text-zinc-900">
          {index + 1}
        </div>
      </div>

      {/* Right side */}
      <div className={`md:w-1/2 md:block hidden ${!isLeft ? "md:pl-16" : ""}`}>
        {!isLeft && <StepCard step={step} />}
      </div>

      {/* Mobile card */}
      <div className="md:hidden">
        <StepCard step={step} mobile index={index} />
      </div>
    </div>
  );
};

const StepCard = ({ step, mobile = false, index }) => {
  const Icon = step.icon;

  return (
    <div
      className="
        group rounded-2xl border border-emerald-500/40 bg-white p-6
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-lg
      "
    >
      {/* Icon */}
      <div
        className="
          mb-4 inline-flex h-10 w-10 items-center justify-center
          rounded-lg bg-zinc-100 text-zinc-700
          transition-all duration-300
          group-hover:bg-emerald-500 group-hover:text-white
        "
      >
        <Icon size={20} />
      </div>

      {/* Mobile step label */}
      {mobile && (
        <p className="mb-1 text-xs poppins-medium text-emerald-600">
          Step {index + 1}
        </p>
      )}

      <h3 className="mb-2 poppins-semibold text-zinc-900">
        {step.title}
      </h3>

      <p className="poppins-regular text-zinc-600">
        {step.desc}
      </p>
    </div>
  );
};



const testimonials = [
  {
    name: "Eric Rosenberg",
    role: "Marketing Director",
    text: "The team understood our requirements quickly and delivered a system that actually improved our internal processes.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Mike Slater",
    role: "Product Manager",
    text: "Clear communication, strong technical decisions, and no unnecessary delays",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Zara Winters",
    role: "Corporate Advisor",
    text: "Reliable delivery and a strong understanding of business priorities",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
 
];

const TestimonialSection = () => {
  return (
    <section className="w-full bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-16 max-w-xl">
          <p className="mb-2 text-sm poppins-medium text-zinc-500">
            Honest feedback
          </p>
          <h2 className="text-3xl sm:text-4xl poppins-semibold text-zinc-900">
            Trusted by Clients Who Value Long-Term Results
          </h2>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialSection;

const TestimonialCard = ({ text, name, role, avatar }) => {
  return (
    <div
      className="
        group relative overflow-hidden rounded-2xl bg-white p-6
        border border-zinc-200
        transition-all duration-300
        hover:-translate-y-2 hover:shadow-xl
      "
    >
      {/* Accent glow */}
      <span
        className="
          pointer-events-none absolute inset-0
          bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent
          opacity-0 transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      {/* Quote */}
      <p className="relative mb-6 poppins-regular text-sm text-zinc-600 leading-relaxed">
        “{text}”
      </p>

      {/* User */}
      <div className="relative flex items-center gap-4">
        <img
          src={avatar}
          alt={name}
          className="
            h-10 w-10 rounded-full object-cover
            transition-transform duration-300
            group-hover:scale-105
          "
        />
        <div>
          <p className="text-sm poppins-semibold text-zinc-900">
            {name}
          </p>
          <p className="text-xs poppins-regular text-zinc-500">
            {role}
          </p>
        </div>
      </div>

      {/* Bottom accent line */}
      <span
        className="
          absolute bottom-0 left-0 h-[3px] w-0 bg-emerald-500
          transition-all duration-300
          group-hover:w-full
        "
      />
    </div>
  );
};


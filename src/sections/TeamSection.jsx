import { FaLinkedinIn, FaTwitter } from "react-icons/fa";

const teamMembers = [
  {
    name: "Kevin Stanford",
    role: "CTO / Co-Founder",
    desc: "Systematically scalable tooling",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Melissa Redmond",
    role: "Product Lead",
    desc: "Collaboratively exploit insight",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Robert Bridge",
    role: "Corporate Relations",
    desc: "Consistently cultivate forward",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    name: "Christy Finch",
    role: "Project Manager",
    desc: "Appropriately deploy cost-effective",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Tomas Moran",
    role: "UX Strategist",
    desc: "Compellingly cultivate intuitive",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    name: "Jennifer Rawlings",
    role: "VP Strategy",
    desc: "Distinctively unleash process-centric",
    image: "https://randomuser.me/api/portraits/women/21.jpg",
  },
];

const TeamSection = () => {
  return (
    <section className="w-full bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-14 max-w-3xl">
          <p className="mb-2 uppercase text-sm poppins-medium text-zinc-500">
            Start exploring
          </p>

          <h2 className="mb-4 text-3xl sm:text-4xl poppins-semibold text-zinc-900">
            A Focused Team Built Around Execution
          </h2>

          <p className="poppins-regular text-zinc-600">
            We work as a lean, senior-level team—no unnecessary layers, no junior
            hand-offs. Every project is handled with direct accountability and
            technical ownership.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, i) => (
            <TeamCard key={i} {...member} />
          ))}
        </div>

      </div>
    </section>
  );
};

const TeamCard = ({ name, role, desc, image }) => {
  return (
    <div className="group relative rounded-2xl bg-zinc-50 p-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Image */}
      <div className="mb-4 flex items-center gap-4">
        <img
          src={image}
          alt={name}
          className="h-14 w-14 rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div>
          <p className="poppins-semibold text-zinc-900">
            {name}
          </p>
          <p className="text-sm poppins-regular text-zinc-500">
            {role}
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="mb-4 text-sm poppins-regular text-zinc-600 transition-colors duration-300 group-hover:text-zinc-700">
        {desc}
      </p>

      {/* Socials */}
      <div className="flex items-center gap-3 text-zinc-400 transition-opacity duration-300 group-hover:text-zinc-700">
        <FaLinkedinIn className="cursor-pointer hover:text-emerald-500 transition" />
        <FaTwitter className="cursor-pointer hover:text-emerald-500 transition" />
      </div>

      {/* Accent line (professional micro-interaction) */}
      <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-emerald-500 transition-all duration-300 group-hover:w-full rounded-b-2xl" />
    </div>
  );
};

export default TeamSection;

import { FaLinkedinIn, FaGithub, FaTwitter, FaPhoneAlt } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";

const Footer = () => {
  return (
    <footer className="w-full bg-zinc-900 text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">

        {/* Top */}
        <div className="grid gap-12 lg:grid-cols-2">

          {/* Left */}
          <div>
            <h3 className="mb-4 text-2xl poppins-semibold text-white">
              Build Smarter Systems —<br />
              One Decision at a Time.
            </h3>

            <p className="mb-6 max-w-md poppins-regular text-zinc-400">
              We help growing businesses design and scale reliable digital
              systems with clarity, performance, and long-term maintainability.
            </p>

            {/* Contact */}
            <div className="space-y-2 text-sm poppins-regular">
              <p className="flex items-center gap-2"><span><HiOutlineMail size={19} /></span> hello@stacklinesystems.com</p>
              <p className="flex items-center gap-2"><span className="text-red-500"><FaPhoneAlt /></span> +92 300 123 4567</p>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <p className="mb-3 poppins-medium text-white">
              Get Updates & Insights
            </p>

            <div className="flex max-w-md items-center rounded-full bg-zinc-800 p-1">
              <input
                type="email"
                placeholder="Enter your email"
                className="
                  flex-1 bg-transparent px-4 py-2 text-sm
                  outline-none placeholder:text-zinc-500
                "
              />
              <button
                className=" cursor-pointer
                  rounded-full bg-emerald-500 px-5 py-2
                  text-sm poppins-medium text-black
                  transition hover:bg-emerald-400
                "
              >
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Links */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <FooterColumn
            title="Company"
            links={["About Us", "Services", "How We Work", "Contact"]}
          />

          <FooterColumn
            title="Resources"
            links={["FAQs", "Support", "Case Studies", "Privacy Policy"]}
          />

          <div>
            <p className="mb-4 poppins-medium text-white">
              Follow Us
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<FaLinkedinIn />} />
              <SocialIcon icon={<FaGithub />} />
              <SocialIcon icon={<FaTwitter />} />
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-6 text-sm text-zinc-500 sm:flex-row">
          <p className="poppins-regular">© {new Date().getFullYear()} Stackline Systems. All rights reserved.</p>
          <div className="flex gap-4">
            <p className="flex items-center gap-2 poppins-regular">Made with <span className="text-red-500"><FaHeart /></span> by Faizan Naveed</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;


const FooterColumn = ({ title, links }) => (
  <div>
    <p className="mb-4 poppins-medium text-white">
      {title}
    </p>
    <ul className="space-y-2 text-sm poppins-regular">
      {links.map((link, i) => (
        <li key={i}>
          <a
            href="#"
            className="hover:text-white transition"
          >
            {link}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const SocialIcon = ({ icon }) => (
  <a
    href="#"
    className="
      flex h-9 w-9 items-center justify-center
      rounded-full bg-zinc-800 text-zinc-300
      transition-all duration-300
      hover:bg-emerald-500 hover:text-black
    "
  >
    {icon}
  </a>
);


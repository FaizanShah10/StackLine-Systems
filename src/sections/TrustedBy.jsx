const TrustedBy = () => {
  return (
    <section className="w-full bg-white  py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <p className="mb-12 text-center poppins-semibold text-xs uppercase tracking-widest text-zinc-800">
          Trusted by
        </p>

        {/* Logos */}
        <div className="grid grid-cols-2 items-center gap-6 sm:grid-cols-3 md:grid-cols-6">
          <LogoItem text="logipsum" />
          <LogoItem text="locosum" />
          <LogoItem text="logipsum" />
          <LogoItem text="logo ipsum" />
          <LogoItem text="locosum" />
          <LogoItem text="logipsum" />
        </div>

      </div>
    </section>
  );
};

const LogoItem = ({ text }) => {
  return (
    <div className="flex items-center justify-center">
      <span className="text-sm font-medium text-zinc-300 grayscale">
        {text}
      </span>
    </div>
  );
};

export default TrustedBy;

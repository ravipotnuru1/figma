import hero from "../assets/images/hero.jpeg";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-[#F8F4EE] pt-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Left */}
        <div className="text-center md:text-left order-2 md:order-1">
          <p className="text-gray-500 text-base sm:text-lg mb-2">
            Hello, I'm
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Ravi <br /> Potnuru
          </h1>

          <span className="inline-block mt-4 bg-yellow-300 px-5 py-2 rounded-full font-medium text-sm sm:text-base">
            FrontEnd Developer
          </span>

          <p className="mt-6 text-gray-600 leading-7 sm:leading-8 max-w-lg mx-auto md:mx-0 text-sm sm:text-base">
            Passionate FrontEnd Developer building clean, responsive and interacting websites that deliver great user experiences.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition">
              Contact Me
            </button>

            <button className="border border-black px-6 py-3 rounded-full hover:bg-black hover:text-white transition">
              Download CV
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="flex justify-center order-1 md:order-2">
          <img
            src={hero}
            alt="Hero"
            className="w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full object-cover shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
import about from "../assets/images/about.jpeg";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Image */}
        <div className="flex justify-center">
          <img
            src={about}
            alt="About"
            className="rounded-3xl w-full max-w-sm md:max-w-md shadow-2xl object-cover hover:scale-105 transition duration-500"
          />
        </div>

        {/* Right Content */}
        <div className="text-center md:text-left">
          <p className="text-yellow-500 font-semibold uppercase mb-2">
            About Me
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Passionate UI/UX Designer
          </h2>

          <p className="text-gray-600 leading-8 mb-8 max-w-xl mx-auto md:mx-0">
            I design modern, user-friendly and visually appealing digital
            experiences. My focus is on creating interfaces that are simple,
            accessible and engaging.
          </p>

          {/* Skills */}
          <div className="space-y-6">

            <div>
              <div className="flex justify-between mb-2">
                <span>UI Design</span>
                <span>95%</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full">
                <div className="h-3 w-[95%] bg-yellow-400 rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>UX Research</span>
                <span>90%</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full">
                <div className="h-3 w-[90%] bg-yellow-400 rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Figma</span>
                <span>98%</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full">
                <div className="h-3 w-[98%] bg-yellow-400 rounded-full"></div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
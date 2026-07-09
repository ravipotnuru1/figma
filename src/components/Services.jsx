import { FaPalette, FaLaptopCode, FaMobileAlt } from "react-icons/fa";
import service from "../assets/images/service.jpeg";

const Services = () => {
  const services = [
    {
      icon: <FaPalette />,
      title: "UI Design",
      desc: "Modern, attractive and user-friendly interface designs.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Web Design",
      desc: "Responsive and engaging website layouts.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile App Design",
      desc: "Beautiful mobile app interfaces for Android & iOS.",
    },
  ];

  return (
    <section id="services" className="py-14 sm:py-16 md:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">

        {/* Left */}
        <div>
          <p className="text-yellow-500 font-semibold uppercase text-sm sm:text-base">
            My Services
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-6 text-gray-900">
            What I Can Do For You
          </h2>

          <div className="space-y-4 sm:space-y-6">
            {services.map((item, index) => (
              <div
                key={index}
                className="flex gap-4 p-4 sm:p-5 rounded-xl shadow-md hover:shadow-xl transition"
              >
                <div className="text-2xl sm:text-3xl text-yellow-500">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-bold text-lg sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm sm:text-base mt-1">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>


        {/* Right */}
        <div className="flex justify-center">
          <img
            src={service}
            alt="Service"
            className="
              w-full 
              max-w-xs 
              sm:max-w-sm 
              md:max-w-md
              rounded-3xl 
              shadow-lg
              hover:scale-105
              transition
              duration-500
            "
          />
        </div>

      </div>
    </section>
  );
};

export default Services;
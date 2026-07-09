import testimonial from "../assets/images/testimonial.jpeg";
import { FaStar } from "react-icons/fa";

const Testimonial = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#F8F4EE] px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Left */}
        <div className="text-center md:text-left order-2 md:order-1">
          <p className="text-yellow-500 font-semibold uppercase text-sm tracking-wider">
            Testimonial
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-6">
            What Our Clients Say
          </h2>

          <div className="flex justify-center md:justify-start gap-1 text-yellow-400 mb-4 text-lg">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          <p className="text-gray-600 leading-7 sm:leading-8 text-sm sm:text-base">
            "Working with Loujain was an amazing experience. She delivered a
            modern and intuitive design that exceeded our expectations. Highly
            recommended!"
          </p>

          <h3 className="font-bold text-xl mt-6">
            John Smith
          </h3>

          <p className="text-gray-500">
            CEO, Creative Studio
          </p>
        </div>

        {/* Right */}
        <div className="flex justify-center order-1 md:order-2">
          <img
            src={testimonial}
            alt="Client"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-3xl shadow-xl object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default Testimonial;
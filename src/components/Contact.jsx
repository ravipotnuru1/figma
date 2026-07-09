import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      text: "potnururavi12345@gmail.com",
    },
    {
      icon: <FaPhoneAlt />,
      title: "Phone",
      text: "+91 6304984755",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      text: "Hyderabad, India",
    },
  ];

  return (
    <section
      id="contact"
      className="py-14 sm:py-16 md:py-20 bg-white px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-yellow-500 font-semibold uppercase text-sm sm:text-base">
            Contact
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-gray-900">
            Let's Work Together
          </h2>

          <p className="text-gray-500 mt-3 text-sm sm:text-base max-w-xl mx-auto">
            Feel free to contact me for any project or collaboration.
          </p>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">

          {/* Contact Info */}
          <div className="space-y-5 sm:space-y-6">

            {contactInfo.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <div className="text-yellow-500 text-xl sm:text-2xl">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-semibold text-base sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}

          </div>


          {/* Form */}
          <form className="space-y-4 sm:space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-lg p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 rounded-lg p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full border border-gray-300 rounded-lg p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
            />

            <button
              type="submit"
              className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-full transition duration-300"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;
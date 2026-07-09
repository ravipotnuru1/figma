import {
  FaFigma,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
} from "react-icons/fa";

const Skills = () => {
  const skills = [
    { icon: <FaFigma />, name: "Figma", level: "95%" },
    { icon: <FaReact />, name: "React", level: "90%" },
    { icon: <FaHtml5 />, name: "HTML5", level: "95%" },
    { icon: <FaCss3Alt />, name: "CSS3", level: "90%" },
    { icon: <FaJs />, name: "JavaScript", level: "85%" },
  ];

  return (
    <section className="py-20 bg-gray-50 px-6">
      <div className="max-w-7xl mx-auto">

        <h4 className="text-yellow-500 font-semibold text-center">
          My Skills
        </h4>

        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          Technical Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl text-yellow-500 flex justify-center mb-5">
                {skill.icon}
              </div>

              <h3 className="text-xl font-semibold mb-2">
                {skill.name}
              </h3>

              <p className="text-gray-500">
                {skill.level}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
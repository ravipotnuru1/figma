import project1 from "../assets/images/project1.jpeg";
import project2 from "../assets/images/project2.jpeg";
import project3 from "../assets/images/project3.jpeg";

const projects = [
  {
    image: project1,
    title: "E-Commerce Website",
    category: "UI/UX Design",
  },
  {
    image: project2,
    title: "Travel App",
    category: "Mobile App",
  },
  {
    image: project3,
    title: "Dashboard Design",
    category: "Web Application",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-[#F8F4EE] px-6">
      <div className="max-w-7xl mx-auto">

        <h4 className="text-yellow-500 font-semibold text-center">
          My Portfolio
        </h4>

        <h2 className="text-3xl md:text-5xl font-bold text-center mt-2 mb-12">
          Recent Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover hover:scale-105 transition duration-500"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="text-gray-500 mt-2">
                  {project.category}
                </p>

                <button className="mt-5 bg-yellow-400 hover:bg-yellow-500 px-5 py-2 rounded-full font-medium transition">
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
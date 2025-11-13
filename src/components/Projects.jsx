import { TbExternalLink } from "react-icons/tb";
import { motion } from "framer-motion";

  const projects = [
    {
      id: 1,
      title: "Chef-AI: AI Automated Smart Recipe Generator",
      description:
        "Chef AI uses computer vision and machine learning to identify ingredients from images and recommend personalized recipes, making cooking smarter and easier.",
      tech: ["Django", "MongoDB", "GroqAI (LLM)", "TensorFlow", "CNN", "OpenCV"],
      image: "/assets/chef.avif",
      link: "https://chef-ai.netapp/",
    },
    {
      id: 2,
      title: "CareerWiz: AI-Powered Career Guidance Platform",
      description:
        "Career Wiz is an AI-powered career guidance system that provides personalized pathways by analyzing users’ skills, aptitude, and interests, helping them make informed career decisions.",
      tech: ["React.js", "Flask", "MySQL", "Scikit-Learn", "NumPy", "Random Forest"],
      image: "/assets/career.avif",
      link: "https://careerwiz.netlify.app/",
    },
  ];

export default function Projects() {
  return (
    <div
      className="bg-black px-5 lg:px-28 py-8 my-8 lg:py-16 lg:my-16"
      id="projects"
    >
      {/* Section Header */}
      <motion.h2
        className="text-2xl lg:text-4xl text-center text-white"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        My <span className="font-extrabold">Projects</span>
      </motion.h2>

      {/* Project Cards */}
      <div className="lg:mt-16 mt-8 lg:space-y-16 space-y-8 lg:pb-6 pb-3">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className={`flex justify-between items-center flex-col ${
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            }`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 10,
              delay: index * 0.2,
            }}
            viewport={{ once: true }}
          >
            {/* Project Image */}
            <div className="lg:w-[500px] w-full rounded-2xl overflow-hidden shadow-lg">
              <img
                className="w-full h-full hover:scale-105 transition-all duration-500 cursor-pointer object-cover"
                src={project.image}
                alt={project.title}
              />
            </div>

            {/* Project Details */}
            <div className="lg:w-1/2 lg:space-y-6 space-y-4">
              <h2 className="font-extrabold text-white mt-5 lg:mt-0 text-3xl lg:text-5xl">
                {String(project.id).padStart(2, "0")}
              </h2>

              <p className="font-bold text-white text-xl lg:text-3xl">
                {project.title}
              </p>

              <p className="font-light text-sm/6 lg:text-base text-[#A1A1AA]">
                {project.description}
              </p>

              {/* 🔹 Tech Stack Tags */}
              <div className="flex flex-wrap gap-2 mt-3">
                {project.tech.map((techItem, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 5 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    viewport={{ once: true }}
                    className="bg-[#1E1E1E] text-gray-300 px-3 py-1 rounded-full text-xs lg:text-sm border border-gray-700 hover:bg-[#27272A] transition-all"
                  >
                    {techItem}
                  </motion.span>
                ))}
              </div>

              {/* 🔗 External Link */}
              <a
                href={project.link}
                className="text-white mt-3 block hover:text-gray-400 transition-all"
                target="_blank"
                rel="noopener noreferrer"
              > View Project
                <TbExternalLink size={23} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

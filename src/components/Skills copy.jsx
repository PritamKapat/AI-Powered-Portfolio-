import { useState } from "react";
import { motion } from "framer-motion";

export default function Publications() {
  const [experiences] = useState([
    {
      id: 1,
      company:
        "An Approach to Develop Cerebra-Vascular-Haemato-Cardiac Detector using Machine Learning Techniques",
      role: "Co-Author | Research Publication",
      period: "Published July 2024 | Communications on Applied Nonlinear Analysis, Vol. 31 No. 6s (2024)",
      description:
        "This research proposes a machine learning–based framework for early detection of interrelated cerebrovascular, hematological, and cardiac conditions. The model integrates multiple physiological indicators using supervised learning algorithms, aiming to support clinical decision-making with higher diagnostic accuracy.\n\nAs a co-author, I contributed to model development, data preprocessing, and assisted in experimentation and result analysis under faculty guidance.",
      doi: "https://doi.org/10.52783/cana.v31.1203",
      authors:
        "Authors: Shambhu Nath Saha, Soumya Bhattacharyya, M. Bala, T. Ray, S. Chakraborty, Parthib Kumar Deb, Pritam Kapat",
    },
  ]);

  return (
    <div className="mt-3 lg:mt-16" id="publications">
      {/* Publications Section */}
      <div className="bg-black w-full my-8 py-8 lg:my-16 lg:py-16">
        <motion.h2
          className="text-2xl lg:text-4xl text-center text-white"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My <span className="font-extrabold">Publications</span>
        </motion.h2>

        {/* Publication Cards */}
        <div className="px-5 lg:px-28 my-8 lg:mt-16 space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="bg-black p-5 border border-[#D4D4D8] rounded-md hover:bg-[#27272A] transition-all cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
            >
              <div className="flex justify-between flex-col items-start lg:flex-row lg:items-center">
                <div className="flex flex-col gap-2">
                  <h2 className="font-semibold text-white text-lg lg:text-xl leading-snug">
                    {exp.company}
                  </h2>
                  <h3 className="text-gray-300 text-sm lg:text-base">
                    {exp.role}
                  </h3>
                </div>
                <span className="text-[#D4D4D8] font-semibold text-sm mt-4 lg:mt-0 lg:text-base text-right">
                  {exp.period}
                </span>
              </div>

              <p className="text-[#D4D4D8] mt-6 text-sm/6 lg:text-base font-light whitespace-pre-line">
                {exp.description}
              </p>

              <p className="text-gray-400 mt-4 text-sm italic">{exp.authors}</p>

              <p className="text-gray-500 mt-2 text-sm">{exp.doi}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

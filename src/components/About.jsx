import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="px-5 lg:px-28 flex justify-between flex-col lg:flex-row" id="about">
      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10 }}
        viewport={{ once: true }}
      >
        <img src="/assets/about-me.svg" alt="About Me Illustration" />
      </motion.div>

      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h2 className="lg:text-4xl text-2xl mt-4 lg:mt-0">
          About <span className="font-extrabold">Me</span>
        </h2>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-5 lg:mt-10">
          I’m Pritam Kapat, an AI Engineer and Web Developer with a strong foundation in Python, Java, and modern frameworks like React and Django. I specialize in developing intelligent, scalable applications that integrate machine learning with full-stack web solutions. Passionate about innovation and problem-solving, I focus on building impactful systems that bridge data, design, and technology.
        </p>
        <br />

        <h2 className="lg:text-4xl text-2xl mt-4 lg:mt-0">
          Educational <span className="font-extrabold">Qualifications</span>
        </h2>

        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">Narula Institute of Technology - B.Tech in Information Technology</p>
          <p >2022-2026 </p>
        </div>
        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">Vivekananda Mission High School - Higher Secondary ( 12th )  </p>
          <p >2021 </p>
        </div>
        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">Vivekananda Mission High School -  Secondary ( 10th )  </p>
          <p >2019 </p>
        </div>
      </motion.div>
    </div>
  );
}

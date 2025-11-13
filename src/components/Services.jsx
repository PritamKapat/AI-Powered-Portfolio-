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
        <img src="/assets/coding.jpg" alt="About Me Illustration" />
      </motion.div>

      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10, delay: 0.2 }}
        viewport={{ once: true }}
      >

        <h2 className="lg:text-4xl text-2xl mt-4 lg:mt-0">
          Digital <span className="font-extrabold">Credentials</span>
        </h2>

        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">Project Management | NPTEL</p>
          <p >April 2025</p>
        </div>
        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">Programming in Modern C++ | NPTEL</p>
          <p >Nov 2024</p>
        </div>
        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">Google Cloud Computing Foundations: Cloud Computing Fundamentals</p>
          <p >Nov 2025</p>
        </div>
        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">Introduction to Generative AI | Google Cloud</p>
          <p >Nov 2025</p>
        </div>
        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">Oracle Cloud Database Services 2025 Certified Professional</p>
          <p >Oct 2025</p>
        </div>
        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate</p>
          <p >Aug 2025</p>
        </div>
        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">Remote Sensing Data Analytics for Crop Production Forecasting | ISRO-IIRS </p>
          <p >June 2025</p>
        </div>
        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">AWS Essentials | UDEMY</p>
          <p >Nov 2025</p>
        </div>
        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">Fundamentals of Docker & Kubernetes | SCALAR</p>
          <p >Nov 2025</p>
        </div>
        <div className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          <p className="font-extrabold">The MERN Stack & Full Stack Develpment | Infosys SpringBoard</p>
          <p >Oct 2025</p>
        </div>
      </motion.div>
    </div>
  );
}

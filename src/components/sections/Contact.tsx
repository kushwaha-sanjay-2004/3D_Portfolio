import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { EarthCanvas } from "../canvas";
import { SectionWrapper } from "../../hoc";
import { slideIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";





const Contact = () => {
  

  return (
    <div
      className={`flex flex-col-reverse gap-10 overflow-hidden xl:mt-12 xl:flex-row`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="bg-black-100 flex-[0.75] rounded-2xl p-8"
      >
        <Header useMotion={false} {...config.contact} />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }} // Initial state
          animate={{ opacity: 1, scale: 1 }} // Animate to this state
          transition={{ duration: 0.5 }} // Duration of the animation
          className="w-full mb-6"
        >
          <img
            className="w-full h-auto rounded-lg shadow-lg" 
            src="\src\assets\company\pp.png" // Replace with your image path
          />
        </motion.div>
        {/* Social Media Icons Section */}
        <div className="flex flex-col mt-6">
          <h3 className="text-xl text-center font-semibold text-white mb-4">Connect with Me</h3>
          <div className="flex space-x-4 justify-between">
            <a
              href="https://www.linkedin.com/in/sanjay-a1b1c3/ " // Replace with your LinkedIn URL
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-blue-500 transition duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href="https://github.com/kushwaha-sanjay-2004" // Replace with your GitHub URL
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-gray-500 transition duration-300"
              aria-label="GitHub"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="mailto:sanjayraj834015@gmail.com" // Replace with your email
              className="text-white hover:text-red-500 transition duration-300"
              aria-label="Email"
            >
              <FaEnvelope size={24} />
            </a>
            <a
              href="https://wa.me/7870945734" // Replace with your WhatsApp number
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-green-500 transition duration-300"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={24} />
            </a>
          </div>
        </div>
        
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="h-[350px] md:h-[550px] xl:h-auto xl:flex-1"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");

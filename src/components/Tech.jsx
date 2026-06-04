import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const Tech = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My technical expertise</p>
        <h2 className={styles.sectionHeadText}>Skills.</h2>
      </motion.div>

      <div className='mt-20 flex flex-row flex-wrap justify-center gap-10'>
        {technologies.map((technology, index) => (
          <motion.div
            key={technology.name}
            variants={fadeIn("up", "spring", index * 0.1, 0.75)}
            className='w-28 h-28 flex flex-col items-center justify-center'
          >
            <div className='w-20 h-20 rounded-2xl bg-tertiary flex items-center justify-center shadow-card hover:scale-110 transition-transform duration-300 group cursor-pointer'>
              <img
                src={technology.icon}
                alt={technology.name}
                className={`w-16 h-16 object-contain group-hover:scale-110 transition-transform duration-300 ${
                  technology.name === 'Three JS' ? 'brightness-0 invert' : ''
                }`}
              />
            </div>
            <p className='mt-2 text-white text-[12px] text-center font-medium'>
              {technology.name}
            </p>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "");

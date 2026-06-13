

import { motion } from "framer-motion";

const ScrollIndicator = () => {
  const scrollToNext = () => {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5 }}
      className="-translate-x-1/2 z-30 cursor-pointer"
      onClick={scrollToNext}
    >
      <div className="w-6 h-10 rounded-full border-2 border-purple-500/50 flex justify-center pt-1.5">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-1.5 h-1.5 rounded-full bg-purple-400"
        />
      </div>
    </motion.div>
  );
};

export default ScrollIndicator;
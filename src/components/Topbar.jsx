import { CloseOutlined } from "@ant-design/icons";
import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useState } from "react";

const Topbar = () => {
  const controls = useAnimation();
  const [isVisible, setIsVisible] = useState(true);

  React.useEffect(() => {
    controls.start({ y: 0, opacity: 1, transition: { duration: 0.5 } });
  }, [controls]);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={controls}
      className="flex flex-wrap bg-[#7060FF] p-4 justify-center relative"
    >
      <span className="text-white font-medium font-satoshi text-[12px] sm:text-[16px]">
        Ready to get with the times?
      </span>
      <span className="text-white font-satoshi text-[12px] sm:text-[16px]">
        {" | "}Get the skills with FUTiSE Business.
      </span>

      <motion.div
        onClick={() => setIsVisible(false)}
        className="absolute right-2 sm:right-16 cursor-pointer text-white"
        initial={{ opacity: 0.6 }}
        whileHover={{ scale: 1.2, opacity: 1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <CloseOutlined />
      </motion.div>
    </motion.div>
  );
};

export default Topbar;

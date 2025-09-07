import React from "react";
import { motion } from "framer-motion";
import Image from "../assets/Hero_Section_Image.png";
import { MailOutlined } from "@ant-design/icons";
import Logo from "../assets/Futise_Logo_Light.png";

const HeroSection = () => {
  return (
    <main className="grid grid-cols-12 items-center justify-center relative px-4 pt-32 sm:px-16 sm:pt-0 min-h-[80vh] overflow-x-hidden">
      <motion.img
        src={Logo}
        alt="Futise Logo"
        className="absolute top-4 md:left-24 w-36"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />

      <aside className="col-span-12 lg:col-span-6 flex flex-col max-w-[600px] w-full gap-6 z-10">
        <motion.h1
          className="font-satoshi text-3xl/8 sm:text-4xl/12 lg:text-5xl/16 font-bold"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Unlearn. Upskill. Upgrade. Launching Soon...
        </motion.h1>
        <motion.p
          className="font-manrope"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          FUTiSE empowers individuals to unlearn limitations, upskill with
          purpose, and upgrade for the future of work — launching soon.
        </motion.p>
        <motion.form
          className="flex border-2 border-[#CCCCCC] rounded-full max-w-[380px] pl-4 sm:pl-8 gap-2 bg-white/30 backdrop-blur-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <MailOutlined />
          <input
            placeholder="Enter your Email Address"
            type="email"
            className="w-full font-manrope text-[14px] outline-none bg-transparent"
          />
          <button
            className="font-manrope font-medium text-[16px] text-white bg-[#7060FF] text-nowrap py-3 sm:py-4 px-8 rounded-full cursor-pointer transition duration-300 hover:scale-105 "
            type="submit"
          >
            Notify Me
          </button>
        </motion.form>
      </aside>
      <motion.img
        src={Image}
        alt="Hero Image"
        className="col-span-12 lg:col-span-6 w-full h-auto object-contain max-w-[650px] z-0"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1 }}
      />
    </main>
  );
};

export default HeroSection;

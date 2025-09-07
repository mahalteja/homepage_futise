import React from "react";

import { motion } from "framer-motion";
import Logo from "../assets/Futise_Logo_Dark.png";
import {
  InstagramOutlined,
  LinkedinOutlined,
  TwitterOutlined,
} from "@ant-design/icons";

const Footer = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="flex flex-col bg-[#111116] items-center pt-12 pb-8 gap-8 w-full"
    >
      <h2 className="text-white font-satoshi font-bold text-3xl sm:text-4xl">Contact Us</h2>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-32 lg:gap-64 w-full justify-center px-4">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <img src={Logo} alt="Futise Logo" className="max-w-[160px] md:max-w-none" />
          <p className="font-manrope text-white font-medium text-[14px] pl-0 md:pl-2 max-w-[340px]">
            FUTiSE Technologies Private Limited The Cowork Spaces, Space 12, 1st
            Floor, Kalburgi Katwe Identity CTS 4882, Site No. 6, Ward 38A, Green
            Garden, Gokul Road, Hubli, Dharwad - 580030, Karnataka
          </p>
        </div>
        <div className="flex gap-4">
          <div className="flex bg-[#1A192D] p-3 rounded-full cursor-pointer">
            <LinkedinOutlined className="text-white! text-2xl" />
          </div>
          <div className="flex bg-[#1A192D] p-3 rounded-full cursor-pointer">
            <InstagramOutlined className="text-white! text-2xl" />
          </div>
          <div className="flex bg-[#1A192D] p-3 rounded-full cursor-pointer">
            <TwitterOutlined className="text-white! text-2xl" />
          </div>
        </div>
      </div>

      <hr className="w-3/4 border-gray-700" />
      <p className="font-manrope text-white text-center text-sm sm:text-base">
        Copyright © 2025 GENi | Powered by FUTiSE
      </p>
    </motion.div>
  );
};

export default Footer;

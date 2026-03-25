"use client";

import { motion } from "framer-motion";
import {
  AppStoreLogoIcon,
  ArrowUpRightIcon,
  GooglePlayLogoIcon,
} from "@phosphor-icons/react";

export default function DownloadButton() {
  return (
    <div className="w-full flex justify-center items-center md:justify-start gap-[12px]">
      <motion.button
        whileHover={{ scale: 1.04, y: -1 }}
        whileTap={{ scale: 0.96, y: 1 }}
        className="
        w-fit self-start
        flex items-center gap-2
        px-4 py-2.5
        h-10
        rounded-xl
        bg-[#3D3D3D]
        text-white
        shadow-[inset_1px_1px_5px_rgba(255,255,255,0.5),inset_-2px_-2px_4px_rgba(0,0,0,0.75),2px_2px_6px_rgba(0,0,0,0.25)]
        cursor-pointer
      "
      >
        {/* Left Icon (replace later if needed) */}
        <div className="flex items-center justify-center">
          <AppStoreLogoIcon size={18} weight="bold" />
        </div>

        {/* Text */}
        <span className="text-body font-medium hidden sm:inline">
          Download Now
        </span>
        <span className="text-body font-medium sm:hidden">Download</span>

        {/* Arrow */}
        <ArrowUpRightIcon size={18} weight="bold" />
      </motion.button>
      <div
        className="
        w-fit
        flex items-center gap-1.5
        px-4 py-2.5
        rounded-xl
        bg-[#EBEBEB]
        text-black/50
      "
      >
        <GooglePlayLogoIcon size={18} weight="bold" className="text-black/50" />
        <span className="text-body font-medium hidden sm:inline">
          Unavailable Now
        </span>
        <span className="text-body font-medium sm:hidden">Unavailable</span>
      </div>
    </div>
  );
}

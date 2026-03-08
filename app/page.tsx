"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPhone, FiMessageCircle } from "react-icons/fi";
import Image from "next/image";
import CopyText from "@/components/CopyText";
import { IoLink } from "react-icons/io5";
import { LuCircleFadingArrowUp } from "react-icons/lu";

export default function Portfolio() {
  const [isConnect, setIsConnect] = useState(false);
  const [time, setTime] = useState(new Date());
  const [mounted, setMounted] = useState(false); // Xatolikni oldini olish uchun
  const connectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true); // Komponent client-da yuklanganini bildiramiz
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Tashqariga click yoki scroll bo'lganda yopish
  useEffect(() => {
    const handleOutsideInteraction = (event: any) => {
      if (connectRef.current && !connectRef.current.contains(event.target)) {
        setIsConnect(false);
      }
    };
    const handleScroll = () => {
      if (isConnect) setIsConnect(false);
    };

    if (isConnect) {
      document.addEventListener("mousedown", handleOutsideInteraction);
      window.addEventListener("scroll", handleScroll, { passive: true });
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideInteraction);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isConnect]);

  // Vaqtni formatlash (faqat mounted bo'lgandan keyin ishlaydi)
  const formattedDate = mounted
    ? `${time.getFullYear()}, ${time.toLocaleString("en-US", { month: "long" })}, ${time.getDate()}`
    : "";
  const weekDay = mounted
    ? time.toLocaleDateString("en-US", { weekday: "long" })
    : "";
  const formattedTime = mounted
    ? time.toLocaleTimeString("uz-UZ", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "--:--:--";

  return (
    <main className="relative min-h-screen text-white selection:bg-cyan-500 overflow-x-hidden max-[410px]:pb-25 ">
      {/* Profile Image */}
      <motion.div
        className="fixed max-[600px]:hidden top-10 left-10 z-50 group"
        initial={{ opacity: 0, scale: 0.5, rotate: -10, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        <div className="absolute inset-0 rounded-full bg-cyan-500/10 blur-xl group-hover:bg-cyan-500/20 transition-all duration-500" />
        <motion.div
          className="relative w-32 h-32 cursor-pointer rounded-full p-0.5 bg-white/10 overflow-hidden border border-white/20 group-hover:border-cyan-500 transition-colors duration-500"
          whileHover={{ y: -2 }}
        >
          <Image
            src="/profile.jpeg"
            alt="profile"
            fill
            priority
            className="object-cover object-center rounded-full transition-transform duration-700 group-hover:scale-110"
            sizes="128px"
          />
        </motion.div>
      </motion.div>

      {/* Date & Time Badge */}
      <AnimatePresence>
        {mounted && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-10 right-10 max-[600px]:hidden z-50 flex flex-col items-center justify-center gap-1 px-5 py-2.5 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md hover:border-cyan-500/30 transition-colors duration-500"
          >
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-cyan-400">
              {weekDay}
            </span>
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-gray-400">
              {formattedDate}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-mono font-bold tracking-tighter text-cyan-400">
                {formattedTime}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <motion.header className="flex flex-col max-[600px]:hidden items-center text-center mb-32 mt-20">
          <div className="flex flex-col">
            <motion.h1
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-6xl md:text-8xl font-black tracking-tighter bg-linear-to-b from-white to-gray-500 bg-clip-text text-transparent leading-tight"
            >
              ZERO
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                delay: 0.45,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-6xl md:text-8xl font-black tracking-tighter bg-linear-to-b from-white to-gray-500 bg-clip-text text-transparent leading-none"
            >
              CYBERK
            </motion.h1>
          </div>
        </motion.header>

        <div className="max-[600px]:flex hidden w-full px-4 py-6">
          <AnimatePresence>
            {mounted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full border border-white/10 rounded-[2.5rem] bg-white/3 backdrop-blur-xl p-6 flex flex-col items-center shadow-2xl relative overflow-hidden"
              >
                {/* Orqa fon uchun nafis yorug'lik effekti */}
                <div className="absolute -top-24 -left-24 w-48 h-48 bg-cyan-500/10 blur-[80px] rounded-full" />
                <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/10 blur-[80px] rounded-full" />

                {/* 1. Profil rasm qismi */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="relative z-10"
                >
                  <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-2xl animate-pulse" />
                  <div className="relative w-24 h-24 rounded-full p-0.5 bg-linear-to-tr from-cyan-500 to-transparent">
                    <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#0a0a0a]">
                      <Image
                        src="/profile.jpeg"
                        alt="profile"
                        fill
                        priority
                        className="object-cover rounded-full"
                        sizes="96px"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* 2. Ism/Brend qismi */}
                <div className="mt-6 mb-8 text-center z-10">
                  <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl max-[470px]:text-2xl font-black tracking-tighter bg-linear-to-b from-white via-white to-gray-500 bg-clip-text text-transparent"
                  >
                    ZERO CYBERK
                  </motion.h1>
                  <div className="h-px w-12 bg-cyan-500/50 mx-auto mt-2 rounded-full" />
                </div>

                {/* 3. Vaqt va Sana (Pastki qism) */}
                <div className="w-full grid grid-cols-2 gap-4 border-t border-white/10 pt-6 z-10">
                  <div className="flex flex-col items-start pl-2">
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-cyan-400/80">
                      {weekDay}
                    </span>
                    <span className="text-[11px] font-medium text-gray-400 mt-1">
                      {formattedDate}
                    </span>
                  </div>

                  <div className="flex flex-col items-end pr-2">
                    <span className="text-2xl font-mono font-bold tracking-tight text-white drop-shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                      {formattedTime}
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="w-1 h-1 rounded-full bg-cyan-500 animate-ping" />
                      <span className="text-[9px] font-bold text-cyan-500/70 uppercase tracking-widest">
                        Live Now
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
          >
            <h1 className="text-xl font-bold text-gray-400 mb-6 uppercase tracking-wider">
              Pay Card Z.SH
            </h1>
            <CopyText text="4073 4200 6253 7927" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
          >
            <h1 className="text-xl font-bold text-gray-400 mb-6 uppercase tracking-wider">
              Wallet Address
            </h1>
            <CopyText text="UQAk9SB863l4hxXExpI-k3RWr7r7Um5EZhFllkp7fTG-TYcb" />
          </motion.div>
        </div>
      </div>

      {/* Connect Floating Menu */}
      <div
        className="fixed bottom-35 max-[410px]:bottom-40 right-10 z-50"
        ref={connectRef}
      >
        <AnimatePresence mode="wait">
          {isConnect ? (
            <motion.div
              key="menu"
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              className="flex items-center gap-8 md:gap-12 px-8 md:px-12 py-5 border-2 border-white/10 border-dashed rounded-full bg-black/40 backdrop-blur-3xl"
            >
              <motion.a
                href="https://t.me/cebrk"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="flex flex-col items-center text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <FiMessageCircle className="text-3xl md:text-4xl" />
                <span className="text-[10px] uppercase font-bold mt-2">
                  Telegram
                </span>
              </motion.a>
              <motion.a
                href="tel:+998701182131"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="flex flex-col items-center text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <FiPhone className="text-2xl md:text-3xl" />
                <span className="text-[10px] uppercase font-bold mt-2">
                  Call
                </span>
              </motion.a>
              <motion.a
                href="https://t.me/Abdujalil_Nizomiddinov"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="flex flex-col items-center text-gray-400 hover:text-cyan-400 transition-colors text-center"
              >
                <IoLink className="text-2xl md:text-3xl" />
                <span className="text-[10px] uppercase font-bold leading-[1.1] mt-2">
                  Connect <br /> Creator
                </span>
              </motion.a>
            </motion.div>
          ) : (
            <motion.button
              key="button"
              onClick={() => setIsConnect(true)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center justify-center w-20 h-20 border-2 border-white/10 rounded-full bg-white/5 backdrop-blur-xl text-gray-400 hover:text-cyan-400 transition-all border-dashed cursor-pointer"
            >
              <LuCircleFadingArrowUp className="text-3xl" />
              <span className="text-[10px] uppercase font-bold mt-1">
                Connect
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <footer className="pb-10 fixed bottom-0 left-0 w-full z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mx-6 p-6 rounded-3xl bg-white/5 border border-white/10 text-center"
        >
          <p className="text-gray-500 text-xs md:text-sm tracking-widest uppercase leading-relaxed">
            16 Jan 2010 • Telegram Ecosystem • TON Crypto • Digital Gifts & NFT
            Collector
          </p>
        </motion.div>
      </footer>
    </main>
  );
}

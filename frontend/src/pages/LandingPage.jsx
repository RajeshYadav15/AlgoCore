import { useEffect, useState, useRef } from "react";
import { NavLink, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";

import { LogOut, Shield, ChevronRight } from "lucide-react";

import axiosClient from "../utils/axiosClient";
import { logoutUser } from "../authSlice";

function LandingPage() {

      const rotatingTexts = [
        "Dominate DSA.",
        "Crack FAANG.",
        "Code Faster.",
        "Build Future.",
        "Learn Daily.",
      ];
     
      const navigate = useNavigate();
      const dispatch = useDispatch();

const [currentTextIndex, setCurrentTextIndex] = useState(0);
const [activeSection, setActiveSection] = useState("Home");
const homeRef = useRef(null);

const featuresRef = useRef(null);

const aboutRef = useRef(null);

// const [activeSection, setActiveSection] = useState("Home");
// const featuresRef = useRef(null);

// const aboutRef = useRef(null);



  const { user } = useSelector((state) => state.auth);

  const [problems, setProblems] = useState([]);

  const [solvedProblems, setSolvedProblems] = useState([]);

  const problemsSectionRef = useRef(null);

  const scrollToProblems = () => {
    problemsSectionRef.current?.scrollIntoView({
      behavior: "instant",
    });
  };

// const scrollToSection = (section) => {
//   /* INSTANT UI CHANGE */

//   setActiveSection(section);

//   /* SCROLL */

//   if (section === "Home") {
//     homeRef.current?.scrollIntoView({
//       block: "start",
//     });
//   }

//   if (section === "Features") {
//     featuresRef.current?.scrollIntoView({
//       block: "start",
//     });
//   }

//   if (section === "About") {
//     aboutRef.current?.scrollIntoView({
//       block: "start",
//     });
//   }
// };

const scrollToSection = (section) => {
  if (section === "Home") {
    homeRef.current?.scrollIntoView();
  }

  if (section === "Features") {
    featuresRef.current?.scrollIntoView();
  }

  if (section === "About") {
    aboutRef.current?.scrollIntoView();
  }
};

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentTextIndex((prev) =>
      prev === rotatingTexts.length - 1 ? 0 : prev + 1,
    );
  }, 3000);

  return () => clearInterval(interval);
}, []);

// useEffect(() => {
//   let timeout;

//   const handleScroll = () => {
//     clearTimeout(timeout);

//     timeout = setTimeout(() => {
//       const scrollY = window.scrollY;

//       const featuresTop = featuresRef.current?.offsetTop || 0;

//       const aboutTop = aboutRef.current?.offsetTop || 0;

//       if (scrollY >= aboutTop - 150) {
//         setActiveSection("About");
//       } else if (scrollY >= featuresTop - 150) {
//         setActiveSection("Features");
//       } else {
//         setActiveSection("Home");
//       }
//     }, 50);
//   };

//   window.addEventListener("scroll", handleScroll);

//   return () => {
//     window.removeEventListener("scroll", handleScroll);
//   };
// }, []);

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const { data } = await axiosClient.get("/problem/getAllProblem");

        setProblems(data);
      } catch (error) {
        console.error(error);
      }
    };

    const fetchSolvedProblems = async () => {
      try {
        const { data } = await axiosClient.get("/problem/problemSolvedByUser");

        setSolvedProblems(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProblems();

    if (user) {
      fetchSolvedProblems();
    }
  }, [user]);

  const handleLogout = () => {
    dispatch(logoutUser());

    setSolvedProblems([]);
  };

  return (
    <div className="min-h-screen bg-[#04060F] text-white overflow-hidden relative">
      {/* BACKGROUND */}

      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.15),transparent_35%)]"></div>

        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="absolute top-[-200px] right-[-150px] w-[500px] h-[500px] bg-violet-500/20 rounded-full blur-3xl"></div>

        <div className="absolute bottom-[-200px] left-[-150px] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* NAVBAR */}

      <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 backdrop-blur-3xl bg-[#04060F]/80 shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* LOGO */}

          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-violet-500 blur-2xl opacity-50"></div>

              <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 flex items-center justify-center shadow-[0_0_40px_rgba(99,102,241,0.4)]">
                <span className="text-xl font-black">A</span>
              </div>
            </div>

            <div>
              <h1 className="text-3xl font-black tracking-[-1px]">
                <span className="text-white">Algo</span>

                <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Core
                </span>
              </h1>

              <p className="text-[10px] uppercase tracking-[4px] text-zinc-500 mt-1">
                Modern Coding Platform
              </p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 p-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-2xl mr-30 ">
            {["Home", "Features", "About"].map((item, index) => {
              const isActive = activeSection === item;

              return (
                <button
                  key={index}
                    onClick={() => {
    setActiveSection(item);scrollToSection(item)}}
                  className={`group relative overflow-hidden px-6 py-3 rounded-full text-sm font-semibold transition-all duration-500 ${
                    isActive ? "text-white" : "text-zinc-400 hover:text-white"
                  } hover:cursor-pointer`}
                >
                  {/* ACTIVE TAB */}

                  {isActive && (
                    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500"></span>
                  )}

                  {/* DARK HOVER EFFECT */}

                  {!isActive && (
                    <span className="absolute inset-0 rounded-full border border-transparent group-hover:border-white/10 group-hover:bg-black/40 transition-all duration-500"></span>
                  )}

                  {/* TEXT */}

                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>
          {/* BUTTON */}

          <button
            onClick={() => navigate("/signup")}
            className="group relative overflow-hidden px-8 py-3 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 font-semibold shadow-[0_0_40px_rgba(59,130,246,0.35)] hover:scale-105 transition-all duration-500 hover:cursor-pointer"
          >
            <span className="relative z-10">Get Started</span>
          </button>
        </div>
      </nav>

      {/* HERO */}

      <section
        ref={homeRef}
        className="max-w-7xl mx-auto px-6 min-h-screen flex items-start pt-34 pb-6 overflow-hidden"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-start w-full">
          {/* LEFT */}
          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="hidden lg:flex flex-col justify-center"
          >
            {/* HEADING */}

            <h1 className="text-7xl font-black leading-[0.95] tracking-tight">
              <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Build.
              </span>

              <br />

              <span className="text-white">Execute.</span>

              <br />

              {/* ================= LETTER ANIMATION ================= */}

              <div className="relative h-[100px] overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTextIndex}
                    className="absolute left-0 top-0 flex whitespace-nowrap"
                  >
                    {rotatingTexts[currentTextIndex]
                      .split("")
                      .map((char, index) => {
                        const total = rotatingTexts[currentTextIndex].length;

                        return (
                          <motion.span
                            key={index}
                            custom={{
                              index,
                              total,
                            }}
                            variants={{
                              // INITIAL
                              hidden: ({ index }) => ({
                                opacity: 0,
                                y: 12,
                                filter: "blur(10px)",
                              }),

                              // APPEAR LEFT → RIGHT
                              visible: ({ index }) => ({
                                opacity: 1,
                                y: 0,
                                filter: "blur(0px)",

                                transition: {
                                  duration: 0.45,

                                  delay: index * 0.08,

                                  ease: [0.22, 1, 0.36, 1],
                                },
                              }),

                              // DISAPPEAR RIGHT → LEFT
                              exit: ({ index, total }) => ({
                                opacity: 0,
                                y: -10,
                                x: -6,
                                filter: "blur(10px)",

                                transition: {
                                  duration: 0.4,

                                  delay: (total - index - 1) * 0.08,

                                  ease: [0.22, 1, 0.36, 1],
                                },
                              }),
                            }}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent inline-block"
                          >
                            {char === " " ? "\u00A0" : char}
                          </motion.span>
                        );
                      })}
                  </motion.div>
                </AnimatePresence>
              </div>
            </h1>

            {/* DESC */}

            <p className="mt-8 text-[18px] text-zinc-400 max-w-2xl leading-[2] tracking-[0.2px]">
              Experience a next-generation coding platform built for modern
              developers. Solve real interview problems, compete in live
              contests, master DSA concepts, and learn smarter with integrated
              AI-powered assistance, realtime code execution, and immersive
              futuristic developer tools.
            </p>

            <div className="flex flex-wrap gap-5 mt-12">
              {/* START SOLVING */}

              <button
                onClick={() => navigate("/login")}
                className="group relative overflow-hidden px-9 py-5 rounded-[22px] bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 font-semibold hover:scale-105 transition-all shadow-[0_0_50px_rgba(59,130,246,0.35)] hover:cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Start Solving
                  <ChevronRight
                    size={20}
                    className="group-hover:translate-x-1 transition-all"
                  />
                </span>

                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              </button>

              {/* EXPLORE FEATURES */}

              <button className="group relative overflow-hidden px-9 py-5 rounded-[22px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl hover:bg-white/[0.08] transition-all duration-500">
                <span className="relative z-10 flex items-center gap-3 text-white font-semibold">
                  Explore Features
                  {/* <div className="w-2 h-2 rounded-full bg-cyan-400 group-hover:scale-125 transition-all"></div> */}
                </span>

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-r from-violet-500/10 to-cyan-500/10"></div>
              </button>
            </div>
          </motion.div>

          {/* TERMINAL */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              x: 40,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative hidden lg:flex items-start justify-center -mt-6"
          >
            {/* GLOW */}

            <div className="absolute w-[560px] h-[560px] bg-violet-500/20 rounded-full blur-3xl"></div>

            <div className="absolute w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-3xl"></div>

            {/* OUTER SHELL */}

            <div className="relative p-[7px] rounded-[34px] bg-[#6D5B97] shadow-[0_0_120px_rgba(139,92,246,0.28)]">
              {/* INNER FRAME */}

              <div className="rounded-[30px] bg-[#171717] p-[4px]">
                {/* TERMINAL */}

                <div className="w-[560px] h-[560px] rounded-[26px] bg-black overflow-hidden border border-[#242424]">
                  {/* HEADER */}

                  <div className="h-[62px] border-b border-[#171717] flex items-center justify-between px-7 bg-[#070707]">
                    {/* LEFT DOTS */}

                    <div className="flex items-center gap-[10px]">
                      <div className="w-[13px] h-[13px] rounded-full bg-[#FF5F56]"></div>

                      <div className="w-[13px] h-[13px] rounded-full bg-[#FFBD2E]"></div>

                      <div className="w-[13px] h-[13px] rounded-full bg-[#27C93F]"></div>
                    </div>

                    {/* FILE NAME */}

                    <div className="absolute left-1/2 -translate-x-1/2 text-white font-semibold text-[16px] tracking-wide">
                      AlgoCore.cpp
                    </div>

                    {/* STATUS */}

                    <div className="flex items-center gap-3">
                      <div className="w-[8px] h-[8px] rounded-full bg-[#00FF85] animate-pulse"></div>

                      <span className="text-[#00FF85] text-[14px] font-medium">
                        Live Coding
                      </span>
                    </div>
                  </div>

                  {/* TERMINAL BODY */}

                  <TypingTerminal />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES SECTION */}

      <section
        ref={featuresRef}
        className="relative max-w-7xl mx-auto px-6 py-36 overflow-hidden"
      >
        {/* BACKGROUND */}

        <div className="absolute top-[-10%] left-[-10%] w-[650px] h-[650px] bg-violet-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-[-10%] right-[-10%] w-[650px] h-[650px] bg-cyan-500/10 rounded-full blur-3xl"></div>

        {/* HEADER */}

        <div className="relative text-center mb-28">
          {/* BADGE */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-cyan-500/20 bg-cyan-500/10 backdrop-blur-xl mb-8"
          >
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>

              <div className="absolute inset-0 rounded-full bg-cyan-400 blur-md opacity-60"></div>
            </div>

            <span className="text-cyan-300 text-sm tracking-[3px] uppercase font-semibold">
              Platform Features
            </span>
          </motion.div>

          {/* TITLE */}

          <h2 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-[-4px]">
            Everything You Need
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              To Master Coding
            </span>
          </h2>

          {/* DESC */}

          <p className="mt-8 text-[18px] text-zinc-400 max-w-3xl mx-auto leading-[2]">
            AlgoCore delivers an immersive coding ecosystem with realtime
            problem solving, intelligent AI assistance, interactive learning,
            automated code evaluation, video-based explanations, and a modern
            developer-first experience.
          </p>
        </div>

        {/* TOP GRID */}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* LARGE CARD */}

          <motion.div
            whileHover={{
              y: -14,
              scale: 1.02,
            }}
            transition={{
              duration: 0.4,
            }}
            className="group relative overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-10 min-h-[430px] transition-all duration-700 hover:border-cyan-400/30 hover:shadow-[0_30px_100px_rgba(59,130,246,0.18)]"
          >
            {/* HOVER EFFECT */}

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-blue-500/10 to-cyan-500/10"></div>

              <div className="absolute -top-24 -right-24 w-[280px] h-[280px] rounded-full bg-violet-500/20 blur-3xl"></div>

              <div className="absolute -bottom-24 -left-24 w-[280px] h-[280px] rounded-full bg-cyan-500/20 blur-3xl"></div>

              <div className="absolute top-0 -left-[120%] w-[70%] h-full rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:left-[140%] transition-all duration-1000"></div>
            </div>

            {/* CONTENT */}

            <div className="relative z-10">
              {/* ICON */}

              <div className="w-24 h-24 rounded-[30px] bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 flex items-center justify-center shadow-[0_0_55px_rgba(139,92,246,0.35)] text-5xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
                ⚡
              </div>

              {/* TITLE */}

              <h3 className="mt-10 text-4xl font-black leading-[1.1]">
                Realtime Code
                <br />
                Execution Engine
              </h3>

              {/* DESC */}

              <p className="mt-8 text-zinc-400 leading-[2] text-[16px] max-w-xl">
                Execute and test code instantly with intelligent evaluation,
                hidden testcase validation, realtime performance tracking, and
                immersive multi-language coding workflows.
              </p>

              {/* TAGS */}

              <div className="flex flex-wrap gap-4 mt-10">
                <span className="px-5 py-3 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm">
                  Multi Language
                </span>

                <span className="px-5 py-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm">
                  Fast Runtime
                </span>

                <span className="px-5 py-3 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm">
                  Auto Evaluation
                </span>
              </div>
            </div>
          </motion.div>

          {/* SIDE CARDS */}

          <div className="grid gap-8">
            {/* AI CARD */}

            <motion.div
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              transition={{
                duration: 0.35,
              }}
              className="group relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-8 min-h-[210px] transition-all duration-700 hover:border-cyan-400/30 hover:shadow-[0_25px_80px_rgba(6,182,212,0.18)]"
            >
              {/* HOVER */}

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-indigo-500/10"></div>

                <div className="absolute -top-24 -left-24 w-[240px] h-[240px] rounded-full bg-cyan-500/20 blur-3xl"></div>

                <div className="absolute top-0 -left-[120%] w-[70%] h-full rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:left-[150%] transition-all duration-1000"></div>
              </div>

              {/* CONTENT */}

              <div className="relative z-10">
                {/* ICON */}

                <div className="w-20 h-20 rounded-[26px] bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 flex items-center justify-center shadow-[0_0_45px_rgba(6,182,212,0.35)] group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
                  <div className="relative">
                    <div className="text-4xl">🧠</div>

                    <div className="absolute inset-0 blur-xl opacity-60 text-cyan-400">
                      🧠
                    </div>
                  </div>
                </div>

                {/* TITLE */}

                <h3 className="mt-7 text-3xl font-black">
                  AI Coding Assistant
                </h3>

                {/* DESC */}

                <p className="mt-5 text-zinc-400 leading-[2]">
                  Learn smarter with intelligent AI assistance, realtime
                  debugging support, adaptive coding guidance, explanations, and
                  smart problem-solving help.
                </p>
              </div>
            </motion.div>

            {/* VIDEO CARD */}

            <motion.div
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              transition={{
                duration: 0.35,
              }}
              className="group relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-8 min-h-[210px] transition-all duration-700 hover:border-pink-400/30 hover:shadow-[0_25px_80px_rgba(236,72,153,0.18)]"
            >
              {/* HOVER */}

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-violet-500/10 to-blue-500/10"></div>

                <div className="absolute -bottom-24 -right-24 w-[240px] h-[240px] rounded-full bg-pink-500/20 blur-3xl"></div>

                <div className="absolute top-0 -left-[120%] w-[70%] h-full rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:left-[150%] transition-all duration-1000"></div>
              </div>

              {/* CONTENT */}

              <div className="relative z-10">
                {/* ICON */}

                <div className="w-20 h-20 rounded-[26px] bg-gradient-to-r from-pink-500 to-violet-500 flex items-center justify-center text-4xl shadow-[0_0_45px_rgba(236,72,153,0.35)] group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
                  🎥
                </div>

                {/* TITLE */}

                <h3 className="mt-7 text-3xl font-black">Video Solutions</h3>

                {/* DESC */}

                <p className="mt-5 text-zinc-400 leading-[2]">
                  Understand coding concepts visually with immersive video
                  walkthroughs, structured explanations, and detailed
                  problem-solving strategies.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM GRID */}

        <div className="grid md:grid-cols-3 gap-7 mt-8">
          {/* CARD 1 */}

          <motion.div
            whileHover={{
              y: -12,
              scale: 1.03,
            }}
            className="group relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-8 transition-all duration-700 hover:border-violet-400/30 hover:shadow-[0_25px_80px_rgba(139,92,246,0.18)]"
          >
            {/* HOVER */}

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/15 to-cyan-500/10"></div>
            </div>

            {/* CONTENT */}

            <div className="relative z-10">
              <div className="text-5xl">🔐</div>

              <h3 className="mt-8 text-2xl font-black">Secure User System</h3>

              <p className="mt-5 text-zinc-400 leading-[2]">
                Experience a secure and seamless authentication flow with
                protected access, personalized coding journeys, and safe account
                management.
              </p>
            </div>
          </motion.div>

          {/* CARD 2 */}

          <motion.div
            whileHover={{
              y: -12,
              scale: 1.03,
            }}
            className="group relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-8 transition-all duration-700 hover:border-cyan-400/30 hover:shadow-[0_25px_80px_rgba(6,182,212,0.18)]"
          >
            {/* HOVER */}

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/15 to-blue-500/10"></div>
            </div>

            {/* CONTENT */}

            <div className="relative z-10">
              <div className="text-5xl">📊</div>

              <h3 className="mt-8 text-2xl font-black">Progress Tracking</h3>

              <p className="mt-5 text-zinc-400 leading-[2]">
                Monitor solved problems, coding growth, submissions, and
                learning progress through realtime performance tracking.
              </p>
            </div>
          </motion.div>

          {/* CARD 3 */}

          <motion.div
            whileHover={{
              y: -12,
              scale: 1.03,
            }}
            className="group relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-8 transition-all duration-700 hover:border-pink-400/30 hover:shadow-[0_25px_80px_rgba(236,72,153,0.18)]"
          >
            {/* HOVER */}

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/15 to-violet-500/10"></div>
            </div>

            {/* CONTENT */}

            <div className="relative z-10">
              <div className="w-20 h-20 rounded-[26px] bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 flex items-center justify-center shadow-[0_0_45px_rgba(59,130,246,0.35)] text-4xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
                💻
              </div>

              <h3 className="mt-8 text-2xl font-black">
                Immersive Coding Interface
              </h3>

              <p className="mt-5 text-zinc-400 leading-[2]">
                Experience a futuristic interface with immersive animations,
                dynamic layouts, modern interactions, and premium developer
                workflows.
              </p>
            </div>
          </motion.div>
        </div>

        {/* BIG CTA */}

        <motion.div
          whileHover={{
            scale: 1.01,
          }}
          transition={{
            duration: 0.4,
          }}
          className="relative overflow-hidden mt-10 rounded-[40px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-12"
        >
          {/* BG */}

          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 via-blue-500/10 to-cyan-500/10"></div>

          {/* CONTENT */}

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            {/* LEFT */}

            <div className="max-w-3xl">
              <h3 className="text-5xl font-black leading-[1.1]">
                One Platform.
                <br />
                <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Unlimited Learning.
                </span>
              </h3>

              <p className="mt-7 text-zinc-400 text-[17px] leading-[2]">
                AlgoCore delivers a complete ecosystem for coding practice,
                AI-assisted learning, automated evaluation, video-based
                understanding, and immersive developer experiences.
              </p>
            </div>

            {/* BUTTON */}

            <button className="group relative overflow-hidden px-10 py-5 rounded-[24px] bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 font-semibold text-lg shadow-[0_0_55px_rgba(59,130,246,0.35)] hover:scale-105 transition-all duration-500">
              <span className="relative z-10 flex items-center gap-3">
                Explore Platform
                <div className="group-hover:translate-x-1 transition-all">
                  →
                </div>
              </span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}

      <section
        ref={aboutRef}
        id="about"
        className="relative max-w-7xl mx-auto px-6 py-36 overflow-hidden"
      >
        {/* BACKGROUND EFFECTS */}

        <div className="absolute top-[-10%] left-[-10%] w-[650px] h-[650px] bg-violet-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-[-10%] right-[-10%] w-[650px] h-[650px] bg-cyan-500/10 rounded-full blur-3xl"></div>

        {/* HEADER */}

        <div className="relative text-center mb-24">
          {/* BADGE */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            viewport={{
              once: true,
            }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-violet-500/20 bg-violet-500/10 backdrop-blur-xl"
          >
            <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse"></div>

            <span className="text-violet-300 text-sm tracking-[3px] uppercase font-semibold">
              About AlgoCore
            </span>
          </motion.div>

          {/* TITLE */}

          <motion.h2
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            viewport={{
              once: true,
            }}
            className="mt-10 text-5xl md:text-7xl font-black leading-[0.95] tracking-[-4px]"
          >
            Building The Future
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Of Coding Education
            </span>
          </motion.h2>

          {/* DESCRIPTION */}

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
            viewport={{
              once: true,
            }}
            className="mt-10 text-zinc-400 text-[18px] leading-[2] max-w-4xl mx-auto"
          >
            AlgoCore is a modern developer platform designed to transform the
            way developers learn Data Structures & Algorithms through realtime
            coding experiences, AI-powered guidance, immersive interfaces,
            intelligent evaluation systems, and structured learning workflows.
          </motion.p>
        </div>

        {/* MAIN GRID */}

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* LEFT SIDE */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{
              once: true,
            }}
            className="relative"
          >
            {/* GLOW */}

            <div className="absolute inset-0 bg-violet-500/10 blur-3xl rounded-full"></div>

            {/* CARD */}

            <div className="relative overflow-hidden rounded-[42px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-10">
              {/* BACKGROUND EFFECT */}

              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-blue-500/5 to-cyan-500/10"></div>

              {/* TOP */}

              <div className="relative z-10">
                <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-cyan-500/20 bg-cyan-500/10">
                  <span className="text-cyan-300 text-sm font-semibold tracking-[2px] uppercase">
                    Our Vision
                  </span>
                </div>

                {/* TITLE */}

                <h3 className="mt-8 text-4xl font-black leading-[1.1]">
                  A Platform Crafted
                  <br />
                  <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    For Modern Developers
                  </span>
                </h3>

                {/* TEXT */}

                <div className="mt-10 space-y-7 text-zinc-300 leading-[2] text-[16px]">
                  <p>
                    AlgoCore was built with the vision of creating a premium
                    coding ecosystem where developers can practice, experiment,
                    learn, and grow using modern developer-first experiences.
                  </p>

                  <p>
                    Instead of traditional coding platforms, AlgoCore focuses on
                    realtime interactions, intelligent assistance, immersive
                    interfaces, structured workflows, and performance-driven
                    learning systems.
                  </p>

                  <p>
                    The platform combines coding challenges, AI assistance,
                    video explanations, automated evaluations, realtime code
                    execution, and modern UI experiences into a single
                    integrated ecosystem.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{
              once: true,
            }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {[
              {
                title: "Realtime Coding",
                desc: "Practice coding with modern realtime execution workflows.",
                icon: "⚡",
              },

              {
                title: "Secure Workspace",
                desc: "Experience protected coding sessions with advanced platform security.",
                icon: "🛡️",
              },

              {
                title: "Developer Analytics",
                desc: "Track coding progress, submissions, performance, and learning insights.",
                icon: "📊",
              },
              {
                title: "Smart Evaluation",
                desc: "Automated testcase validation with instant code feedback.",
                icon: "🧠",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -12,
                  scale: 1.03,
                }}
                transition={{
                  duration: 0.4,
                }}
                className="group relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-8 hover:border-cyan-400/20 transition-all duration-700 hover:shadow-[0_25px_80px_rgba(6,182,212,0.18)]"
              >
                {/* BACKGROUND */}

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-blue-500/5 to-cyan-500/10"></div>

                  <div className="absolute -top-16 -right-16 w-[180px] h-[180px] rounded-full bg-violet-500/20 blur-3xl"></div>

                  <div className="absolute -bottom-16 -left-16 w-[180px] h-[180px] rounded-full bg-cyan-500/20 blur-3xl"></div>
                </div>

                {/* CONTENT */}

                <div className="relative z-10">
                  {/* ICON */}

                  <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 flex items-center justify-center text-3xl shadow-[0_0_40px_rgba(59,130,246,0.35)]">
                    {item.icon}
                  </div>

                  {/* TITLE */}

                  <h4 className="mt-7 text-2xl font-black text-white">
                    {item.title}
                  </h4>

                  {/* DESC */}

                  <p className="mt-5 text-zinc-400 leading-[1.9] text-[15px]">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* STATS */}

        <div className="grid md:grid-cols-4 gap-8 mt-24">
          {[
            {
              number: "100+",
              label: "Coding Problems",
            },

            {
              number: "24/7",
              label: "AI Assistance",
            },

            {
              number: "Realtime",
              label: "Code Execution",
            },

            {
              number: "Modern",
              label: "Developer Experience",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              transition={{
                duration: 0.4,
              }}
              className="group relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-10 text-center hover:border-cyan-400/20 transition-all duration-700 hover:shadow-[0_20px_70px_rgba(59,130,246,0.18)]"
            >
              {/* BG */}

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-cyan-500/10"></div>
              </div>

              {/* CONTENT */}

              <div className="relative z-10">
                <h3 className="text-5xl font-black bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {item.number}
                </h3>

                <p className="mt-4 text-zinc-400 text-lg">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="relative mt-20 overflow-hidden border-t border-white/5">
        {/* BACKGROUND */}

        <div className="absolute inset-0">
          {/* GLOW */}

          <div className="absolute top-[-20%] left-[-10%] w-[350px] h-[350px] bg-violet-500/10 rounded-full blur-3xl"></div>

          <div className="absolute bottom-[-20%] right-[-10%] w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-3xl"></div>

          {/* GRID */}

          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:55px_55px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-14">
          {/* TOP LINE */}

          <div className="h-[2px] w-full bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-500 rounded-full mb-14"></div>

          {/* CONTENT */}

          <div className="grid lg:grid-cols-4 gap-10">
            {/* BRAND */}

            <div>
              {/* LOGO */}

              <h2 className="text-4xl font-black tracking-[-2px]">
                <span className="text-white">Algo</span>

                <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Core
                </span>
              </h2>

              {/* DESC */}

              <p className="mt-5 text-zinc-400 text-[14px] leading-[1.9]">
                A modern developer platform focused on realtime coding,
                intelligent workflows, immersive learning, and developer-first
                experiences.
              </p>

              {/* SOCIALS */}

              <div className="flex items-center gap-4 mt-7">
                {["in", "𝕏", "▶"].map((item, index) => (
                  <button
                    key={index}
                    className="group relative overflow-hidden w-11 h-11 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl flex items-center justify-center text-sm text-zinc-300 hover:text-white hover:border-cyan-400/20 transition-all duration-500 hover:scale-110"
                  >
                    {/* BG */}

                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-br from-violet-500/20 to-cyan-500/20"></div>

                    <span className="relative z-10 font-semibold">{item}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* LINKS */}

            <div>
              <h3 className="text-xl font-black text-white">Navigation</h3>

              <div className="flex flex-col gap-4 mt-7">
                {["Home", "Features", "About"].map((item, index) => (
                  <button
                    key={index}
                    className="group flex items-center gap-3 text-zinc-400 hover:text-white transition-all duration-500 text-sm"
                  >
                    <div className="w-2 h-2 rounded-full bg-violet-400 opacity-60 group-hover:opacity-100"></div>

                    <span className="group-hover:translate-x-1 transition-all duration-300">
                      {item}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* PLATFORM */}

            <div>
              <h3 className="text-xl font-black text-white">Platform</h3>

              <div className="flex flex-col gap-4 mt-7">
                {[
                  "Realtime Coding",
                  "Smart Evaluation",
                  "Developer Analytics",
                  "Secure Workspace",
                ].map((item, index) => (
                  <button
                    key={index}
                    className="group flex items-center gap-3 text-zinc-400 hover:text-white transition-all duration-500 text-sm"
                  >
                    <div className="w-2 h-2 rounded-full bg-cyan-400 opacity-60 group-hover:opacity-100"></div>

                    <span className="group-hover:translate-x-1 transition-all duration-300">
                      {item}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT */}

            <div>
              <h3 className="text-xl font-black text-white">Stay Connected</h3>

              <p className="mt-5 text-zinc-400 leading-[1.9] text-[14px]">
                Explore modern coding workflows, advanced problem solving,
                realtime execution, and immersive learning experiences.
              </p>
            </div>
          </div>

          {/* DIVIDER */}

          <div className="mt-12 h-px bg-white/5"></div>

          {/* BOTTOM */}

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-6">
            <p className="text-zinc-500 text-sm">
              © 2026 AlgoCore. Crafted for developers and future engineers.
            </p>

            <div className="flex items-center gap-6">
              {["Privacy", "Terms", "Security"].map((item, index) => (
                <button
                  key={index}
                  className="text-zinc-500 hover:text-white text-sm transition-all duration-500"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* TERMINAL */

function TypingTerminal() {
  const terminalRef = useRef(null);

  const code = [
    "#include <iostream>",
    "#include <vector>",
    "#include <string>",
    "#include <unordered_map>",
    "#include <queue>",
    "#include <stack>",
    "#include <thread>",
    "#include <chrono>",
    "",
    "using namespace std;",
    "",
    "class AlgoCore {",
    "private:",
    "    vector<string> users;",
    "    unordered_map<string, int> solvedProblems;",
    "    queue<string> liveSubmissions;",
    "    stack<string> recentActivities;",
    "    bool serverOnline;",
    "    int totalProblems;",
    "",
    "public:",
    "    AlgoCore() {",
    "        serverOnline = true;",
    "        totalProblems = 350;",
    "",
    '        cout << "[SYSTEM] AlgoCore booted." << endl;',
    '        cout << "[SERVER] Realtime engine connected." << endl;',
    "    }",
    "",
    "    void registerUser(const string& name) {",
    "        users.push_back(name);",
    "        solvedProblems[name] = 0;",
    "",
    '        cout << "[NEW USER] "',
    "             << name",
    '             << " joined AlgoCore."',
    "             << endl;",
    "    }",
    "",
    "    void solveProblem(",
    "        const string& user,",
    "        const string& problem",
    "    ) {",
    "",
    "        if (!serverOnline) {",
    '            cout << "[ERROR] Server offline." << endl;',
    "            return;",
    "        }",
    "",
    "        liveSubmissions.push(problem);",
    "        solvedProblems[user]++;",
    "",
    "        recentActivities.push(",
    '            user + " solved " + problem',
    "        );",
    "",
    '        cout << "[SUBMISSION] "',
    "             << user",
    '             << " solved "',
    "             << problem",
    "             << endl;",
    "",
    "        this_thread::sleep_for(",
    "            chrono::milliseconds(120)",
    "        );",
    "    }",
    "",
    "    void processSubmissions() {",
    '        cout << "[JUDGE] Running hidden test cases..."',
    "             << endl;",
    "",
    "        while (!liveSubmissions.empty()) {",
    "",
    '            cout << "[ACCEPTED] "',
    "                 << liveSubmissions.front()",
    '                 << " passed all tests."',
    "                 << endl;",
    "",
    "            liveSubmissions.pop();",
    "        }",
    "    }",
    "",
    "    void showLeaderboard() {",
    '        cout << "\\n===== LEADERBOARD =====" << endl;',
    "",
    "        for (auto& user : solvedProblems) {",
    "            cout << user.first",
    '                 << " -> "',
    "                 << user.second",
    '                 << " problems solved"',
    "                 << endl;",
    "        }",
    "",
    '        cout << "=======================" << endl;',
    "    }",
    "",
    "    void deployUpdate() {",
    '        cout << "[DEPLOY] Preparing AlgoCore v2..."',
    "             << endl;",
    "",
    '        cout << "[DEPLOY] Scaling infrastructure..."',
    "             << endl;",
    "",
    '        cout << "[SUCCESS] Platform updated globally."',
    "             << endl;",
    "    }",
    "",
    "};",
    "",
    "int main() {",
    "",
    '    cout << "[INIT] Launching AlgoCore..."',
    "         << endl;",
    "",
    "    AlgoCore core;",
    "",
    '    core.registerUser("Aarav - Frontend");',
    '    core.registerUser("Sophia - Backend");',
    '    core.registerUser("Daniel - DSA Expert");',
    '    core.registerUser("Emma - UI Designer");',
    "",
    "    core.solveProblem(",
    '        "Aarav - Frontend",',
    '        "Two Sum"',
    "    );",
    "",
    "    core.solveProblem(",
    '        "Sophia - Backend",',
    '        "Binary Search"',
    "    );",
    "",
    "    core.solveProblem(",
    '        "Daniel - DSA Expert",',
    '        "Graph Traversal"',
    "    );",
    "",
    "    core.processSubmissions();",
    "",
    "    core.showLeaderboard();",
    "",
    "    core.deployUpdate();",
    "",
    '    cout << "[READY] Next challenge awaits."',
    "         << endl;",
    "",
    "    return 0;",
    "}",
  ];

  /*  FULL CODE STRING */

  const fullCode = code.join("\n");

  const [displayText, setDisplayText] = useState("");

  const [charIndex, setCharIndex] = useState(0);

  const [isDeleting, setIsDeleting] = useState(false);

  /*  TYPE + DELETE */

  useEffect(() => {
    let timeout;

    /* TYPING  */

    if (!isDeleting) {
      if (charIndex < fullCode.length) {
        timeout = setTimeout(() => {
          setDisplayText(fullCode.slice(0, charIndex + 1));

          setCharIndex((prev) => prev + 1);
        }, 75);
      } else {

      /* WAIT AFTER COMPLETE */
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    } else {

    /*DELETING */
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setDisplayText(fullCode.slice(0, charIndex - 1));

          setCharIndex((prev) => prev - 1);
        }, 85);
      } else {

      /* RESTART */
        timeout = setTimeout(() => {
          setIsDeleting(false);
        }, 500);
      }
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, fullCode]);

  /*VISIBLE LINES  */

  const visibleLines = displayText.split("\n");

  /* AUTO SCROLL */

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [visibleLines]);


  const getColor = (line) => {
    if (line.includes("#include")) {
      return "text-[#C084FC]";
    }

    if (line.includes("using namespace")) {
      return "text-[#F8FAFC]";
    }

    if (line.includes("class")) {
      return "text-[#38BDF8]";
    }

    if (line.includes("public") || line.includes("private")) {
      return "text-[#A78BFA]";
    }

    if (line.includes("void") || line.includes("int")) {
      return "text-[#38BDF8]";
    }

    if (
      line.includes("if") ||
      line.includes("else") ||
      line.includes("while")
    ) {
      return "text-[#4ADE80]";
    }

    if (line.includes("for")) {
      return "text-[#F472B6]";
    }

    if (line.includes("return")) {
      return "text-[#FACC15]";
    }

    if (line.includes("cout")) {
      return "text-[#00E5FF]";
    }

    if (
      line.includes("vector") ||
      line.includes("arr") ||
      line.includes("nums")
    ) {
      return "text-[#E2E8F0]";
    }

    return "text-[#E5E7EB]";
  };

  return (
    <div
      ref={terminalRef}
      className="h-[498px] overflow-hidden bg-[#050505] px-8 py-7"
      style={{
        scrollbarWidth: "none",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      <div className="space-y-[6px]">
        {visibleLines.map((line, index) => (
          <div
            key={index}
            className={`${getColor(
              line,
            )} flex items-start text-[17px] leading-[2]`}
          >
            {/* LINE NUMBER */}

            <span className="w-[48px] text-[#475569] text-[16px] select-none">
              {String(index + 1).padStart(2, "0")}
            </span>

            {/* CODE */}

            <span className="flex-1 whitespace-pre tracking-[0.15px]">
              {line}

              {index === visibleLines.length - 1 && (
                <motion.span
                  animate={{
                    opacity: [1, 0, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                  }}
                  className="inline-block w-[8px] h-[18px] bg-[#FACC15] ml-[3px] rounded-[2px] align-middle"
                />
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
    
  );


  
}

function FeatureCard({ title, desc, color }) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.03,
      }}
      transition={{
        duration: 0.3,
      }}
      className={`group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 transition-all duration-500 ${color}`}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-cyan-500/10"></div>
      </div>

      <div className="relative z-10">
        <h3 className="text-lg font-bold text-white">{title}</h3>

        <p className="mt-3 text-sm text-zinc-400 leading-7">{desc}</p>
      </div>
    </motion.div>
  );
}



export default LandingPage;
// Rajesh Yadav

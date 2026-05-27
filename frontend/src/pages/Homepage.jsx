import { useEffect, useState, useRef } from "react";
import { NavLink } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";

import { LogOut, Shield, ChevronRight } from "lucide-react";

import axiosClient from "../utils/axiosClient";
import { logoutUser } from "../authSlice";
import toast from "react-hot-toast";

function Homepage() {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  const [problems, setProblems] = useState([]);

  const [solvedProblems, setSolvedProblems] = useState([]);

  const problemsSectionRef = useRef(null);

  // const scrollToProblems = () => {
  //   problemsSectionRef.current?.scrollIntoView({
  //     ,
  //   });
  // };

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

const handleLogout = async () => {
  try {
    await dispatch(logoutUser());

    setSolvedProblems([]);

    toast.success("Logged out successfully");
  } catch (error) {
    toast.error("Logout failed");
  }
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

            <NavLink
              to="/"
              className="text-3xl font-black bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent"
            >
              AlgoCore
            </NavLink>
          </div>

          {/* RIGHT */}

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-2xl border border-white/10 bg-white/5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 flex items-center justify-center font-bold">
                {user?.firstName?.charAt(0)}
              </div>

              <div>
                <p className="font-medium">{user?.firstName}</p>

                <p className="text-xs text-zinc-500">Developer</p>
              </div>
            </div>

            {user?.role === "admin" && (
              <NavLink
                to="/admin"
                className="hidden md:flex items-center gap-2 px-5 py-2 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
              >
                <Shield size={16} />
                Admin
              </NavLink>
            )}

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-2 rounded-2xl bg-gradient-to-r from-red-500 to-pink-500 hover:scale-105 transition-all hover:cursor-pointer"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* PROBLEMS */}

      <section
        ref={problemsSectionRef}
        className="max-w-7xl mx-auto px-6 pb-24 pt-5"
      >
        <h2 className="text-5xl font-black mb-12">Problems</h2>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* TOTAL PROBLEMS */}

            <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-8 hover:border-violet-500/30 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-all"></div>

              <div className="relative z-10">
                <p className="text-sm uppercase tracking-[3px] text-violet-400 font-semibold">
                  Total Problems
                </p>

                <h3 className="mt-5 text-[54px] font-black bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                  {problems.length}+
                </h3>
              </div>
            </div>

            {/* SOLVED */}

            <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-8 hover:border-green-500/30 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-all"></div>

              <div className="relative z-10">
                <p className="text-sm uppercase tracking-[3px] text-green-400 font-semibold">
                  Solved Problems
                </p>

                <h3 className="mt-5 text-[54px] font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  {solvedProblems.length}+
                </h3>
              </div>
            </div>

            {/* LIVE JUDGE */}

            <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-8 hover:border-cyan-500/30 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-all"></div>

              <div className="relative z-10">
                <p className="text-sm uppercase tracking-[3px] text-cyan-400 font-semibold">
                  Live Judge
                </p>

                <h3 className="mt-5 text-[54px] font-black bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">
                  24/7
                </h3>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-5">
          {problems.map((problem, index) => {
            const solved = solvedProblems.some((sp) => sp._id === problem._id);

            return (
              <motion.div
                key={problem._id}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.03,
                }}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:border-violet-500/40 hover:shadow-[0_25px_80px_rgba(139,92,246,0.18)]"
              >
                {/* HOVER BACKGROUND */}

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                  {/* GRADIENT */}

                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-blue-500/5 to-cyan-500/10"></div>

                  {/* TOP GLOW */}

                  <div className="absolute -top-16 -right-16 w-[220px] h-[220px] rounded-full bg-violet-500/20 blur-3xl"></div>

                  {/* BOTTOM GLOW */}

                  <div className="absolute -bottom-16 -left-16 w-[220px] h-[220px] rounded-full bg-cyan-500/20 blur-3xl"></div>
                </div>

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex items-start gap-5">
                    {/* SERIAL NUMBER */}

                    <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 flex items-center justify-center text-xl font-black shadow-[0_0_30px_rgba(59,130,246,0.35)]">
                      {index + 1}
                    </div>

                    {/* CONTENT */}

                    <div>
                      <NavLink
                        to={`/problem/${problem._id}`}
                        state={{
                          problemNumber: index + 1,
                        }}
                        className="text-2xl font-bold text-white transition-all duration-500 group-hover:text-cyan-300"
                      >
                        {problem.title}
                      </NavLink>

                      <div className="flex flex-wrap gap-3 mt-4 transition-all duration-500 group-hover:translate-x-1">
                        <span
                          className={`px-4 py-2 rounded-full text-sm border ${getDifficultyStyle(
                            problem.difficulty,
                          )}`}
                        >
                          {problem.difficulty}
                        </span>

                        <span className="px-4 py-2 rounded-full text-sm border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                          {problem.tags}
                        </span>

                        {solved && (
                          <span className="px-4 py-2 rounded-full text-sm border border-green-500/20 bg-green-500/10 text-green-400">
                            ✓ Solved
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <NavLink
                    to={`/problem/${problem._id}`}
                    state={{
                      problemNumber: index + 1,
                    }}
                    className="inline-flex items-center gap-3 px-7 py-3 rounded-2xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 font-semibold transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_0_40px_rgba(59,130,246,0.35)]"
                  >
                    Solve
                    <ChevronRight size={18} />
                  </NavLink>
                </div>
              </motion.div>
            );
          })}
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

/*  TERMINAL  */

const getDifficultyStyle = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case "easy":
      return "border-green-500/20 bg-green-500/10 text-green-400";

    case "medium":
      return "border-yellow-500/20 bg-yellow-500/10 text-yellow-400";

    case "hard":
      return "border-red-500/20 bg-red-500/10 text-red-400";

    default:
      return "border-zinc-500/20 bg-zinc-500/10 text-zinc-300";
  }
};

export default Homepage;
// Rajesh Yadav

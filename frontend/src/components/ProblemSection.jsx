import { NavLink } from "react-router";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

function ProblemsSection({ problems, solvedProblems, problemsSectionRef }) {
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

  return (
    <section ref={problemsSectionRef} className="max-w-7xl mx-auto px-6 pb-24">
      {/* TOP */}

      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
        <div>
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 mb-5">
            <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse"></div>

            <span className="text-violet-300 text-sm font-medium">
              Curated Coding Challenges
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black leading-tight">
            <span className="text-white">Explore</span>

            <br />

            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Problems.
            </span>
          </h2>
        </div>

        <div className="max-w-md">
          <p className="text-zinc-400 leading-relaxed text-[15px]">
            Strengthen your problem-solving skills with curated coding
            challenges.
          </p>
        </div>
      </div>

      {/* LIST */}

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
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.03,
              }}
              className="group rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 hover:border-violet-500/30 transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                {/* LEFT */}

                <div className="flex-1">
                  <NavLink
                    to={`/problem/${problem._id}`}
                    className="text-2xl font-bold text-white group-hover:text-violet-400 transition"
                  >
                    {problem.title}
                  </NavLink>

                  <div className="flex flex-wrap gap-3 mt-5">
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

                {/* BUTTON */}

                <NavLink
                  to={`/problem/${problem._id}`}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 font-semibold hover:scale-105 transition-all shadow-xl shadow-violet-500/20"
                >
                  Solve Problem
                  <ChevronRight size={20} />
                </NavLink>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
export default ProblemsSection
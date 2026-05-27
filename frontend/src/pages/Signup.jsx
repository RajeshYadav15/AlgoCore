import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, NavLink } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

import { registerUser } from "../authSlice";

const signupSchema = z.object({
  firstName: z.string().min(3, "Minimum character should be 3"),
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is too weak"),
});

function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const { isAuthenticated, loading } = useSelector((state) => state.auth);


// const rotatingTexts = [
//   "Powered By Intelligence.",
//   "Built For Developers.",
//   "Designed For Problem Solvers.",
//   "Optimized For Growth.",
//   "Driven By Innovation.",
// ];
const rotatingTexts = [
  "Code Smarter.",
  "Solve Faster.",
  "Think Bigger.",
  "Build Better.",
  // "Stay Ahead.",
];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % rotatingTexts.length);
    }, 4800);

    return () => clearInterval(interval);
  }, []);

 const onSubmit = async (data) => {
   try {
     const resultAction = await dispatch(registerUser(data));

     if (registerUser.fulfilled.match(resultAction)) {
       toast.success("Account created successfully");

       navigate("/");
     } else {
       toast.error(resultAction.payload || "Signup failed");
     }
   } catch (error) {
     toast.error("Something went wrong");
   }
 };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 overflow-hidden relative bg-[#060816]">
      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 overflow-hidden -z-10">
        {/* GRID */}

        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:70px_70px]" />

        {/* GLOW */}

        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
          }}
          className="absolute top-[-150px] left-[-120px] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
          }}
          className="absolute bottom-[-150px] right-[-120px] w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-16 items-center">
        {/* ================= LEFT SIDE ================= */}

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
          {/* BADGE */}

          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 backdrop-blur-xl px-5 py-3 rounded-full w-fit mb-8">
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>

              <div className="absolute inset-0 rounded-full bg-green-400 animate-ping"></div>
            </div>

            <span className="text-sm text-zinc-300">
              Real-Time Coding Platform
            </span>
          </div>

          {/* HEADING */}

          <h1 className="text-7xl font-black leading-[0.95] tracking-tight">
            <span className="text-white">The Future</span>

            <br />

            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Of Coding.
            </span>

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

          <p className="mt-8 text-lg text-zinc-400 max-w-xl leading-relaxed">
            Practice coding, solve problems, and prepare for top tech companies
            with a premium coding experience.
          </p>

          {/* FEATURE CARDS */}

          <div className="grid grid-cols-2 gap-5 mt-12">
            <FeatureCard
              title="⚡ Fast Execution"
              desc="Run code instantly."
              color="hover:border-cyan-500/40"
            />

            <FeatureCard
              title="🔐 Secure Auth"
              desc="Protected login system."
              color="hover:border-indigo-500/40"
            />

            <FeatureCard
              title="🌍 Multi Language"
              desc="Supports many languages."
              color="hover:border-purple-500/40"
            />

            <FeatureCard
              title="🚀 Modern UI"
              desc="Premium user experience."
              color="hover:border-pink-500/40"
            />
          </div>
        </motion.div>

        {/* ================= RIGHT SIDE ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          className="relative"
        >
          {/* GLOW BORDER */}

          <motion.div
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-indigo-500 via-cyan-500 to-purple-500 blur-sm"
          />

          {/* CARD */}

          <div className="relative backdrop-blur-3xl bg-[#0F172A]/80 border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden">
            {/* GRID */}

            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:40px_40px]" />

            {/* HEADING */}

            <div className="mb-8 text-center relative z-10">
              <h1 className="text-5xl font-black bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                AlgoCore
              </h1>

              <p className="text-zinc-400 mt-3">Create your account</p>
            </div>

            {/* FORM */}

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5 relative z-10"
            >
              {/* NAME */}

              <div>
                <label className="text-sm text-zinc-300 block mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="John Doe"
                  className={`w-full h-13 rounded-2xl bg-white/5 border px-5 text-white placeholder:text-zinc-500 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white/10 ${
                    errors.firstName ? "border-red-500" : "border-white/10"
                  }`}
                  {...register("firstName")}
                />

                {errors.firstName && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              {/* EMAIL */}

              <div>
                <label className="text-sm text-zinc-300 block mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="john@example.com"
                  className={`w-full h-13 rounded-2xl bg-white/5 border px-5 text-white placeholder:text-zinc-500 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white/10 ${
                    errors.emailId ? "border-red-500" : "border-white/10"
                  }`}
                  {...register("emailId")}
                />

                {errors.emailId && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.emailId.message}
                  </p>
                )}
              </div>

              {/* PASSWORD */}

              <div>
                <label className="text-sm text-zinc-300 block mb-2">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className={`w-full h-13 rounded-2xl bg-white/5 border px-5 pr-14 text-white placeholder:text-zinc-500 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white/10 ${
                      errors.password ? "border-red-500" : "border-white/10"
                    }`}
                    {...register("password")}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition"
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>

                {errors.password && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* BUTTON */}

              <motion.button
                whileHover={{
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                type="submit"
                disabled={loading}
                className="w-full h-13 rounded-2xl font-semibold text-white bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 shadow-lg shadow-indigo-500/20 hover:cursor-pointer"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-3">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Creating...
                  </div>
                ) : (
                  "Create Account"
                )}
              </motion.button>
            </form>

            {/* FOOTER */}

            <div className="mt-8 text-center relative z-10">
              <span className="text-zinc-400 text-sm">
                Already have an account?{" "}
              </span>

              <NavLink
                to="/login"
                className="text-indigo-400 hover:text-indigo-300 font-medium transition"
              >
                Login
              </NavLink>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function FeatureCard({ title, desc, color }) {
  return (
    <motion.div
      whileHover={{
        y: -5,
      }}
      className={`bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-5 transition-all duration-300 ${color}`}
    >
      <h3 className="font-semibold text-white mb-2">{title}</h3>

      <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export default Signup;

import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "react-hot-toast";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Homepage from "./pages/Homepage";
import ProblemPage from "./pages/ProblemPage";
import LandingPage from "./pages/LandingPage";

import AdminPanel from "./components/AdminPanel";
import AdminDelete from "./components/AdminDelete";
import AdminUpload from "./components/AdminUpload";
import AdminVideo from "./components/AdminVideo";
import AdminUpdate from "./components/AdminUpdate";

import Admin from "./pages/Admin";

import { checkAuth } from "./authSlice";

function App() {
  const dispatch = useDispatch();

  const { isAuthenticated, user, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);


  if (loading) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-[#09090B] flex items-center justify-center">
        <div className="absolute inset-0">
          <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-indigo-500/20 rounded-full blur-3xl animate-pulse"></div>

          <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>

          <div className="absolute top-[40%] left-[45%] w-[250px] h-[250px] bg-purple-500/10 rounded-full blur-3xl animate-bounce"></div>

          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "45px 45px",
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-5">
          <span className="loading loading-spinner loading-lg text-primary scale-150"></span>

          <div className="text-center">
            <h1 className="text-4xl font-black bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              AlgoCore
            </h1>

            <p className="text-zinc-400 mt-2 tracking-wide text-sm">
              Initializing Platform...
            </p>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="relative min-h-screen overflow-hidden bg-[#09090B] text-white">
      {/* BACKGROUND */}

      <div className="fixed inset-0 -z-10 overflow-hidden bg-[#09090B]">
        {/* ORB 1 */}

        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[-150px] left-[-120px] w-[450px] h-[450px] bg-indigo-500/20 rounded-full blur-3xl"
        />

        {/* ORB 2 */}

        <motion.div
          animate={{
            x: [0, -30, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-150px] right-[-120px] w-[450px] h-[450px] bg-cyan-500/20 rounded-full blur-3xl"
        />

        {/* ORB 3 */}

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[35%] left-[40%] w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-3xl"
        />

        {/* CENTER GLOW */}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.12),transparent_45%)]"></div>

        {/* GRID */}

        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
            `,
            backgroundSize: "45px 45px",
          }}
        />

        {/* FLOATING DOTS */}

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-[20%] left-[15%] w-1 h-1 bg-white rounded-full opacity-30 animate-ping"></div>

          <div className="absolute top-[70%] left-[80%] w-1 h-1 bg-cyan-400 rounded-full opacity-40 animate-pulse"></div>

          <div className="absolute top-[50%] left-[60%] w-1 h-1 bg-indigo-400 rounded-full opacity-30 animate-ping"></div>

          <div className="absolute top-[35%] left-[75%] w-1 h-1 bg-purple-400 rounded-full opacity-30 animate-pulse"></div>
        </div>
      </div>

      {/* ROUTES */}

      <AnimatePresence mode="wait">
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.35,
          }}
        >
          <Routes>
            {/* HOME */}

            <Route
              path="/"
              element={isAuthenticated ? <Homepage /> : <LandingPage />}
            />
            {/* LOGIN */}

            <Route
              path="/login"
              element={isAuthenticated ? <Navigate to="/" /> : <Login />}
            />

            {/* SIGNUP */}

            <Route
              path="/signup"
              element={isAuthenticated ? <Navigate to="/" /> : <Signup />}
            />

            {/* ADMIN */}

            <Route
              path="/admin"
              element={
                isAuthenticated && user?.role === "admin" ? (
                  <Admin />
                ) : (
                  <Navigate to="/" />
                )
              }
            />

            {/* CREATE */}

            <Route
              path="/admin/create"
              element={
                isAuthenticated && user?.role === "admin" ? (
                  <AdminPanel />
                ) : (
                  <Navigate to="/" />
                )
              }
            />

            {/* DELETE */}

            <Route
              path="/admin/delete"
              element={
                isAuthenticated && user?.role === "admin" ? (
                  <AdminDelete />
                ) : (
                  <Navigate to="/" />
                )
              }
            />

            {/* VIDEO */}

            <Route
              path="/admin/video"
              element={
                isAuthenticated && user?.role === "admin" ? (
                  <AdminVideo />
                ) : (
                  <Navigate to="/" />
                )
              }
            />

            {/* UPLOAD */}

            <Route
              path="/admin/upload/:problemId"
              element={
                isAuthenticated && user?.role === "admin" ? (
                  <AdminUpload />
                ) : (
                  <Navigate to="/" />
                )
              }
            />

            {/* UPDATE */}

            <Route
              path="/admin/update"
              element={
                isAuthenticated && user?.role === "admin" ? (
                  <AdminUpdate />
                ) : (
                  <Navigate to="/" />
                )
              }
            />

            {/* PROBLEM */}

            <Route
              path="/problem/:problemId"
              element={isAuthenticated ? <ProblemPage /> : <Navigate to="/" />}
            />
          </Routes>
        </motion.div>
      </AnimatePresence>

      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={12}
        containerStyle={{
          top: 20,
          right: 20,
        }}
        toastOptions={{
          duration: 3500,

          style: {
            background:
              "linear-gradient(to right, rgb(139 92 246), rgb(59 130 246), rgb(6 182 212))",

            color: "#ffffff",

            border: "1px solid rgba(255,255,255,0.12)",

            borderRadius: "20px",

            padding: "18px 22px",

            minWidth: "360px",

            fontSize: "15px",

            fontWeight: "600",

            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",

            boxShadow: "0 0 40px rgba(99,102,241,0.4)",

            overflow: "hidden",
          },

          success: {
            iconTheme: {
              primary: "#ffffff",
              secondary: "#3B82F6",
            },
          },

          error: {
            iconTheme: {
              primary: "#ffffff",
              secondary: "#EF4444",
            },

            style: {
              background:
                "linear-gradient(to right, rgb(239 68 68), rgb(244 63 94))",
            },
          },
        }}
      />
    </div>
  );
}

export default App;

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import Editor from "@monaco-editor/react";
import { useParams, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  Play,
  Send,
  BrainCircuit,
  FileCode2,
  History,
  Sparkles,
  Terminal,
  CheckCircle2,
  Clock3,
} from "lucide-react";

import axiosClient from "../utils/axiosClient";
import SubmissionHistory from "../components/SubmissionHistory";
import ChatAi from "../components/ChatAi";
import Editorial from "../components/Editorial";

const langMap = {
  cpp: "C++",
  java: "Java",
  javascript: "JavaScript",
};

const ProblemPage = () => {
  const [problem, setProblem] = useState(null);

  const [selectedLanguage, setSelectedLanguage] = useState("javascript");

  const [code, setCode] = useState("");

 const [loading, setLoading] = useState(false);

 const [running, setRunning] = useState(false);

  const [submitting, setSubmitting] = useState(false); 
  const [runResult, setRunResult] = useState(null);

  const [submitResult, setSubmitResult] = useState(null);

  const [activeLeftTab, setActiveLeftTab] = useState("description");

  const [activeRightTab, setActiveRightTab] = useState("code");

  const [leftWidth, setLeftWidth] = useState(42);

  const isDragging = useRef(false);

  const editorRef = useRef(null);

  let { problemId } = useParams();

  const location = useLocation();

  const problemNumber = location.state?.problemNumber || 1;

  const { handleSubmit } = useForm();

  /* FETCH PROBLEM */

  useEffect(() => {
    const fetchProblem = async () => {
      setLoading(true);

      try {
        const response = await axiosClient.get(
          `/problem/problemById/${problemId}`,
        );

        const initialCode =
          response.data.startCode.find(
            (sc) => sc.language === langMap[selectedLanguage],
          )?.initialCode || "";

        setProblem(response.data);

        setCode(initialCode);

        setLoading(false);
      } catch (error) {
        console.error(error);

        setLoading(false);
      }
    };

    fetchProblem();
  }, [problemId]);

  /* RESIZE */

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging.current) return;

      const newWidth = (e.clientX / window.innerWidth) * 100;

      if (newWidth > 28 && newWidth < 70) {
        setLeftWidth(newWidth);
      }
    };

    const stopDragging = () => {
      isDragging.current = false;

      document.body.style.cursor = "default";
    };

    window.addEventListener("mousemove", handleMouseMove);

    window.addEventListener("mouseup", stopDragging);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);

      window.removeEventListener("mouseup", stopDragging);
    };
  }, []);

  /* LANGUAGE */

  useEffect(() => {
    if (problem) {
      const initialCode =
        problem.startCode.find(
          (sc) => sc.language === langMap[selectedLanguage],
        )?.initialCode || "";

      setCode(initialCode);
    }
  }, [selectedLanguage, problem]);

  const handleEditorChange = (value) => {
    setCode(value || "");
  };

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
  };

  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
  };

 const handleRun = async () => {
   setRunning(true);

   setRunResult(null);

   try {
     const response = await axiosClient.post(`/submission/run/${problemId}`, {
       code,
       language: selectedLanguage,
     });

     setRunResult(response.data);

     setActiveRightTab("testcase");
   } catch (error) {
     console.error(error);
   } finally {
     setRunning(false);
   }
 };

  /* SUBMIT */

 const handleSubmitCode = async () => {
   setSubmitting(true);

   setSubmitResult(null);

   try {
     const response = await axiosClient.post(
       `/submission/submit/${problemId}`,
       {
         code,
         language: selectedLanguage,
       },
     );

     setSubmitResult(response.data);

     setActiveRightTab("result");
   } catch (error) {
     console.error(error);
   } finally {
     setSubmitting(false);
   }
 };

  const getLanguageForMonaco = (lang) => {
    switch (lang) {
      case "javascript":
        return "javascript";

      case "java":
        return "java";

      case "cpp":
        return "cpp";

      default:
        return "javascript";
    }
  };

  if (loading && !problem) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="w-20 h-20 rounded-full border-[4px] border-cyan-500/10 border-t-cyan-400 animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-[#020617] text-white flex">
      {/* LEFT PANEL */}

      <motion.div
        style={{
          width: `${leftWidth}%`,
        }}
        className="flex flex-col border-r border-white/10 bg-[#0A0F1D]"
      >
        {/* HEADER */}

        <div className="px-5 py-5 border-b border-white/10 bg-[#0D1322]">
          <div className="flex items-start gap-4">
            {/* NUMBER */}

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 flex items-center justify-center text-sm font-black shadow-lg">
              {problemNumber}
            </div>

            {/* TITLE */}

            <div className="flex-1">
              <h1 className="text-2xl font-bold leading-tight">
                {problem?.title}
              </h1>

              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span
                  className={`px-3 py-1 rounded-xl text-xs border ${getDifficultyStyle(
                    problem?.difficulty,
                  )}`}
                >
                  {problem?.difficulty}
                </span>

                <span className="px-3 py-1 rounded-xl text-xs border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                  {problem?.tags}
                </span>

                <span className="px-3 py-1 rounded-xl text-xs border border-violet-500/20 bg-violet-500/10 text-violet-300 flex items-center gap-1">
                  <BrainCircuit size={12} />
                  AI
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* TABS */}

        <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2 overflow-x-auto bg-[#0B1220]">
          {[
            {
              key: "description",
              label: "Description",
              icon: FileCode2,
            },

            {
              key: "editorial",
              label: "Editorial",
              icon: Sparkles,
            },

            {
              key: "solutions",
              label: "Solutions",
              icon: Terminal,
            },

            {
              key: "submissions",
              label: "History",
              icon: History,
            },

            {
              key: "chatAI",
              label: "AI Chat",
              icon: BrainCircuit,
            },
          ].map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.key}
                onClick={() => setActiveLeftTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                  activeLeftTab === tab.key
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                } hover:cursor-pointer`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* CONTENT */}

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <AnimatePresence mode="wait">
            {/* DESCRIPTION */}

            {activeLeftTab === "description" && (
              <motion.div
                key="description"
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                }}
                className="space-y-5"
              >
                {/* DESCRIPTION */}

                <div className="rounded-2xl border border-white/10 bg-[#111827] p-5">
                  <h2 className="text-lg font-semibold mb-5">
                    Problem Description
                  </h2>

                  <div className="text-zinc-300 whitespace-pre-wrap leading-7 text-[14px]">
                    {problem?.description}
                  </div>
                </div>

                {/* EXAMPLES */}

                {problem?.visibleTestCases?.map((example, index) => (
                  <motion.div
                    key={index}
                    whileHover={{
                      y: -3,
                    }}
                    className="rounded-2xl border border-white/10 bg-[#111827] p-5 transition-all"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </div>

                      <h3 className="text-sm font-semibold">
                        Example {index + 1}
                      </h3>
                    </div>

                    <div className="space-y-3">
                      <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                        <p className="text-cyan-400 text-xs mb-2">Input</p>

                        <code className="text-zinc-300 text-[13px]">
                          {example.input}
                        </code>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                        <p className="text-green-400 text-xs mb-2">Output</p>

                        <code className="text-zinc-300 text-[13px]">
                          {example.output}
                        </code>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                        <p className="text-yellow-400 text-xs mb-2">
                          Explanation
                        </p>

                        <p className="text-zinc-300 text-[13px]">
                          {example.explanation}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* EDITORIAL */}

            {activeLeftTab === "editorial" && (
              <Editorial
                secureUrl={problem?.secureUrl}
                thumbnailUrl={problem?.thumbnailUrl}
                duration={problem?.duration}
              />
            )}

            {/* SOLUTIONS */}

            {activeLeftTab === "solutions" && (
              <motion.div
                key="solutions"
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                }}
                className="space-y-5"
              >
                {problem?.referenceSolution?.map((solution, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-white/10 bg-[#111827] overflow-hidden"
                  >
                    {/* HEADER */}

                    <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold">
                            {solution.language}
                          </h3>

                          <p className="text-xs text-zinc-500 mt-1">
                            Reference Solution
                          </p>
                        </div>
                      </div>

                      <span className="px-3 py-1 rounded-lg text-xs bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
                        Solution
                      </span>
                    </div>

                    {/* CODE */}

                    <pre className="overflow-x-auto p-5 text-[13px] leading-7 text-zinc-300 bg-[#0B1220]">
                      <code>{solution.completeCode}</code>
                    </pre>
                  </div>
                ))}
              </motion.div>
            )}

            {/* HISTORY */}

            {activeLeftTab === "submissions" && (
              <SubmissionHistory problemId={problemId} />
            )}

            {/* AI */}

            {activeLeftTab === "chatAI" && <ChatAi problem={problem} />}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* RESIZER */}

      <div
        onMouseDown={() => {
          isDragging.current = true;

          document.body.style.cursor = "col-resize";
        }}
        className="w-[4px] cursor-col-resize bg-white/5 hover:bg-cyan-500/40 transition-all"
      />

      {/* RIGHT PANEL */}

      <div
        style={{
          width: `${100 - leftWidth}%`,
        }}
        className="flex flex-col bg-[#0B1120]"
      >
        {/* TOPBAR */}

        <div className="h-[62px] px-5 border-b border-white/10 bg-[#111827] flex items-center justify-between">
          {/* FILE */}

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>

              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>

              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>

            <div className="px-3 py-1.5 rounded-lg border border-white/10 bg-[#0B1220] text-xs text-zinc-300">
              {selectedLanguage === "cpp"
                ? "main.cpp"
                : selectedLanguage === "java"
                  ? "Main.java"
                  : "index.js"}
            </div>
          </div>

          {/* LANGUAGES */}

          <div className="flex items-center gap-2">
            {["javascript", "java", "cpp"].map((lang) => (
              <button
                key={lang}
                onClick={() => handleLanguageChange(lang)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedLanguage === lang
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                } hover:cursor-pointer`}
              >
                {lang === "cpp"
                  ? "C++"
                  : lang === "javascript"
                    ? "JavaScript"
                    : "Java"}
              </button>
            ))}
          </div>
        </div>

        {/* EDITOR */}

        <div className="flex-1 overflow-hidden">
          <Editor
            height="100%"
            language={getLanguageForMonaco(selectedLanguage)}
            value={code}
            onChange={handleEditorChange}
            onMount={handleEditorDidMount}
            theme="vs-dark"
            options={{
              fontSize: 18,

              minimap: {
                enabled: false,
              },

              smoothScrolling: true,

              automaticLayout: true,

              scrollBeyondLastLine: false,

              wordWrap: "on",

              mouseWheelZoom: true,

              tabSize: 2,

              fontFamily: "'Consolas', 'Courier New', monospace",

              fontLigatures: true,

              lineHeight: 24,
            }}
          />
        </div>

        {/* BOTTOM PANEL */}

        <div className="border-t border-white/10 bg-[#111827]">
          {/* HEADER */}

          <div className="h-[50px] px-4 border-b border-white/10 flex items-center justify-between">
            {/* TABS */}

            <div className="flex items-center gap-2">
              {["code", "testcase", "result"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveRightTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    activeRightTab === tab
                      ? "bg-white text-black"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                  } hover:cursor-pointer`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* ACTIONS */}

            <div className="flex items-center gap-3">
              <button
                onClick={handleRun}
                disabled={running || submitting}
                className="px-4 py-2 rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed hover:cursor-pointer"
              >
                <span className="flex items-center gap-2 text-xs font-medium">
                  {running ? (
                    <>
                      <span className="w-4 h-4 border-2 border-cyan-300/30 border-t-cyan-300 rounded-full animate-spin"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Play size={14} />
                      Run
                    </>
                  )}
                </span>
              </button>

              <button
                onClick={handleSubmitCode}
                disabled={running || submitting}
                className="px-5 py-2 rounded-xl bg-white text-black hover:opacity-90 transition-all disabled:opacity-60 disabled:cursor-not-allowed hover:cursor-pointer"
              >
                <span className="flex items-center gap-2 text-xs font-semibold">
                  {submitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit
                      <Send size={14} />
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* OUTPUT */}

          <div className="h-[180px] overflow-y-auto bg-[#0B1220] p-4">
            {/* CODE */}

            {activeRightTab === "code" && (
              <div className="h-full flex items-center justify-center text-zinc-500 text-sm">
                <div className="flex items-center gap-2">
                  <Clock3 size={15} />
                  Ready to code
                </div>
              </div>
            )}

            {/* TESTCASE */}

            {activeRightTab === "testcase" && (
              <>
                {runResult?.testCases?.length > 0 ? (
                  <div className="space-y-3">
                    {runResult.testCases.map((testcase, index) => {
                      const passed =
                        testcase.status?.description === "Accepted";

                      return (
                        <div
                          key={index}
                          className={`rounded-2xl border p-4 ${
                            passed
                              ? "border-green-500/20 bg-green-500/5"
                              : "border-red-500/20 bg-red-500/5"
                          }`}
                        >
                          {/* HEADER */}

                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold ${
                                  passed
                                    ? "bg-green-500 text-black"
                                    : "bg-red-500 text-white"
                                }`}
                              >
                                {index + 1}
                              </div>

                              <h3 className="text-xs font-semibold">
                                Testcase {index + 1}
                              </h3>
                            </div>

                            <div
                              className={`text-[11px] font-medium ${
                                passed ? "text-green-400" : "text-red-400"
                              }`}
                            >
                              {testcase.status?.description}
                            </div>
                          </div>

                          {/* DATA */}

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                              <p className="text-cyan-400 text-[11px] mb-2">
                                Input
                              </p>

                              <code className="text-[11px] text-zinc-300 whitespace-pre-wrap">
                                {testcase.stdin}
                              </code>
                            </div>

                            <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                              <p className="text-green-400 text-[11px] mb-2">
                                Expected
                              </p>

                              <code className="text-[11px] text-zinc-300 whitespace-pre-wrap">
                                {testcase.expected_output}
                              </code>
                            </div>

                            <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                              <p className="text-yellow-400 text-[11px] mb-2">
                                Output
                              </p>

                              <code className="text-[11px] text-zinc-300 whitespace-pre-wrap">
                                {testcase.stdout}
                              </code>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-zinc-500 text-sm">
                    Run your code to view testcase results
                  </div>
                )}
              </>
            )}

            {/* RESULT */}

            {activeRightTab === "result" && (
              <>
                {submitResult ? (
                  <div
                    className={`rounded-2xl border p-4 ${
                      submitResult.accepted
                        ? "border-green-500/20 bg-green-500/5"
                        : "border-red-500/20 bg-red-500/5"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      {/* LEFT */}

                      <div className="flex items-center gap-4">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                            submitResult.accepted
                              ? "bg-green-500/15"
                              : "bg-red-500/15"
                          }`}
                        >
                          <CheckCircle2
                            size={22}
                            className={
                              submitResult.accepted
                                ? "text-green-400"
                                : "text-red-400"
                            }
                          />
                        </div>

                        <div>
                          <h3 className="text-base font-semibold">
                            {submitResult.status}
                          </h3>

                          <p className="text-xs text-zinc-500 mt-1">
                            Submission Result
                          </p>
                        </div>
                      </div>

                      {/* RIGHT */}

                      <div className="flex items-center gap-6">
                        <div>
                          <p className="text-[11px] text-zinc-500">Runtime</p>

                          <p className="text-xs font-semibold text-cyan-300">
                            {submitResult.runtime || 0} ms
                          </p>
                        </div>

                        <div>
                          <p className="text-[11px] text-zinc-500">Memory</p>

                          <p className="text-xs font-semibold text-violet-300">
                            {submitResult.memory || 0} KB
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-zinc-500 text-sm">
                    Submit your solution for evaluation
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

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

export default ProblemPage;

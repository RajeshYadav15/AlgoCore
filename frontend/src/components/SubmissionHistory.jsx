import { useEffect, useState } from "react";

import {
  CheckCircle2,
  XCircle,
  Clock3,
  Eye,
  Code2,
  Cpu,
  MemoryStick,
  Terminal,
} from "lucide-react";

import axiosClient from "../utils/axiosClient";

const SubmissionHistory = ({ problemId }) => {
  const [submissions, setSubmissions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const [selectedSubmission, setSelectedSubmission] = useState(null);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        setLoading(true);

        const response = await axiosClient.get(
          `/problem/submittedProblem/${problemId}`,
        );

        const safeData = Array.isArray(response.data) ? response.data : [];

        setSubmissions(safeData);

        setError(null);
      } catch (err) {
        console.error(err);

        setSubmissions([]);

        setError(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, [problemId]);

  const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return {
          bg: "bg-emerald-500/15",
          text: "text-emerald-400",
          border: "border-emerald-500/30",
          icon: <CheckCircle2 size={15} />,
        };

      case "wrong":
        return {
          bg: "bg-red-500/15",
          text: "text-red-400",
          border: "border-red-500/30",
          icon: <XCircle size={15} />,
        };

      case "error":
        return {
          bg: "bg-yellow-500/15",
          text: "text-yellow-400",
          border: "border-yellow-500/30",
          icon: <Terminal size={15} />,
        };

      default:
        return {
          bg: "bg-cyan-500/15",
          text: "text-cyan-400",
          border: "border-cyan-500/30",
          icon: <Clock3 size={15} />,
        };
    }
  };

  const formatMemory = (memory) => {
    if (!memory) return "0 KB";

    if (memory < 1024) return `${memory} KB`;

    return `${(memory / 1024).toFixed(2)} MB`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  /*LOADING  */

  if (loading) {
    return (
      <div className="w-full h-[420px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-5">
          <span className="loading loading-spinner loading-lg text-cyan-400"></span>

          <p className="text-zinc-400 text-sm">Loading submission history...</p>
        </div>
      </div>
    );
  }

  /*  MAIN  */

  return (
    <div className="w-full h-full bg-[#020817] rounded-2xl border border-white/10 overflow-hidden">
      {/* Header */}

      <div className="px-6 py-5 border-b border-white/10 bg-gradient-to-r from-violet-500/5 via-transparent to-cyan-500/5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Submission History</h2>

            <p className="text-sm text-zinc-400 mt-1">
              Track all your submissions for this problem
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border border-cyan-500/20 bg-cyan-500/10">
            <Code2 size={16} className="text-cyan-400" />

            <span className="text-cyan-300 text-sm font-medium">
              {submissions.length} Submissions
            </span>
          </div>
        </div>
      </div>

      {/* Empty State */}

      {!Array.isArray(submissions) || submissions.length === 0 ? (
        <div className="h-[420px] flex items-center justify-center px-6">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-white/10 flex items-center justify-center mb-6">
              <Terminal size={36} className="text-cyan-400" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-3">
              No Submission History
            </h3>

            <p className="text-zinc-400 leading-7">
              You haven't submitted any solution for this problem yet. Run your
              code and submit a solution to see your history here.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Table */}

          <div className="overflow-auto max-h-[520px]">
            <table className="w-full">
              <thead className="sticky top-0 bg-[#071225] border-b border-white/10 z-10">
                <tr className="text-left">
                  <th className="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    #
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Language
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Status
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Runtime
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Memory
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Test Cases
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Submitted
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {submissions.map((sub, index) => {
                  const statusStyle = getStatusStyles(sub.status);

                  return (
                    <tr
                      key={sub._id}
                      className="border-b border-white/5 hover:bg-white/[0.03] transition-all"
                    >
                      <td className="px-6 py-5 text-zinc-300 font-medium">
                        {index + 1}
                      </td>

                      <td className="px-6 py-5">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/10">
                          <Code2 size={14} className="text-cyan-400" />

                          <span className="text-sm text-zinc-200 font-medium">
                            {sub.language}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <div
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border ${statusStyle.bg} ${statusStyle.border}`}
                        >
                          <span className={statusStyle.text}>
                            {statusStyle.icon}
                          </span>

                          <span
                            className={`text-sm font-semibold capitalize ${statusStyle.text}`}
                          >
                            {sub.status}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 text-zinc-300">
                          <Cpu size={15} className="text-cyan-400" />

                          <span className="font-mono text-sm">
                            {sub.runtime || 0}s
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 text-zinc-300">
                          <MemoryStick size={15} className="text-violet-400" />

                          <span className="font-mono text-sm">
                            {formatMemory(sub.memory)}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <span className="font-mono text-sm text-zinc-300">
                          {sub.testCasesPassed || 0}/{sub.testCasesTotal || 0}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm text-zinc-400">
                        {formatDate(sub.createdAt)}
                      </td>

                      <td className="px-6 py-5">
                        <button
                          onClick={() => setSelectedSubmission(sub)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-500/15 to-cyan-500/15 border border-white/10 hover:border-cyan-400/40 text-white transition-all duration-300"
                        >
                          <Eye size={15} />

                          <span className="text-sm font-medium">View</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/*  MODAL  */}

      {selectedSubmission && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-3xl border border-white/10 bg-[#020817] shadow-2xl">
            {/* Modal Header */}

            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Submission Details
                </h3>

                <p className="text-sm text-zinc-400 mt-1">
                  {selectedSubmission.language} Submission
                </p>
              </div>

              <button
                onClick={() => setSelectedSubmission(null)}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 flex items-center justify-center transition-all"
              >
                <XCircle size={18} className="text-zinc-300" />
              </button>
            </div>

            {/* Stats */}

            <div className="px-6 py-5 border-b border-white/10 flex flex-wrap gap-3">
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border ${
                  getStatusStyles(selectedSubmission.status).bg
                } ${getStatusStyles(selectedSubmission.status).border}`}
              >
                <span
                  className={getStatusStyles(selectedSubmission.status).text}
                >
                  {getStatusStyles(selectedSubmission.status).icon}
                </span>

                <span
                  className={`capitalize font-semibold ${
                    getStatusStyles(selectedSubmission.status).text
                  }`}
                >
                  {selectedSubmission.status}
                </span>
              </div>

              <div className="px-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-zinc-300 text-sm">
                Runtime: {selectedSubmission.runtime || 0}s
              </div>

              <div className="px-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-zinc-300 text-sm">
                Memory: {formatMemory(selectedSubmission.memory)}
              </div>

              <div className="px-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-zinc-300 text-sm">
                Passed: {selectedSubmission.testCasesPassed || 0}/
                {selectedSubmission.testCasesTotal || 0}
              </div>
            </div>

            {/* Error */}

            {selectedSubmission.errorMessage && (
              <div className="mx-6 mt-5 p-4 rounded-2xl border border-red-500/20 bg-red-500/10 text-red-300">
                {selectedSubmission.errorMessage}
              </div>
            )}

            {/* Code */}

            <div className="p-6 overflow-auto max-h-[60vh]">
              <pre className="p-6 rounded-2xl bg-[#0b1120] border border-white/10 overflow-x-auto">
                <code
                  className="text-sm text-zinc-200"
                  style={{
                    fontFamily: "Consolas, 'Courier New', monospace",
                  }}
                >
                  {selectedSubmission.code}
                </code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default SubmissionHistory;

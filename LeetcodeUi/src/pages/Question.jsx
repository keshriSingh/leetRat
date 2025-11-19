import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import axiosClient from "../utils/axiosClient";
import ProblemDescription from "./ProblemDescription";
import Navbar from "./Navbar";
import Editor from "@monaco-editor/react";
import ChatAi from "./ChatAi";
import Editorial from "./Editorial";
import {
  BookOpen,
  CircleCheckBig,
  CodeXml,
  FlaskConical,
  History,
  List,
  MessageSquare,
  SendToBack,
  Play,
  CheckCircle,
  XCircle,
  Clock,
  Cpu,
  FileCode,
  Terminal,
} from "lucide-react";

function Question() {
  const { id } = useParams();
  const [question, setQuestion] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [runResult, setRunResult] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);
  const [activeLeftTab, setActiveLeftTab] = useState("description");
  const [activeRightTab, setActiveRightTab] = useState("code");
  const editorRef = useRef(null);
  const [language, setLanguage] = useState("javascript");
  const [submitSolution, setSubmitSolution] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [submissionLoading, setSubmissionLoading] = useState(false);
  const [leftPanelWidth, setLeftPanelWidth] = useState(50);
  const [isResizing, setIsResizing] = useState(false);

  const fetchProblem = async () => {
    try {
      const response = await axiosClient.get("/problem/" + id);
      const initialCode =
        response.data?.getProblem?.startCode?.find((sc) => {
          if (sc.language === "C++" && language === "cpp") {
            return sc.initialCode;
          } else if (sc.language === "Java" && language === "java") {
            return sc.initialCode;
          } else if (
            sc.language === "JavaScript" &&
            language === "javascript"
          ) {
            return sc.initialCode;
          }
          return false;
        })?.initialCode || "// Start coding here...";

      setCode(initialCode);
      setQuestion(response?.data?.getProblem);
    } catch (error) {
      console.log(error);
    }
  };

  const submissionByUsers = async () => {
    try {
      setSubmissionLoading(true);
      const response = await axiosClient.get("/user/submited/" + id);
      setSubmitSolution(response.data);
      setSubmissionLoading(false);
    } catch (error) {
      console.log(error);
      setSubmissionLoading(false);
    }
  };

  useEffect(() => {
    fetchProblem();
    submissionByUsers();
  }, []);

  useEffect(() => {
    if (question) {
      const initialCode =
        question.startCode.find((sc) => {
          if (sc.language === "C++" && language === "cpp") {
            return sc.initialCode;
          } else if (sc.language === "Java" && language === "java") {
            return sc.initialCode;
          } else if (
            sc.language === "JavaScript" &&
            language === "javascript"
          ) {
            return sc.initialCode;
          }
          return false;
        })?.initialCode || "// Start coding here...";

      setCode(initialCode);
    }
  }, [language, question]);

  const handleEditorChange = (value) => {
    setCode(value || "");
  };

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
  };

  const formatMemory = (memory) => {
    if (memory < 1024) return `${memory} kB`;
    return `${(memory / 1024).toFixed(2)} MB`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "wrong":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "error":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "pending":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "accepted":
        return <CheckCircle className="w-4 h-4" />;
      case "wrong":
        return <XCircle className="w-4 h-4" />;
      case "error":
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const handleRun = async () => {
    setLoading(true);
    setRunResult(null);
    try {
      const response = await axiosClient.post("/submission/run/" + id, {
        code,
        language,
      });
      setRunResult(response.data);
      setLoading(false);
      setActiveRightTab("testcase");
    } catch (error) {
      console.error("Error running code:", error);
      setRunResult({
        success: false,
        error: "Internal server error",
      });
      setLoading(false);
      setActiveRightTab("testcase");
    }
  };

  const handleSubmitCode = async () => {
    setLoading(true);
    try {
      const response = await axiosClient.post(`/submission/submit/${id}`, {
        code,
        language,
      });
      setSubmitResult(response.data);
      setLoading(false);
      setActiveRightTab("result");
      submissionByUsers();
    } catch (error) {
      console.error("Error submitting code:", error);
      setSubmitResult(null);
      setLoading(false);
      setActiveRightTab("result");
    }
  };

  const handleMouseDown = (e) => {
    setIsResizing(true);
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isResizing) return;
    const container = document.querySelector('main');
    const containerRect = container.getBoundingClientRect();
    const newWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
    setLeftPanelWidth(Math.min(Math.max(newWidth, 30), 70));
  };

  const handleMouseUp = () => {
    setIsResizing(false);
  };

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isResizing]);

  const leftTabs = [
    { key: "description", label: "Description", icon: List },
    { key: "editorial", label: "Editorial", icon: BookOpen },
    { key: "solutions", label: "Solutions", icon: FlaskConical },
    { key: "submissions", label: "Submissions", icon: History },
    { key: "chat", label: "AI Assistant", icon: MessageSquare },
  ];

  const rightTabs = [
    { key: "code", label: "Code", icon: FileCode },
    { key: "testcase", label: "Test Cases", icon: CircleCheckBig },
    { key: "result", label: "Result", icon: Terminal },
  ];

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Navbar />
      {!question ? (
        <div className="h-full flex flex-col items-center justify-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-0 w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin animation-delay-1000"></div>
            </div>
            <p className="text-lg text-gray-300 font-medium">Loading problem...</p>
          </div>
        </div>
      ) : (
        <main className="h-[calc(100vh-64px)] flex relative">
          {/* Left Panel */}
          <div 
            className="h-full flex flex-col border-r border-gray-700 bg-gray-800/20 backdrop-blur-sm"
            style={{ width: `${leftPanelWidth}%`, minWidth: "300px" }}
          >
            {/* Left Tabs */}
            <div className="flex border-b border-gray-700 bg-gray-800/30">
              {leftTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    className={`flex items-center gap-2 px-3 py-3 font-medium transition-all duration-200 border-b-2 flex-1 justify-center min-w-0 cursor-pointer ${
                      activeLeftTab === tab.key
                        ? "text-blue-400 border-blue-400 bg-blue-500/10"
                        : "text-gray-400 border-transparent hover:text-gray-300 hover:bg-gray-700/50"
                    }`}
                    onClick={() => setActiveLeftTab(tab.key)}
                  >
                    <Icon size={16} />
                    <span className="text-xs sm:text-sm truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Left Content */}
            <div className="flex-1 overflow-auto p-4">
              {activeLeftTab === "description" && (
                <ProblemDescription problem={question} />
              )}
              {activeLeftTab === "editorial" && (
                <Editorial
                  secureUrl={question.secureUrl}
                  thumbnailUrl={question.thumbnailUrl}
                  duration={question.duration}
                />
              )}
              {activeLeftTab === "solutions" && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-white mb-4">Solutions</h2>
                  {question.referenceSolution?.map((solution, index) => (
                    <div
                      key={index}
                      className="bg-gray-700/30 border border-gray-600 rounded-xl overflow-hidden"
                    >
                      <div className="bg-gray-600/50 px-4 py-3">
                        <h3 className="font-semibold text-white text-sm">
                          {question?.title} - {solution?.language}
                        </h3>
                      </div>
                      <div className="p-4">
                        <pre className="bg-gray-900 p-3 rounded-lg text-xs overflow-x-auto text-gray-100">
                          <code>{solution?.completeCode}</code>
                        </pre>
                      </div>
                    </div>
                  )) || (
                    <div className="text-center py-8">
                      <FileCode className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                      <p className="text-gray-400 text-sm">
                        Solutions will be available after you solve the problem.
                      </p>
                    </div>
                  )}
                </div>
              )}
              {activeLeftTab === "submissions" && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-white">Submission History</h2>
                  
                  {submissionLoading ? (
                    <div className="flex justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                    </div>
                  ) : submitSolution.length === 0 ? (
                    <div className="text-center py-8 bg-gray-700/30 rounded-xl border border-gray-600">
                      <History className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                      <p className="text-gray-400">No submissions yet</p>
                      <p className="text-gray-500 text-sm mt-1">Submit your solution to see it here</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {submitSolution?.map((sub, index) => (
                        <div
                          key={sub._id}
                          className="bg-gray-700/30 border border-gray-600 rounded-lg p-3 hover:border-gray-500 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full border text-xs ${getStatusColor(sub.status)}`}>
                                {getStatusIcon(sub.status)}
                                <span className="capitalize">
                                  {sub.status}
                                </span>
                              </div>
                              <span className="text-gray-400 text-xs">{sub.language}</span>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-gray-400">
                                {formatDate(sub.createdAt)}
                              </div>
                              <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                                <span>{sub.runTime}s</span>
                                <span>•</span>
                                <span>{formatMemory(sub.memory)}</span>
                                <span>•</span>
                                <span>{sub.testCasePassed}/{sub.testCaseTotal}</span>
                              </div>
                            </div>
                          </div>
                          <button
                            className="mt-2 text-blue-400 hover:text-blue-300 text-xs font-medium cursor-pointer"
                            onClick={() => setSelectedSubmission(sub)}
                          >
                            View Code →
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
              {activeLeftTab === "chat" && <ChatAi problem={question} />}
            </div>
          </div>

          {/* Resize Handle */}
          <div
            className="w-2 bg-gray-700 hover:bg-blue-500 cursor-col-resize transition-colors flex items-center justify-center"
            onMouseDown={handleMouseDown}
          >
            <div className="w-1 h-8 bg-gray-500 rounded-full"></div>
          </div>

          {/* Right Panel */}
          <div 
            className="h-full flex flex-col bg-gray-800/10 backdrop-blur-sm"
            style={{ width: `${100 - leftPanelWidth}%`, minWidth: "300px" }}
          >
            {/* Right Tabs */}
            <div className="flex border-b border-gray-700 bg-gray-800/30">
              {rightTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    className={`flex items-center gap-2 px-3 py-3 font-medium transition-all duration-200 border-b-2 flex-1 justify-center min-w-0 cursor-pointer ${
                      activeRightTab === tab.key
                        ? "text-green-400 border-green-400 bg-green-500/10"
                        : "text-gray-400 border-transparent hover:text-gray-300 hover:bg-gray-700/50"
                    }`}
                    onClick={() => setActiveRightTab(tab.key)}
                  >
                    <Icon size={16} />
                    <span className="text-xs sm:text-sm truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Content */}
            <div className="flex-1 flex flex-col min-h-0">
              {activeRightTab === "code" && (
                <div className="flex-1 flex flex-col min-h-0">
                  {/* Language Selector */}
                  <div className="flex items-center justify-between p-3 border-b border-gray-700">
                    <select
                      className="bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                    >
                      <option value="javascript">JavaScript</option>
                      <option value="java">Java</option>
                      <option value="cpp">C++</option>
                    </select>
                  </div>

                  {/* Editor */}
                  <div className="flex-1">
                    <Editor
                      height="100%"
                      language={language}
                      value={code}
                      onChange={handleEditorChange}
                      onMount={handleEditorDidMount}
                      theme="vs-dark"
                      options={{
                        fontSize: 14,
                        minimap: { enabled: false },
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        tabSize: 2,
                        insertSpaces: true,
                        wordWrap: "on",
                        lineNumbers: "on",
                        glyphMargin: false,
                        folding: true,
                        lineDecorationsWidth: 10,
                        lineNumbersMinChars: 3,
                        renderLineHighlight: "line",
                        selectOnLineNumbers: true,
                        roundedSelection: false,
                        readOnly: false,
                        cursorStyle: "line",
                        mouseWheelZoom: true,
                      }}
                    />
                  </div>
                </div>
              )}

              {activeRightTab === "testcase" && (
                <div className="flex-1 overflow-auto p-4">
                  <h3 className="text-lg font-bold text-white mb-4">Test Results</h3>
                  {runResult ? (
                    <div className={`rounded-xl border p-4 ${
                      runResult.success 
                        ? "border-green-500/30 bg-green-500/10" 
                        : "border-red-500/30 bg-red-500/10"
                    }`}>
                      <div className="flex items-center space-x-2 mb-3">
                        {runResult.success ? (
                          <>
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-green-400 font-bold">All test cases passed!</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-5 h-5 text-red-400" />
                            <span className="text-red-400 font-bold">Test cases failed</span>
                          </>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-gray-700/50 rounded-lg p-2">
                          <div className="text-gray-400 text-xs">Runtime</div>
                          <div className="text-white font-semibold text-sm">{runResult.runtime} sec</div>
                        </div>
                        <div className="bg-gray-700/50 rounded-lg p-2">
                          <div className="text-gray-400 text-xs">Memory</div>
                          <div className="text-white font-semibold text-sm">{runResult.memory} KB</div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {runResult.testCases.map((tc, i) => (
                          <div key={i} className="bg-gray-700/30 rounded-lg p-3 border border-gray-600">
                            <div className="font-mono text-xs space-y-1">
                              <div>
                                <span className="text-gray-400">Input:</span> 
                                <span className="text-white ml-1">{tc.stdin}</span>
                              </div>
                              <div>
                                <span className="text-gray-400">Expected:</span> 
                                <span className="text-green-400 ml-1">{tc.expected_output}</span>
                              </div>
                              <div>
                                <span className="text-gray-400">Output:</span> 
                                <span className="text-white ml-1">{tc.stdout}</span>
                              </div>
                              <div className={tc.status_id === 3 ? "text-green-400" : "text-red-400"}>
                                {tc.status_id === 3 ? "✓ Passed" : "✗ Failed"}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <CircleCheckBig className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p className="text-sm">Click "Run" to test your code with the example test cases.</p>
                    </div>
                  )}
                </div>
              )}

              {activeRightTab === "result" && (
                <div className="flex-1 overflow-auto p-4">
                  <h3 className="text-lg font-bold text-white mb-4">Submission Result</h3>
                  {submitResult ? (
                    <div className={`rounded-xl border p-4 ${
                      submitResult.accepted
                        ? "border-green-500/30 bg-green-500/10"
                        : "border-red-500/30 bg-red-500/10"
                    }`}>
                      {submitResult.accepted ? (
                        <div className="text-center">
                          <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
                          <h4 className="text-xl font-bold text-green-400 mb-3">🎉 Accepted!</h4>
                          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
                            <div className="bg-gray-700/50 rounded-lg p-2">
                              <div className="text-gray-400 text-xs">Test Cases</div>
                              <div className="text-white font-semibold text-sm">
                                {submitResult.passedTestCases}/{submitResult.totalTestCases}
                              </div>
                            </div>
                            <div className="bg-gray-700/50 rounded-lg p-2">
                              <div className="text-gray-400 text-xs">Runtime</div>
                              <div className="text-white font-semibold text-sm">{submitResult.runtime}s</div>
                            </div>
                            <div className="bg-gray-700/50 rounded-lg p-2">
                              <div className="text-gray-400 text-xs">Memory</div>
                              <div className="text-white font-semibold text-sm">{submitResult.memory}KB</div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center">
                          <XCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
                          <h4 className="text-xl font-bold text-red-400 mb-2">❌ {submitResult.error}</h4>
                          <p className="text-gray-400 text-sm">
                            Test Cases Passed: {submitResult.passedTestCases}/{submitResult.totalTestCases}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <SendToBack className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p className="text-sm">Click "Submit" to submit your solution for evaluation.</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="border-t border-gray-700 p-3 bg-gray-800/30">
              <div className="flex items-center justify-end space-x-2">
                <button
                  onClick={handleRun}
                  disabled={loading}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-all duration-200 text-sm cursor-pointer ${
                    loading
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-orange-500 hover:bg-orange-400 text-white"
                  }`}
                >
                  <Play className="w-4 h-4" />
                  <span>Run</span>
                </button>
                <button
                  onClick={handleSubmitCode}
                  disabled={loading}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-all duration-200 text-sm cursor-pointer ${
                    loading
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-green-500 hover:bg-green-400 text-white"
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Submit</span>
                </button>
              </div>
            </div>
          </div>

          {/* Submission Modal */}
          {selectedSubmission && (
            <div className="modal modal-open">
              <div className="modal-box w-11/12 max-w-5xl">
                <h3 className="font-bold text-lg mb-4">
                  Submission Details: {selectedSubmission.language}
                </h3>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className={`badge ${getStatusColor(selectedSubmission.status)}`}>
                      {selectedSubmission.status}
                    </span>
                    <span className="badge badge-outline">
                      Runtime: {selectedSubmission.runTime}s
                    </span>
                    <span className="badge badge-outline">
                      Memory: {formatMemory(selectedSubmission.memory)}
                    </span>
                    <span className="badge badge-outline">
                      Passed: {selectedSubmission.testCasePassed}/{selectedSubmission.testCaseTotal}
                    </span>
                  </div>

                  {selectedSubmission.errorMessage && (
                    <div className="alert alert-error mt-2">
                      <div>
                        <span>{selectedSubmission.errorMessage}</span>
                      </div>
                    </div>
                  )}
                </div>

                <pre className="p-4 bg-gray-900 text-gray-100 rounded overflow-x-auto">
                  <code>{selectedSubmission.code}</code>
                </pre>

                <div className="modal-action">
                  <button
                    className="btn"
                    onClick={() => setSelectedSubmission(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      )}
    </div>
  );
}

export default Question;
import { ChevronDown, ChevronUp, HelpCircle, Lightbulb } from "lucide-react";
import React, { useState } from "react";

function FAQ({ f }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-4xl mx-auto mb-4 group">
      <div
        onClick={() => setIsOpen((prev) => !prev)}
        className={`
                    flex justify-between items-start py-6 px-6 cursor-pointer 
                    transition-all duration-500 ease-out rounded-2xl
                    backdrop-blur-sm border-2
                    ${
                      isOpen
                        ? "bg-gradient-to-r from-blue-500/15 to-purple-500/15 border-blue-400/50 shadow-2xl shadow-blue-500/20"
                        : "bg-gray-800/40 border-gray-600 hover:bg-gray-700/50 hover:border-gray-500"
                    }
                    hover:scale-[1.02] active:scale-[0.99]
                `}
      >
        <div className="flex items-start space-x-4 flex-1">
          <div
            className={`
                        flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center
                        transition-all duration-500
                        ${
                          isOpen
                            ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white scale-110"
                            : "bg-gray-700 text-gray-300 group-hover:bg-gray-600 group-hover:scale-105"
                        }
                    `}
          >
            {isOpen ? (
              <Lightbulb className="w-5 h-5" />
            ) : (
              <HelpCircle className="w-5 h-5" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h2
              className={`
                            text-xl font-bold text-left pr-4
                            transition-colors duration-300
                            ${
                              isOpen
                                ? "text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text"
                                : "text-gray-200 group-hover:text-white"
                            }
                        `}
            >
              {f.question}
            </h2>
          </div>
        </div>

        <div
          className={`
                    flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ml-4
                    transition-all duration-500
                    ${
                      isOpen
                        ? "bg-white text-blue-600 rotate-180 scale-110"
                        : "bg-gray-700 text-gray-400 group-hover:bg-gray-600 group-hover:text-white group-hover:scale-105"
                    }
                `}
        >
          {isOpen ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}
        </div>
      </div>

      <div
        className={`
                overflow-hidden transition-all duration-700 ease-in-out
                ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
            `}
      >
        <div
          className={`
                    py-6 px-6 ml-14
                    transition-all duration-500
                    ${isOpen ? "translate-y-0" : "-translate-y-8"}
                `}
        >
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 mt-3"></div>
            <p className="text-gray-300 text-lg leading-relaxed font-medium bg-gray-800/30 rounded-lg p-4 border-l-4 border-green-400">
              {f.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FAQ;

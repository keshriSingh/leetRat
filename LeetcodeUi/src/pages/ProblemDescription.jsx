import React from 'react'
import Navbar from './Navbar';


function ProblemDescription({problem}) {

    const getDifficultyClass = (difficulty) => {
    switch (difficulty) {
        case 'easy':
            return 'bg-green-800 text-green-200';
        case 'medium':
            return 'bg-yellow-800 text-yellow-200';
        case 'hard':
            return 'bg-red-800 text-red-200';
    }
};

   return (
   <>
    {problem &&  <div className="space-y-6 p-4 text-white">
      <div className="flex items-center gap-4">
        <h2 className="text-3xl font-bold text-white">{problem.title}</h2>
        <span className={`px-3 py-1 text-sm  font-semibold rounded-full ${getDifficultyClass(problem.difficulty)}`}>
            {problem.difficulty}
        </span>
      </div>
      <p className="text-lg leading-relaxed whitespace-pre-wrap">{problem.description}</p>
      
      <div>
        <h3 className="text-xl font-semibold mb-3 text-white">Examples</h3>
        {problem?.visibleTestCases?.map((example, index) => (
          <div key={index} className=" bg-white text-black p-4 rounded-lg mb-4 border border-gray-700">
            <p className="font-mono"><strong className="font-semibold text-gray-900/80">Input:</strong> {example.input}</p>
            <p className="font-mono"><strong className="font-semibold text-gray-900/80">Output:</strong> {example.output}</p>
            {example.explanation && <p className="mt-2 text-black"><strong className="font-semibold text-gray-900/80">Explanation:</strong> {example.explanation}</p>}
          </div>
        ))}
      </div>
    </div>}
    </>
  );
}

export default ProblemDescription

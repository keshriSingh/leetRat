import React from 'react'

function DifficultyBadge({difficulty}) {

  const difficultyStyles = {
  easy: 'bg-green-500 text-green-100 border-green-500/20',
  medium: 'bg-yellow-500 text-yellow-100 border-yellow-500/20',
  hard: 'bg-red-500 text-red-100 border-red-500/20'
}; 
   return (
    <span
      className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-full border ${difficultyStyles[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}

export default DifficultyBadge

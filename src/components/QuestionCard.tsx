import React from 'react'
import { MCQ } from '../types'

type Props = {
  q: MCQ
  selectedIndex: number | null
  onSelect: (i:number) => void
}

export default function QuestionCard({ q, selectedIndex, onSelect }: Props){
  return (
    <div className="card">
      <div className="small">Question</div>
      <h3>{q.question}</h3>
      <div className="options">
        {q.options.map((opt, i) => (
          <div key={i}
            className={'opt ' + (selectedIndex===i?'selected':'')}
            onClick={() => onSelect(i)}
            role="button"
            tabIndex={0}
          >
            {String.fromCharCode(65+i)}. {opt}
          </div>
        ))}
      </div>
    </div>
  )
}

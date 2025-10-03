import React from 'react'

export default function TopicSelection({ topics, onChoose }: { topics:string[], onChoose:(t:string)=>void }){
  return (
    <div>
      <div className="small">Pick a topic</div>
      <div style={{display:'flex',gap:8,marginTop:8,flexWrap:'wrap'}}>
        {topics.map(t => (
          <button key={t} className="topic-btn" onClick={() => onChoose(t)}>{t}</button>
        ))}
      </div>
    </div>
  )
}

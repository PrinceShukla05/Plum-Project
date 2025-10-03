import React, { useState } from 'react'
import TopicSelection from './screens/TopicSelection'
import QuizScreen from './screens/QuizScreen'

export default function App() {
  const topics = ['Wellness', 'Tech Trends', 'History', 'Science', 'Movies']
  const [stage, setStage] = useState<'pick' | 'quiz' | 'result'>('pick')
  const [topic, setTopic] = useState('')
  const [score, setScore] = useState(0)
  const [total, setTotal] = useState(0)

  function start(t: string) {
    setTopic(t)
    setStage('quiz')
  }

  function onDone(s: number, tnum: number) {
    setScore(s)
    setTotal(tnum)
    setStage('result')
  }

  function restart() {
    setStage('pick')
    setTopic('')
    setScore(0)
    setTotal(0)
  }

  function feedback() {
    const pct = total ? Math.round((score / total) * 100) : 0
    if (pct === 100) return `Perfect! You scored ${pct}%. You're a ${topic} master!`
    if (pct >= 70) return `Great job — ${pct}%! You have a strong understanding of ${topic}.`
    if (pct >= 40) return `Not bad — ${pct}%. A little review on ${topic} will help.`
    return `You scored ${pct}%. Consider revisiting the basics of ${topic} — practice makes progress!`
  }

  return (
    <div className="app">
      <div className="header">
        <div className="logo">AIQ</div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>AI-Assisted Knowledge Quiz</div>
          <div className="small">Generate MCQs with AI and take short quizzes</div>
        </div>
      </div>

      {stage === 'pick' && (
        <div>
          <div className="card">
            <TopicSelection topics={topics} onChoose={start} />
          </div>
          <div style={{ height: 12 }} />
          <div className="card">
            <div className="small">README / How it works</div>
            <p className="small">Pick a topic. The app will ask an AI (or use a safe offline fallback) to produce 5 MCQs in a strict JSON format. Navigate questions, submit, and get AI-generated feedback text.</p>
          </div>
        </div>
      )}

      {stage === 'quiz' && (
        <QuizScreen topic={topic} onDone={onDone} />
      )}

      {stage === 'result' && (
        <div className="card">
          <div className="result">You scored {score}/{total}</div>
          <p className="small">{feedback()}</p>
          <div style={{ marginTop: 12 }}>
            <button className="topic-btn" onClick={restart}>Back to topics</button>
          </div>
        </div>
      )}

    </div>
  )
}

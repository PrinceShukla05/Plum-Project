import React, { useEffect, useState } from 'react'
import { MCQ } from '../types'
import QuestionCard from '../components/QuestionCard'
import { fetchQuestionsFromAI } from '../services/aiService'

export default function QuizScreen({ topic, onDone }: { topic:string, onDone:(score:number, total:number)=>void }){
  const [loading, setLoading] = useState(true)
  const [questions, setQuestions] = useState<MCQ[]>([])
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<(number|null)[]>([])
  const [error, setError] = useState<string|null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchQuestionsFromAI(topic).then(qs => {
      if(!mounted) return
      setQuestions(qs)
      setAnswers(Array(qs.length).fill(null))
      setLoading(false)
    }).catch(err => {
      setError('Could not fetch questions.')
      setLoading(false)
    })
    return () => { mounted = false }
  }, [topic])

  function selectOption(i:number){
    const copy = [...answers]
    copy[index] = i
    setAnswers(copy)
  }

  function next(){
    setIndex(i => Math.min(questions.length-1, i+1))
  }
  function prev(){
    setIndex(i => Math.max(0, i-1))
  }

  function finish(){
    const total = questions.length
    let score = 0
    questions.forEach((q, i) => { if(answers[i] === q.correctIndex) score++ })
    onDone(score, total)
  }

  if(loading) return (
    <div className="card">
      <div className="small">Generating questions for <strong>{topic}</strong>...</div>
      <div className="loader"><i/></div>
    </div>
  )

  if(error) return <div className="card">Error: {error}</div>

  const q = questions[index]
  const selected = answers[index] ?? null
  const progressPct = Math.round(((index)/Math.max(1, questions.length-1))*100)

  return (
    <div>
      <div className="small">Topic: <strong>{topic}</strong></div>
      <div className="progress"><i style={{width: `${progressPct}%`}}/></div>
      <div style={{marginTop:12}}>
        <QuestionCard q={q} selectedIndex={selected} onSelect={selectOption}/>
      </div>
      <div className="nav">
        <div>
          <button onClick={prev} className="topic-btn">Previous</button>
          <button onClick={next} className="topic-btn" style={{marginLeft:8}}>Next</button>
        </div>
        <div>
          {index === questions.length-1 ? (
            <button onClick={finish} className="topic-btn">Finish</button>
          ) : (
            <div className="small">{index+1}/{questions.length}</div>
          )}
        </div>
      </div>
    </div>
  )
}

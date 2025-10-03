import axios from 'axios'
import { MCQ } from '../types'

const DEFAULT_PROMPT = `Generate 5 multiple-choice questions on the selected topic.
Return JSON exactly in this shape:
{ "questions": [ { "id": "q1", "question":"...", "options":["a","b","c","d"], "correctIndex": 1 }, ... ] }`

export async function fetchQuestionsFromAI(topic: string): Promise<MCQ[]>{
  // If you have an AI endpoint, set REACT_APP_AI_ENDPOINT in the environment and it will be used.
  const endpoint = (import.meta.env as any).VITE_AI_ENDPOINT || ''
  const payload = {
    prompt: DEFAULT_PROMPT.replace('selected topic', topic),
    max_tokens: 600
  }

  if(!endpoint){
    // Fallback: return mock data after delay (simulates loader)
    await new Promise(r => setTimeout(r, 900))
    // Simple deterministic mock questions for offline demo
    return [
      { id: 'q1', question: `What is one core idea about ${topic}?`, options: ['Option A','Option B','Option C','Option D'], correctIndex: 0 },
      { id: 'q2', question: `Which of these relates to ${topic}?`, options: ['Alpha','Beta','Gamma','Delta'], correctIndex: 2 },
      { id: 'q3', question: `Choose the best practice for ${topic}.`, options: ['P1','P2','P3','P4'], correctIndex: 1 },
      { id: 'q4', question: `What would be a risk in ${topic}?`, options: ['R1','R2','R3','R4'], correctIndex: 3 },
      { id: 'q5', question: `A fundamental term in ${topic} is:`, options: ['Term1','Term2','Term3','Term4'], correctIndex: 0 }
    ]
  }

  // Real AI call flow (assumes endpoint returns JSON in expected format)
  try{
    const res = await axios.post(endpoint, payload, { headers: { 'Content-Type': 'application/json' } })
    if(!res.data || !res.data.questions) throw new Error('Malformed response')
    // Basic validation, retry logic could be added by caller
    return res.data.questions as MCQ[]
  }catch(err){
    console.error('AI fetch failed, using fallback mock', err)
    // graceful fallback
    return fetchQuestionsFromAI(topic.replace(/\s/g,''))
  }
}

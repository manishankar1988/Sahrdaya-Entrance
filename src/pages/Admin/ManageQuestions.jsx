import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useExam } from '../../context/ExamContext'
import { Trash2, Plus, Image as ImageIcon, Sigma, LayoutList, ChevronLeft, PlusCircle } from 'lucide-react'
import { InlineMath } from 'react-katex'

const ManageQuestions = () => {
  const { questions, addQuestion, deleteQuestion } = useExam()
  const [showForm, setShowForm] = useState(false)
  
  const [newQ, setNewQ] = useState({
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    figure: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    addQuestion(newQ)
    setNewQ({ question: '', options: ['', '', '', ''], correctAnswer: 0, figure: '' })
    setShowForm(false)
  }

  const handleOptionChange = (idx, val) => {
    const updated = [...newQ.options]
    updated[idx] = val
    setNewQ({ ...newQ, options: updated })
  }

  const renderText = (text) => {
    if (!text) return ''
    const parts = text.split(/(\$.*?\$)/g)
    return parts.map((part, i) => {
      if (part.startsWith('$') && part.endsWith('$')) {
        return <InlineMath key={i} math={part.slice(1, -1)} />
      }
      return part
    })
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Link to="/admin" className="btn btn-outline" style={{ padding: '10px' }}><ChevronLeft size={20}/></Link>
        <h1 style={{ fontSize: '2rem' }}>Manage Questions</h1>
      </div>

      {showForm ? (
        <div className="glass" style={{ padding: '2rem', marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '2rem' }}>Add New Question</h2>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                Question Text <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-muted)' }}>(Use $...$ for LaTeX)</span>
              </label>
              <textarea 
                value={newQ.question} 
                onChange={(e) => setNewQ({...newQ, question: e.target.value})}
                placeholder="e.g. Find the derivative of $f(x) = \sin(x)$"
                rows="3"
                required
              />
            </div>

            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Figure URL (Optional)</label>
                    <div style={{ position: 'relative' }}>
                        <ImageIcon size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input 
                            type="url" 
                            value={newQ.figure} 
                            onChange={(e) => setNewQ({...newQ, figure: e.target.value})}
                            placeholder="https://example.com/image.png"
                            style={{ paddingLeft: '40px' }}
                        />
                    </div>
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Correct Option Index</label>
                    <div style={{ position: 'relative' }}>
                        <LayoutList size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <select 
                            value={newQ.correctAnswer} 
                            onChange={(e) => setNewQ({...newQ, correctAnswer: parseInt(e.target.value)})}
                            style={{ paddingLeft: '40px' }}
                        >
                            <option value={0}>Option A</option>
                            <option value={1}>Option B</option>
                            <option value={2}>Option C</option>
                            <option value={3}>Option D</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {newQ.options.map((opt, i) => (
                    <div key={i}>
                        <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.9rem' }}>Option {String.fromCharCode(65+i)}</label>
                        <input 
                            type="text" 
                            value={opt} 
                            onChange={(e) => handleOptionChange(i, e.target.value)}
                            placeholder={`Option ${String.fromCharCode(65+i)}`}
                            required
                        />
                    </div>
                ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary"><Plus size={18}/> Add Question</button>
                <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <button className="btn btn-primary" style={{ marginBottom: '2rem' }} onClick={() => setShowForm(true)}>
            <PlusCircle size={18} /> Add New Question
        </button>
      )}

      <div className="grid" style={{ gap: '1.5rem' }}>
        {questions.map((q, idx) => (
          <div key={q.id} className="glass" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 800 }}>#{idx + 1}</span>
                <Sigma size={16} color="var(--text-muted)" />
              </div>
              <h3 style={{ marginBottom: '1rem' }}>{renderText(q.question)}</h3>
              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {q.options.map((opt, i) => (
                  <div key={i} style={{ fontSize: '0.9rem', color: i === q.correctAnswer ? '#22c55e' : 'var(--text-muted)' }}>
                    {String.fromCharCode(65+i)}: {renderText(opt)} {i === q.correctAnswer && '(Correct)'}
                  </div>
                ))}
              </div>
            </div>
            <button className="btn btn-outline" style={{ color: '#ef4444', padding: '8px' }} onClick={() => deleteQuestion(q.id)}>
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ManageQuestions

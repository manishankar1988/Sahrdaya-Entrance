import React, { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useExam } from '../../context/ExamContext'
import { useProctoring } from '../../hooks/useProctoring'
import { InlineMath, BlockMath } from 'react-katex'
import 'katex/dist/katex.min.css'
import { ChevronLeft, ChevronRight, Send, AlertTriangle, Clock } from 'lucide-react'

const ExamModule = () => {
  const { questions, currentExam, submitExam } = useExam()
  const navigate = useNavigate()
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(1800) // 30 minutes
  const [violation, setViolation] = useState(null)

  const handleViolation = useCallback((reason) => {
    setViolation(reason)
    // In a real app, we might terminate immediately. 
    // Here we show a warning or restart if critical.
  }, [])

  const { videoRef, startCamera } = useProctoring(handleViolation)

  useEffect(() => {
    if (!currentExam) {
        navigate('/student')
    } else {
        startCamera()
    }
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          handleSubmit()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [currentExam, navigate])

  const handleSubmit = () => {
    let score = 0
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) {
        score++
      }
    })
    submitExam(currentExam.studentName, score, questions.length)
    if (document.fullscreenElement) {
        document.exitFullscreen()
    }
    navigate('/student/result', { state: { score, total: questions.length } })
  }

  const handleRestart = () => {
    window.location.href = '/student'
  }

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s < 10 ? '0' : ''}${s}`
  }

  const renderText = (text) => {
    // Basic regex to find $...$ and replace with InlineMath
    const parts = text.split(/(\$.*?\$)/g)
    return parts.map((part, i) => {
      if (part.startsWith('$') && part.endsWith('$')) {
        return <InlineMath key={i} math={part.slice(1, -1)} />
      }
      return part
    })
  }

  if (violation) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '20vh' }}>
        <div className="glass" style={{ padding: '3rem', borderColor: '#ef4444' }}>
          <AlertTriangle size={64} color="#ef4444" style={{ marginBottom: '1.5rem' }} />
          <h1>Proctoring Violation</h1>
          <p style={{ color: 'var(--text-muted)', margin: '1rem 0 2rem' }}>
            The exam was terminated because: <strong>{violation}</strong>
          </p>
          <button className="btn btn-primary" onClick={handleRestart} style={{ margin: '0 auto' }}>
            Restart Application
          </button>
        </div>
      </div>
    )
  }

  const q = questions[currentIdx]

  return (
    <div className="container" style={{ maxWidth: '1000px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div className="glass" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Clock size={18} className={timeLeft < 300 ? 'error-text' : ''} />
          <span style={{ fontWeight: 700, fontSize: '1.2rem' }} className={timeLeft < 300 ? 'error-text' : ''}>
            {formatTime(timeLeft)}
          </span>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)' }}>{currentExam?.studentName}</span>
            <div className="glass" style={{ width: '120px', height: '90px', overflow: 'hidden', borderRadius: '8px' }}>
                <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }} />
            </div>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 300px' }}>
        {/* Main Question Area */}
        <div className="glass" style={{ padding: '2rem' }}>
          <div style={{ marginBottom: '2rem' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Question {currentIdx + 1} of {questions.length}</span>
            <h2 style={{ marginTop: '1rem', lineHeight: '1.5' }}>{renderText(q.question)}</h2>
            
            {q.figure && (
              <img src={q.figure} alt="Figure" style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '1.5rem', border: '1px solid var(--border)' }} />
            )}
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            {q.options.map((opt, i) => (
              <button 
                key={i} 
                className={`btn btn-outline ${answers[currentIdx] === i ? 'glass' : ''}`}
                style={{ 
                  justifyContent: 'flex-start', 
                  padding: '1.5rem', 
                  textAlign: 'left',
                  borderColor: answers[currentIdx] === i ? 'var(--primary)' : 'var(--border)',
                  background: answers[currentIdx] === i ? 'rgba(99, 102, 241, 0.1)' : 'transparent'
                }}
                onClick={() => setAnswers({...answers, [currentIdx]: i})}
              >
                <div style={{ 
                    width: '24px', height: '24px', borderRadius: '50%', border: '2px solid currentColor', 
                    marginRight: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.75rem', fontWeight: 700
                }}>
                    {String.fromCharCode(65 + i)}
                </div>
                {renderText(opt)}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem' }}>
            <button 
              className="btn btn-outline" 
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx(prev => prev - 1)}
            >
              <ChevronLeft size={20} /> Previous
            </button>
            
            {currentIdx === questions.length - 1 ? (
              <button className="btn btn-primary" onClick={handleSubmit}>
                Submit Exam <Send size={18} />
              </button>
            ) : (
              <button className="btn btn-primary" onClick={() => setCurrentIdx(prev => prev + 1)}>
                Next Question <ChevronRight size={20} />
              </button>
            )}
          </div>
        </div>

        {/* Question Navigator */}
        <div className="glass" style={{ padding: '1.5rem', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1rem' }}>Question Palette</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
            {questions.map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrentIdx(i)}
                style={{
                  padding: '10px 0',
                  borderRadius: '6px',
                  border: '1px solid var(--border)',
                  background: i === currentIdx ? 'var(--primary)' : (answers[i] !== undefined ? 'rgba(34, 197, 94, 0.2)' : 'transparent'),
                  color: 'white',
                  cursor: 'pointer',
                  fontWeight: 600
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div style={{ marginTop: '2rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <div style={{ width: '12px', height: '12px', background: 'var(--primary)', borderRadius: '2px' }} /> Current
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <div style={{ width: '12px', height: '12px', background: 'rgba(34, 197, 94, 0.2)', border: '1px solid var(--border)', borderRadius: '2px' }} /> Answered
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '12px', height: '12px', background: 'transparent', border: '1px solid var(--border)', borderRadius: '2px' }} /> Not Answered
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExamModule

import React, { useEffect } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { Trophy, RefreshCcw, Home, Award } from 'lucide-react'
import confetti from 'canvas-confetti'

const ExamResult = () => {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { score, total } = state || { score: 0, total: 0 }
  const percentage = (score / total) * 100

  useEffect(() => {
    if (percentage >= 50) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      })
    }
  }, [percentage])

  if (!state) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '20vh' }}>
        <h2>No result found.</h2>
        <Link to="/student" className="btn btn-primary" style={{ margin: '2rem auto' }}>Return Home</Link>
      </div>
    )
  }

  return (
    <div className="container" style={{ maxWidth: '600px', marginTop: '10vh', textAlign: 'center' }}>
      <div className="glass" style={{ padding: '3rem' }}>
        <div style={{ margin: '0 auto 2rem' }}>
            <Award size={80} color="#fbbf24" />
        </div>
        
        <h1 style={{ marginBottom: '1.5rem' }}>Exam Submitted Successfully</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.1rem', lineHeight: '1.6' }}>
            Thank you for appearing for the Sahrdaya Entrance Exam. <br/>
            Your responses have been recorded and sent for evaluation. <br/>
            <strong>Official results will be announced soon.</strong>
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
                <Home size={18} /> Return to Main Menu
            </button>
        </div>
      </div>
    </div>
  )
}

export default ExamResult

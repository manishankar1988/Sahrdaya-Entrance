import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useExam } from '../../context/ExamContext'
import { User, BookOpen } from 'lucide-react'

const StudentLanding = () => {
  const [name, setName] = useState('')
  const { setCurrentExam } = useExam()
  const navigate = useNavigate()

  const handleStart = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    setCurrentExam({ studentName: name, startTime: new Date() })
    navigate('/student/setup')
  }

  return (
    <div className="container" style={{ maxWidth: '600px', marginTop: '10vh' }}>
      <div className="glass" style={{ padding: '3rem' }}>
        <h1 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Student Enrollment</h1>
        <form onSubmit={handleStart} style={{ display: 'grid', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Full Name</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Enter your full name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ paddingLeft: '40px' }}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px' }}>
            <BookOpen size={20} />
            Proceed to Exam
          </button>
        </form>
      </div>
    </div>
  )
}

export default StudentLanding

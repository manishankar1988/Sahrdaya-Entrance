import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useExam } from '../../context/ExamContext'
import { Mail, Lock, LogIn, AlertCircle } from 'lucide-react'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { loginUser } = useExam()
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    const user = loginUser(email, password)
    if (user) {
      navigate('/student/dashboard')
    } else {
      setError('Invalid email or password. Please try again or register.')
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Dynamic Banner */}
      <div style={{ 
        background: 'linear-gradient(90deg, var(--primary), #a855f7)', 
        padding: '1.5rem', 
        textAlign: 'center', 
        color: 'white',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        zIndex: 10
      }}>
        <h1 style={{ fontSize: '2rem', letterSpacing: '2px', fontWeight: '800' }}>SAHRDAYA ENTRANCE EXAM</h1>
      </div>

      <div className="container" style={{ maxWidth: '450px', marginTop: '8vh', flex: 1 }}>
        <div className="glass" style={{ padding: '2.5rem' }}>
          <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Student Login</h2>
          
          {error && (
            <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', color: '#ef4444', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertCircle size={18} />
              <span style={{ fontSize: '0.9rem' }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'grid', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ paddingLeft: '40px' }}
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingLeft: '40px' }}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
              <LogIn size={20} />
              Sign In
            </button>
          </form>

          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              New student? <Link to="/student/register" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 'bold' }}>Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login

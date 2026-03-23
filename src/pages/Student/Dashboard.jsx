import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useExam } from '../../context/ExamContext'
import { useProctoring } from '../../hooks/useProctoring'
import { User, Mail, Camera, Play, LogOut, ShieldCheck, BookOpen } from 'lucide-react'

const StudentDashboard = () => {
  const { user, logoutUser, setCurrentExam } = useExam()
  const navigate = useNavigate()
  const onViolation = React.useCallback((reason) => {
    console.warn("Proctoring violation:", reason);
  }, []);

  const { startCamera, stream, cameraError, videoRef } = useProctoring(onViolation);

  useEffect(() => {
    if (!user) {
      navigate('/student/login')
      return;
    }
    // Automatically switch on camera after login
    startCamera()
  }, [user, navigate])

  const handleStartExam = () => {
    setCurrentExam({ 
      studentName: user.name, 
      email: user.email, 
      department: user.department,
      startTime: new Date() 
    })
    navigate('/student/setup')
  }

  const handleLogout = () => {
    logoutUser()
    navigate('/student/login')
  }

  if (!user) return null;

  return (
    <div className="container" style={{ maxWidth: '1000px', marginTop: '5vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem' }}>Welcome, {user.name}</h1>
          <p style={{ color: 'var(--text-muted)' }}>You are logged in to the Sahrdaya Entrance Portal.</p>
        </div>
        <button onClick={handleLogout} className="btn btn-outline" style={{ color: '#ef4444', borderColor: '#ef4444' }}>
          <LogOut size={18} />
          Logout
        </button>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1.5fr' }}>
        {/* Basic Details Card */}
        <div className="glass" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
            <ShieldCheck size={28} color="var(--primary)" />
            <h2 style={{ fontSize: '1.5rem' }}>Basic Details</h2>
          </div>
          
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.3rem' }}>FULL NAME</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <User size={20} color="var(--primary)" />
                <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{user.name}</span>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.3rem' }}>EMAIL ADDRESS</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={20} color="var(--primary)" />
                <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{user.email}</span>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.3rem' }}>DEPARTMENT</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <BookOpen size={20} color="var(--primary)" />
                <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{user.department}</span>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '3rem' }}>
            <button onClick={handleStartExam} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '15px', fontSize: '1.1rem' }}>
              <Play size={20} />
              Proceed to Exam
            </button>
          </div>
        </div>

        {/* Camera Preview Card */}
        <div className="glass" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
            <Camera size={28} color="var(--primary)" />
            <h2 style={{ fontSize: '1.5rem' }}>Proctoring Preview</h2>
          </div>

          <div className="glass" style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#000', borderRadius: '12px', minHeight: '300px' }}>
            {stream ? (
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }} 
              />
            ) : (
              <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', padding: '2rem', textAlign: 'center' }}>
                <Camera size={64} style={{ marginBottom: '1.5rem', opacity: 0.3 }} />
                {cameraError ? (
                  <div>
                    <p style={{ color: '#ef4444', marginBottom: '1rem' }}>{cameraError}</p>
                    <button onClick={startCamera} className="btn btn-outline" style={{ margin: '0 auto', scale: '0.8' }}>Retry Camera</button>
                  </div>
                ) : (
                  <p>Initializing camera...</p>
                )}
              </div>
            )}
            
            {stream && (
              <div style={{ position: 'absolute', bottom: '15px', right: '15px', background: 'rgba(34, 197, 94, 0.8)', padding: '6px 12px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem' }}>
                <div style={{ width: '8px', height: '8px', background: '#fff', borderRadius: '50%', animation: 'pulse 1.5s infinite' }}></div>
                LIVE FEED ACTIVE
              </div>
            )}
          </div>
          
          <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            * This camera feed will be monitored during the entrance exam. Ensure you are in a well-lit environment.
          </p>
        </div>
      </div>

      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(1.2); }
            100% { opacity: 1; transform: scale(1); }
          }
        `}
      </style>
    </div>
  )
}

export default StudentDashboard

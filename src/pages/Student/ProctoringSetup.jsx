import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProctoring } from '../../hooks/useProctoring'
import { Camera, Maximize, AlertCircle, CheckCircle2 } from 'lucide-react'

const StudentProctoring = () => {
  const navigate = useNavigate()
  const onViolation = React.useCallback((reason) => {
    alert(`Proctoring Violation: ${reason}`);
    navigate('/student/login');
  }, [navigate]);

  const { startCamera, stream, cameraError, videoRef } = useProctoring(onViolation);
  const [isFullscreenReady, setIsFullscreenReady] = useState(false)

  useEffect(() => {
    startCamera()
  }, [])

  const enterFullscreen = async () => {
    try {
      await document.documentElement.requestFullscreen()
      setIsFullscreenReady(true)
    } catch (err) {
      alert("Please allow full screen to proceed.")
    }
  }

  const handleStartExam = () => {
    if (stream && isFullscreenReady) {
      navigate('/student/exam')
    }
  }

  return (
    <div className="container" style={{ maxWidth: '800px', marginTop: '5vh' }}>
      <div className="glass" style={{ padding: '2rem' }}>
        <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Proctoring System Setup</h1>
        
        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div>
            <h3>Security Guidelines</h3>
            <ul style={{ color: 'var(--text-muted)', lineHeight: '1.8', marginTop: '1rem' }}>
              <li>Camera must remain ON at all times.</li>
              <li>Face must be clearly visible.</li>
              <li>No tab switching allowed.</li>
              <li>Leaving full-screen will terminate exam.</li>
              <li>Ensure a quiet environment.</li>
            </ul>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <div className="glass" style={{ width: '100%', aspectRatio: '4/3', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginBottom: '1rem' }}>
              {!window.isSecureContext ? (
                  <div style={{ padding: '2rem', color: '#ef4444' }}>
                      <AlertCircle size={48} style={{ marginBottom: '1rem' }} />
                      <p><strong>Secure Context Required</strong></p>
                      <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Camera access requires HTTPS or localhost.</p>
                  </div>
              ) : stream ? (
                <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }} />
              ) : (
                <div style={{ color: 'var(--text-muted)', padding: '2rem' }}>
                  <Camera size={48} style={{ marginBottom: '1rem' }} />
                  <p>{cameraError ? `Error: ${cameraError}` : 'Awaiting Camera Access...'}</p>
                  {cameraError && (
                      <button className="btn btn-primary" onClick={startCamera} style={{ marginTop: '1rem', scale: '0.8' }}>
                          Retry
                      </button>
                  )}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}>
              {stream ? <CheckCircle2 size={16} color="#22c55e" /> : <AlertCircle size={16} color="#ef4444" />}
              <span style={{ fontSize: '0.875rem' }}>Camera Status: {stream ? 'Connected' : 'Disconnected'}</span>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '3rem', borderTop: '1px solid var(--border)', paddingTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn btn-outline" onClick={enterFullscreen} disabled={isFullscreenReady}>
            <Maximize size={20} />
            {isFullscreenReady ? 'Full Screen Enabled' : 'Enable Full Screen'}
          </button>
          
          <button 
            className="btn btn-primary" 
            onClick={handleStartExam} 
            disabled={!stream || !isFullscreenReady}
            style={{ opacity: (!stream || !isFullscreenReady) ? 0.5 : 1 }}
          >
            Start Entrance Exam
          </button>
        </div>
      </div>
    </div>
  )
}

export default StudentProctoring

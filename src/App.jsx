import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { ExamProvider } from './context/ExamContext'
import StudentLogin from './pages/Student/Login'
import StudentRegister from './pages/Student/Register'
import StudentDashboard from './pages/Student/Dashboard'
import StudentProctoring from './pages/Student/ProctoringSetup'
import ExamModule from './pages/Student/Exam'
import ExamResult from './pages/Student/Result'
import AdminDashboard from './pages/Admin/Dashboard'
import QuestionManager from './pages/Admin/ManageQuestions'
import AdminLogin from './pages/Admin/Login'
import { LayoutDashboard, GraduationCap, LogOut } from 'lucide-react'
import { useExam } from './context/ExamContext'
import { Navigate } from 'react-router-dom'

const ProtectedAdminRoute = ({ children }) => {
  const { admin } = useExam()
  if (!admin) return <Navigate to="/admin/login" />
  return children
}

const Home = () => {
  const { user, admin } = useExam()
  return (
    <div className="container" style={{ textAlign: 'center', marginTop: '10vh' }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: 800 }}>Sahrdaya Entrance Exam</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '4rem' }}>Secure Proctored Examination Portal</p>
      
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', maxWidth: '900px', margin: '0 auto' }}>
        <Link to={user ? "/student/dashboard" : "/student/login"} className="glass" style={{ padding: '3rem', textDecoration: 'none', color: 'inherit', transition: 'transform 0.2s' }}>
          <GraduationCap size={64} color="#6366f1" style={{ marginBottom: '1.5rem' }} />
          <h2>Student Portal</h2>
          <p className="text-muted">Register and take your proctored entrance exam.</p>
        </Link>
        <Link to={admin ? "/admin" : "/admin/login"} className="glass" style={{ padding: '3rem', textDecoration: 'none', color: 'inherit', transition: 'transform 0.2s' }}>
          <LayoutDashboard size={64} color="#f43f5e" style={{ marginBottom: '1.5rem' }} />
          <h2>Admin Portal</h2>
          <p className="text-muted">Manage questions, candidates, and view proctored results.</p>
        </Link>
      </div>
    </div>
  )
}

const App = () => {
  return (
    <ExamProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Student Routes */}
          <Route path="/student" element={<StudentLogin />} />
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/student/register" element={<StudentRegister />} />
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/setup" element={<StudentProctoring />} />
          <Route path="/student/exam" element={<ExamModule />} />
          <Route path="/student/result" element={<ExamResult />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedAdminRoute><AdminDashboard /></ProtectedAdminRoute>} />
          <Route path="/admin/questions" element={<ProtectedAdminRoute><QuestionManager /></ProtectedAdminRoute>} />
        </Routes>
      </Router>
    </ExamProvider>
  )
}

export default App

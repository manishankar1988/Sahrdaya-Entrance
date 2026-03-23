import React from 'react'
import { Link } from 'react-router-dom'
import { useExam } from '../../context/ExamContext'
import { PlusCircle, List, Users, Calendar, ArrowUpRight, BarChart3, LogOut } from 'lucide-react'

const AdminDashboard = () => {
  const { questions, results, logoutAdmin } = useExam()

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem' }}>Admin Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/admin/questions" className="btn btn-primary">
            <PlusCircle size={18} /> Manage Questions
          </Link>
          <button onClick={logoutAdmin} className="btn btn-outline" style={{ color: '#ef4444', borderColor: '#ef4444' }}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: '3rem' }}>
        <div className="glass" style={{ padding: '1.5rem' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <List size={16} /> Total Questions
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800 }}>{questions.length}</div>
        </div>
        <div className="glass" style={{ padding: '1.5rem' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={16} /> Total Candidates
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800 }}>{results.length}</div>
        </div>
        <div className="glass" style={{ padding: '1.5rem' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart3 size={16} /> Avg. Score
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800 }}>
            {results.length > 0 ? (results.reduce((acc, r) => acc + (r.score/r.total), 0) / results.length * 100).toFixed(1) : 0}%
          </div>
        </div>
        <div className="glass" style={{ padding: '1.5rem' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={16} /> Last Exam
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 600 }}>
            {results.length > 0 ? new Date(results[results.length-1].date).toLocaleDateString() : 'N/A'}
          </div>
        </div>
      </div>

      <div className="glass" style={{ padding: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Users size={24} color="var(--primary)" /> Recent Results
        </h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                    <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Candidate Name</th>
                    <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Score</th>
                    <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Percentage</th>
                    <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Date</th>
                    <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Action</th>
                </tr>
            </thead>
            <tbody>
                {results.length === 0 ? (
                    <tr>
                        <td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                            No results found yet.
                        </td>
                    </tr>
                ) : (
                    results.slice().reverse().map(r => (
                        <tr key={r.id} style={{ borderBottom: '1px solid var(--border)' }}>
                            <td style={{ padding: '1rem', fontWeight: 600 }}>{r.studentName}</td>
                            <td style={{ padding: '1rem' }}>{r.score} / {r.total}</td>
                            <td style={{ padding: '1rem' }}>
                                <span style={{ 
                                    padding: '4px 10px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 700,
                                    background: (r.score/r.total) >= 0.5 ? 'rgba(34, 197, 94, 0.1)' : 'rgba(244, 63, 94, 0.1)',
                                    color: (r.score/r.total) >= 0.5 ? '#22c55e' : '#f43f5e'
                                }}>
                                    {((r.score/r.total)*100).toFixed(0)}%
                                </span>
                            </td>
                            <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{new Date(r.date).toLocaleString()}</td>
                            <td style={{ padding: '1rem' }}>
                                <button className="btn btn-outline" style={{ padding: '6px' }}>
                                    <ArrowUpRight size={16} />
                                </button>
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminDashboard

import React, { useState } from 'react'

function Activity2() {
  const [studentName, setStudentName] = useState('')
  const [score, setScore] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const s = {
    container: { maxWidth: '680px', margin: '40px auto', padding: '0 16px 60px' },
    card: {
      background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '12px',
      padding: '32px 36px', boxShadow: '0 2px 20px rgba(220, 38, 38, 0.15)',
    },
    title: { fontSize: '22px', fontWeight: 700, color: '#ffffff', margin: '0 0 6px' },
    subtitle: {
      fontSize: '13px', color: '#6b7280', fontStyle: 'italic',
      margin: '0 0 28px', borderBottom: '1px solid #2a2a2a', paddingBottom: '16px',
    },
    formSection: { display: 'flex', flexDirection: 'column', gap: '18px' },
    formGroup: { display: 'flex', flexDirection: 'column', gap: '6px', textAlign: 'left' },
    label: { fontSize: '14px', fontWeight: 600, color: '#d1d5db' },
    input: {
      padding: '10px 14px', border: '1px solid #3a3a3a', borderRadius: '8px',
      fontSize: '15px', color: '#f1f1f1', background: '#111111',
      width: '100%', boxSizing: 'border-box',
    },
    btnGroup: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '4px' },
    btnPrimary: {
      padding: '10px 22px', border: 'none', borderRadius: '8px',
      fontSize: '14px', fontWeight: 600, cursor: 'pointer',
      backgroundColor: '#dc2626', color: '#ffffff',
    },
    btnSecondary: {
      padding: '10px 22px', border: '1px solid #3a3a3a', borderRadius: '8px',
      fontSize: '14px', fontWeight: 600, cursor: 'pointer',
      backgroundColor: '#2a2a2a', color: '#d1d5db',
    },
    panelError: {
      marginTop: '24px', padding: '20px 24px', borderRadius: '10px',
      background: '#1f0a0a', border: '1px solid #7f1d1d', color: '#f87171',
    },
    panelSuccess: {
      marginTop: '24px', padding: '20px 24px', borderRadius: '10px',
      background: '#111111', border: '1px solid #dc2626', color: '#f1f1f1', textAlign: 'left',
    },
    panelH2: { fontSize: '17px', margin: '0 0 14px', color: '#ef4444' },
    table: { width: '100%', borderCollapse: 'collapse', marginTop: '8px' },
    tdLabel: {
      padding: '8px 12px', fontSize: '14px',
      borderBottom: '1px solid #2a2a2a', width: '180px', color: '#9ca3af',
    },
    tdValue: { padding: '8px 12px', fontSize: '14px', borderBottom: '1px solid #2a2a2a', color: '#f1f1f1' },
    infoBox: {
      marginTop: '24px', background: '#111111', border: '1px solid #2a2a2a',
      borderRadius: '8px', padding: '16px 20px', textAlign: 'left',
    },
    infoH3: {
      fontSize: '14px', fontWeight: 700, color: '#ef4444',
      margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.5px',
    },
    infoUl: { margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#9ca3af', lineHeight: 1.8 },
  }

  const badgeColors = {
    Excellent:   { background: '#14532d', color: '#86efac' },
    'Very Good': { background: '#1e3a5f', color: '#93c5fd' },
    Good:        { background: '#164e63', color: '#7dd3fc' },
    Passed:      { background: '#713f12', color: '#fde68a' },
    Failed:      { background: '#7f1d1d', color: '#fca5a5' },
  }

  const getRemarks = (n) => {
    if (n >= 90 && n <= 100) return 'Excellent'
    else if (n >= 85 && n <= 89) return 'Very Good'
    else if (n >= 80 && n <= 84) return 'Good'
    else if (n >= 75 && n <= 79) return 'Passed'
    else return 'Failed'
  }

  const handleEvaluate = () => {
    setResult(null); setError('')
    if (studentName.trim() === '') { setError('Please enter the student name.'); return }
    if (score === '' || isNaN(score)) { setError('Please enter a valid numeric score.'); return }
    const n = Number(score)
    if (n < 0 || n > 100) { setError('Invalid score. Score must be between 0 and 100.'); return }
    setResult({ name: studentName.trim(), score: n, remarks: getRemarks(n) })
  }

  const handleClear = () => { setStudentName(''); setScore(''); setResult(null); setError('') }

  return (
    <div style={s.container}>
      <div style={s.card}>
        <h1 style={s.title}>Activity 2 – Student Grade Evaluation</h1>
        <p style={s.subtitle}>
          Demonstrates: useState, onChange, onClick, input validation, if/else if/else, conditional rendering
        </p>

        <div style={s.formSection}>
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="student-name">Student Name</label>
            <input id="student-name" type="text" placeholder="Enter student name"
              value={studentName} onChange={(e) => setStudentName(e.target.value)} style={s.input} />
          </div>
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="score">Score (0–100)</label>
            <input id="score" type="number" placeholder="Enter score"
              value={score} onChange={(e) => setScore(e.target.value)} style={s.input} />
          </div>
          <div style={s.btnGroup}>
            <button id="evaluate-btn" style={s.btnPrimary} onClick={handleEvaluate}>Evaluate</button>
            <button id="clear-btn-a2" style={s.btnSecondary} onClick={handleClear}>Clear</button>
          </div>
        </div>

        {error && <div style={s.panelError}><p style={{ margin: 0 }}>{error}</p></div>}

        {result && !error && (
          <div style={s.panelSuccess}>
            <h2 style={s.panelH2}>Evaluation Result</h2>
            <table style={s.table}>
              <tbody>
                <tr>
                  <td style={s.tdLabel}><strong>Student Name</strong></td>
                  <td style={s.tdValue}>{result.name}</td>
                </tr>
                <tr>
                  <td style={s.tdLabel}><strong>Score</strong></td>
                  <td style={s.tdValue}>{result.score}</td>
                </tr>
                <tr>
                  <td style={{ ...s.tdLabel, borderBottom: 'none' }}><strong>Remarks</strong></td>
                  <td style={{ ...s.tdValue, borderBottom: 'none' }}>
                    <span style={{
                      display: 'inline-block', padding: '4px 12px', borderRadius: '20px',
                      fontSize: '13px', fontWeight: 600, ...badgeColors[result.remarks]
                    }}>
                      {result.remarks}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div style={s.infoBox}>
          <h3 style={s.infoH3}>Grade Scale</h3>
          <ul style={s.infoUl}>
            <li>90–100 → Excellent</li>
            <li>85–89 → Very Good</li>
            <li>80–84 → Good</li>
            <li>75–79 → Passed</li>
            <li>Below 75 → Failed</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Activity2

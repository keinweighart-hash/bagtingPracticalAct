import React, { useState } from 'react'

function Activity5() {
  const [employeeName, setEmployeeName] = useState('')
  const [timeIn, setTimeIn] = useState('')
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
    hint: { fontSize: '13px', color: '#6b7280', marginTop: '4px' },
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
    panelOnTime: {
      marginTop: '24px', padding: '20px 24px', borderRadius: '10px',
      background: '#111111', border: '1px solid #16a34a', color: '#f1f1f1', textAlign: 'left',
    },
    panelLate: {
      marginTop: '24px', padding: '20px 24px', borderRadius: '10px',
      background: '#111111', border: '1px solid #d97706', color: '#f1f1f1', textAlign: 'left',
    },
    panelVeryLate: {
      marginTop: '24px', padding: '20px 24px', borderRadius: '10px',
      background: '#1f0a0a', border: '1px solid #dc2626', color: '#f1f1f1', textAlign: 'left',
    },
    panelH2: { fontSize: '17px', margin: '0 0 14px', color: '#ef4444' },
    table: { width: '100%', borderCollapse: 'collapse', marginTop: '8px' },
    tdLabel: { padding: '8px 12px', fontSize: '14px', borderBottom: '1px solid #2a2a2a', width: '180px', color: '#9ca3af' },
    tdValue: { padding: '8px 12px', fontSize: '14px', borderBottom: '1px solid #2a2a2a', color: '#f1f1f1' },
    tdLast: { padding: '8px 12px', fontSize: '14px', borderBottom: 'none', width: '180px', color: '#9ca3af' },
    tdLastVal: { padding: '8px 12px', fontSize: '14px', borderBottom: 'none', color: '#f1f1f1' },
    infoBox: {
      marginTop: '24px', background: '#111111', border: '1px solid #2a2a2a',
      borderRadius: '8px', padding: '16px 20px', textAlign: 'left',
    },
    infoH3: { fontSize: '14px', fontWeight: 700, color: '#ef4444', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.5px' },
    infoUl: { margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#9ca3af', lineHeight: 1.8 },
    infoNote: { fontSize: '12px', color: '#6b7280', marginTop: '8px', fontStyle: 'italic' },
  }

  const badgeOnTime   = { display: 'inline-block', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, background: '#14532d', color: '#86efac' }
  const badgeLate     = { display: 'inline-block', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, background: '#713f12', color: '#fde68a' }
  const badgeVeryLate = { display: 'inline-block', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, background: '#7f1d1d', color: '#fca5a5' }

  const getBadge = (status) => {
    if (status === 'On Time') return badgeOnTime
    if (status === 'Late') return badgeLate
    return badgeVeryLate
  }

  const getPanel = (status) => {
    if (status === 'On Time') return s.panelOnTime
    if (status === 'Late') return s.panelLate
    return s.panelVeryLate
  }

  const checkAttendance = () => {
    setResult(null); setError('')
    if (employeeName.trim() === '') { setError('Please enter the employee name.'); return }
    if (timeIn === '' || isNaN(timeIn)) { setError('Please enter a valid numeric Time In value.'); return }
    const time = Number(timeIn)
    if (time < 0) { setError('Time In cannot be negative.'); return }
    let status, followUp
    if (time <= 7) {
      status = 'On Time'; followUp = 'Status: On Time – Good job!'
    } else if (time > 7 && time <= 8) {
      status = 'Late'; followUp = 'Status: Late – Please be on time tomorrow.'
    } else {
      status = 'Very Late'; followUp = 'Status: Very Late – Report to your supervisor.'
    }
    setResult({ name: employeeName.trim(), timeIn: time, status, followUp })
  }

  const handleReset = () => { setEmployeeName(''); setTimeIn(''); setResult(null); setError('') }

  return (
    <div style={s.container}>
      <div style={s.card}>
        <h1 style={s.title}>Activity 5 – Employee Attendance Checker</h1>
        <p style={s.subtitle}>
          Demonstrates: multiple useState, onChange, onClick, numeric validation, if/else if/else, conditional rendering
        </p>

        <div style={s.formSection}>
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="employee-name">Employee Name</label>
            <input id="employee-name" type="text" placeholder="Enter employee name"
              value={employeeName} onChange={(e) => setEmployeeName(e.target.value)} style={s.input} />
          </div>
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="time-in">Time In (decimal format)</label>
            <input id="time-in" type="number" step="0.1" placeholder="e.g., 7.5 = 7:30 AM"
              value={timeIn} onChange={(e) => setTimeIn(e.target.value)} style={s.input} />
            <small style={s.hint}>Example: 7 = 7:00 AM, 7.5 = 7:30 AM, 8.5 = 8:30 AM</small>
          </div>
          <div style={s.btnGroup}>
            <button id="check-attendance-btn" style={s.btnPrimary} onClick={checkAttendance}>Check Attendance</button>
            <button id="reset-btn-a5" style={s.btnSecondary} onClick={handleReset}>Reset</button>
          </div>
        </div>

        {error && <div style={s.panelError}><p style={{ margin: 0 }}>{error}</p></div>}

        {result && !error && (
          <div style={getPanel(result.status)}>
            <h2 style={s.panelH2}>Attendance Report</h2>
            <table style={s.table}>
              <tbody>
                <tr>
                  <td style={s.tdLabel}><strong>Employee Name</strong></td>
                  <td style={s.tdValue}>{result.name}</td>
                </tr>
                <tr>
                  <td style={s.tdLabel}><strong>Time In</strong></td>
                  <td style={s.tdValue}>{result.timeIn} (decimal)</td>
                </tr>
                <tr>
                  <td style={s.tdLabel}><strong>Attendance Status</strong></td>
                  <td style={s.tdValue}>
                    <span style={getBadge(result.status)}>{result.status}</span>
                  </td>
                </tr>
                <tr>
                  <td style={s.tdLast}><strong>Follow-up Message</strong></td>
                  <td style={s.tdLastVal}>{result.followUp}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div style={s.infoBox}>
          <h3 style={s.infoH3}>Attendance Conditions</h3>
          <ul style={s.infoUl}>
            <li>Time In ≤ 7 → On Time</li>
            <li>Time In &gt; 7 and ≤ 8 → Late</li>
            <li>Time In &gt; 8 → Very Late</li>
          </ul>
          <p style={s.infoNote}>Time format uses decimal numbers (e.g., 8.5 = 8:30 AM)</p>
        </div>
      </div>
    </div>
  )
}

export default Activity5

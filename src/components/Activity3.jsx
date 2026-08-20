import React, { useState } from 'react'

function Activity3() {
  const [password, setPassword] = useState('')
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
    charCount: { fontSize: '12px', color: '#6b7280', marginTop: '4px' },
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
    strengthMsg: { fontSize: '15px', fontWeight: 600, margin: '0 0 12px', color: '#f1f1f1' },
    barsRow: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', flexWrap: 'wrap' },
    barsLabel: { fontSize: '14px', fontWeight: 600, color: '#d1d5db', margin: 0 },
    barsWrap: { display: 'flex', gap: '5px' },
    bar: { width: '50px', height: '10px', borderRadius: '5px', background: '#2a2a2a' },
    lengthNote: { fontSize: '13px', color: '#6b7280', margin: 0 },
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

  const barColor = { weak: '#dc2626', medium: '#f59e0b', strong: '#16a34a' }
  const badgeStyle = {
    weak: { background: '#7f1d1d', color: '#fca5a5' },
    medium: { background: '#713f12', color: '#fde68a' },
    strong: { background: '#14532d', color: '#86efac' },
  }

  const checkPassword = () => {
    setError(''); setResult(null)
    if (password === '') { setError('Please enter a password.'); return }
    const len = password.length
    let strength, message, level
    if (len < 6) {
      strength = 'weak'; message = 'Status: Weak – Create a stronger password.'; level = 1
    } else if (len <= 9) {
      strength = 'medium'; message = 'Status: Medium – Your password is acceptable.'; level = 2
    } else {
      strength = 'strong'; message = 'Status: Strong – You can use this password.'; level = 3
    }
    setResult({ strength, message, level, length: len })
  }

  const handleClear = () => { setPassword(''); setResult(null); setError('') }

  return (
    <div style={s.container}>
      <div style={s.card}>
        <h1 style={s.title}>Activity 3 – Password Strength Checker</h1>
        <p style={s.subtitle}>
          Demonstrates: useState, onChange, onClick, String.length, if/else if/else, conditional rendering
        </p>

        <div style={s.formSection}>
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="password-check">Password</label>
            <input id="password-check" type="text" placeholder="Enter password to check"
              value={password} onChange={(e) => setPassword(e.target.value)} style={s.input} />
            {password && <small style={s.charCount}>Characters: {password.length}</small>}
          </div>
          <div style={s.btnGroup}>
            <button id="check-password-btn" style={s.btnPrimary} onClick={checkPassword}>Check Password</button>
            <button id="clear-btn-a3" style={s.btnSecondary} onClick={handleClear}>Clear</button>
          </div>
        </div>

        {error && <div style={s.panelError}><p style={{ margin: 0 }}>{error}</p></div>}

        {result && !error && (
          <div style={s.panelSuccess}>
            <h2 style={s.panelH2}>Password Strength Result</h2>
            <p style={s.strengthMsg}>{result.message}</p>
            <div style={s.barsRow}>
              <p style={s.barsLabel}>Strength Level:</p>
              <div style={s.barsWrap}>
                <div style={{ ...s.bar, background: result.level >= 1 ? barColor[result.strength] : '#2a2a2a' }} />
                <div style={{ ...s.bar, background: result.level >= 2 ? barColor[result.strength] : '#2a2a2a' }} />
                <div style={{ ...s.bar, background: result.level >= 3 ? barColor[result.strength] : '#2a2a2a' }} />
              </div>
              <span style={{
                display: 'inline-block', padding: '3px 10px', borderRadius: '12px',
                fontSize: '14px', fontWeight: 700, ...badgeStyle[result.strength]
              }}>
                {result.strength.charAt(0).toUpperCase() + result.strength.slice(1)}
              </span>
            </div>
            <p style={s.lengthNote}>Password length: {result.length} character(s)</p>
          </div>
        )}

        <div style={s.infoBox}>
          <h3 style={s.infoH3}>Strength Criteria</h3>
          <ul style={s.infoUl}>
            <li>Empty → Please enter a password</li>
            <li>Less than 6 characters → Weak</li>
            <li>6–9 characters → Medium</li>
            <li>10 or more characters → Strong</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Activity3

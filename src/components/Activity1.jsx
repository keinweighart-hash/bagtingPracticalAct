import React, { useState } from 'react'

const VALID_USERNAME = 'admin'
const VALID_PASSWORD = 'password123'

function Activity1() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const s = {
    container: { maxWidth: '680px', margin: '40px auto', padding: '0 16px 60px' },
    card: {
      background: '#1a1a1a',
      border: '1px solid #2a2a2a',
      borderRadius: '12px',
      padding: '32px 36px',
      boxShadow: '0 2px 20px rgba(220, 38, 38, 0.15)',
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
    btnDanger: {
      padding: '10px 22px', border: '2px solid #dc2626', borderRadius: '8px',
      fontSize: '14px', fontWeight: 600, cursor: 'pointer',
      backgroundColor: 'transparent', color: '#ef4444',
    },
    hint: { fontSize: '13px', color: '#6b7280', marginTop: '4px' },
    panelSuccess: {
      marginTop: '24px', padding: '20px 24px', borderRadius: '10px',
      background: '#111111', border: '1px solid #dc2626', color: '#f87171', textAlign: 'center',
    },
    panelError: {
      marginTop: '24px', padding: '20px 24px', borderRadius: '10px',
      background: '#1f0a0a', border: '1px solid #7f1d1d', color: '#f87171',
    },
    panelMsg: { margin: '4px 0', fontSize: '15px' },
    welcomeH2: { fontSize: '20px', margin: '0 0 10px', color: '#ef4444' },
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

  const handleLogin = () => {
    if (username === '' && password === '') {
      setMessage('Please enter username and password.')
      return
    }
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      setMessage('Login successful!')
      setIsLoggedIn(true)
    } else {
      setMessage('Invalid username or password.')
    }
  }

  const handleLogout = () => {
    setUsername(''); setPassword(''); setMessage(''); setIsLoggedIn(false)
  }

  return (
    <div style={s.container}>
      <div style={s.card}>
        <h1 style={s.title}>Activity 1 – Login Authentication</h1>
        <p style={s.subtitle}>
          Demonstrates: useState, form events, input validation, if/else, conditional rendering
        </p>

        {!isLoggedIn && (
          <div style={s.formSection}>
            <div style={s.formGroup}>
              <label style={s.label} htmlFor="username">Username</label>
              <input id="username" type="text" placeholder="Enter username"
                value={username} onChange={(e) => setUsername(e.target.value)} style={s.input} />
            </div>
            <div style={s.formGroup}>
              <label style={s.label} htmlFor="password">Password</label>
              <input id="password" type="password" placeholder="Enter password"
                value={password} onChange={(e) => setPassword(e.target.value)} style={s.input} />
            </div>
            <p style={s.hint}>
              Hint: username = <strong style={{ color: '#ef4444' }}>admin</strong>, password = <strong style={{ color: '#ef4444' }}>password123</strong>
            </p>
            <div style={s.btnGroup}>
              <button id="login-btn" style={s.btnPrimary} onClick={handleLogin}>Login</button>
            </div>
            {message && (
              <div style={message === 'Login successful!' ? s.panelSuccess : s.panelError}>
                <p style={s.panelMsg}>{message}</p>
              </div>
            )}
          </div>
        )}

        {isLoggedIn && (
          <div style={s.panelSuccess}>
            <h2 style={s.welcomeH2}>Welcome, {username}!</h2>
            <p style={s.panelMsg}>{message}</p>
            <p style={s.panelMsg}>You are now logged in.</p>
            <br />
            <button id="logout-btn" style={s.btnDanger} onClick={handleLogout}>Logout</button>
          </div>
        )}

        <div style={s.infoBox}>
          <h3 style={s.infoH3}>Credentials</h3>
          <ul style={s.infoUl}>
            <li>Username: admin</li>
            <li>Password: password123</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Activity1

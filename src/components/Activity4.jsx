import React, { useState } from 'react'

function Activity4() {
  const [customerName, setCustomerName] = useState('')
  const [consumption, setConsumption] = useState('')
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
    panelNormal: {
      marginTop: '24px', padding: '20px 24px', borderRadius: '10px',
      background: '#111111', border: '1px solid #dc2626', color: '#f1f1f1', textAlign: 'left',
    },
    panelHigh: {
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

  const calculateBill = () => {
    setResult(null); setError('')
    if (customerName.trim() === '') { setError('Please enter the customer name.'); return }
    if (consumption === '' || isNaN(consumption)) { setError('Please enter a valid numeric consumption (kWh).'); return }
    const kWh = Number(consumption)
    if (kWh < 0) { setError('Consumption cannot be negative.'); return }
    let rate, rateLabel
    if (kWh <= 100) { rate = 10; rateLabel = '₱10 per kWh (0–100 kWh)' }
    else if (kWh <= 200) { rate = 12; rateLabel = '₱12 per kWh (101–200 kWh)' }
    else if (kWh <= 300) { rate = 15; rateLabel = '₱15 per kWh (201–300 kWh)' }
    else { rate = 18; rateLabel = '₱18 per kWh (Above 300 kWh)' }
    const totalBill = kWh * rate
    const usageStatus = totalBill >= 5000 ? 'High Electricity Usage' : 'Normal Electricity Usage'
    setResult({ name: customerName.trim(), consumption: kWh, rate: rateLabel, totalBill, usageStatus })
  }

  const handleClear = () => { setCustomerName(''); setConsumption(''); setResult(null); setError('') }

  const badgeHigh   = { display: 'inline-block', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, background: '#7f1d1d', color: '#fca5a5' }
  const badgeNormal = { display: 'inline-block', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, background: '#14532d', color: '#86efac' }

  return (
    <div style={s.container}>
      <div style={s.card}>
        <h1 style={s.title}>Activity 4 – Electricity Bill Calculator</h1>
        <p style={s.subtitle}>
          Demonstrates: useState, onChange, onClick, numeric input, calculations, multiple conditions, conditional rendering
        </p>

        <div style={s.formSection}>
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="customer-name">Customer Name</label>
            <input id="customer-name" type="text" placeholder="Enter customer name"
              value={customerName} onChange={(e) => setCustomerName(e.target.value)} style={s.input} />
          </div>
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="consumption">Consumption (kWh)</label>
            <input id="consumption" type="number" placeholder="Enter consumption in kWh"
              value={consumption} onChange={(e) => setConsumption(e.target.value)} style={s.input} />
          </div>
          <div style={s.btnGroup}>
            <button id="calculate-bill-btn" style={s.btnPrimary} onClick={calculateBill}>Calculate Bill</button>
            <button id="clear-btn-a4" style={s.btnSecondary} onClick={handleClear}>Clear</button>
          </div>
        </div>

        {error && <div style={s.panelError}><p style={{ margin: 0 }}>{error}</p></div>}

        {result && !error && (
          <div style={result.totalBill >= 5000 ? s.panelHigh : s.panelNormal}>
            <h2 style={s.panelH2}>Bill Summary</h2>
            <table style={s.table}>
              <tbody>
                <tr>
                  <td style={s.tdLabel}><strong>Customer Name</strong></td>
                  <td style={s.tdValue}>{result.name}</td>
                </tr>
                <tr>
                  <td style={s.tdLabel}><strong>Consumption</strong></td>
                  <td style={s.tdValue}>{result.consumption} kWh</td>
                </tr>
                <tr>
                  <td style={s.tdLabel}><strong>Rate Applied</strong></td>
                  <td style={s.tdValue}>{result.rate}</td>
                </tr>
                <tr>
                  <td style={s.tdLabel}><strong>Total Bill</strong></td>
                  <td style={{ ...s.tdValue, fontSize: '18px', fontWeight: 700, color: '#ef4444' }}>
                    ₱{result.totalBill.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                </tr>
                <tr>
                  <td style={s.tdLast}><strong>Usage Status</strong></td>
                  <td style={s.tdLastVal}>
                    <span style={result.totalBill >= 5000 ? badgeHigh : badgeNormal}>{result.usageStatus}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div style={s.infoBox}>
          <h3 style={s.infoH3}>Electricity Rates</h3>
          <ul style={s.infoUl}>
            <li>0–100 kWh → ₱10 per kWh</li>
            <li>101–200 kWh → ₱12 per kWh</li>
            <li>201–300 kWh → ₱15 per kWh</li>
            <li>Above 300 kWh → ₱18 per kWh</li>
          </ul>
          <p style={s.infoNote}>Bill ≥ ₱5,000 = High Usage | Bill &lt; ₱5,000 = Normal Usage</p>
        </div>
      </div>
    </div>
  )
}

export default Activity4

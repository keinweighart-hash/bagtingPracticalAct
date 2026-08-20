import React from 'react'

function Home() {
  const s = {
    page: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      gap: '40px',
      padding: '60px 80px',
      flexWrap: 'wrap',
      boxSizing: 'border-box',
      position: 'relative',
      overflow: 'hidden',
    },


    orb: {
      position: 'absolute',
      top: '-60px',
      left: '-80px',
      width: '340px',
      height: '340px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(220,38,38,0.18) 0%, transparent 70%)',
      pointerEvents: 'none',
      filter: 'blur(30px)',
      zIndex: 0,
    },


    left: {
      flex: '0 0 240px',
      paddingTop: '8px',
      position: 'relative',
      zIndex: 1,
    },
    name: {
      fontSize: '28px',
      fontWeight: 900,
      color: '#ffffff',
      lineHeight: 1.2,
      margin: '0 0 6px',
      letterSpacing: '-0.5px',
    },
    nameAccent: {
      color: '#dc2626',
      display: 'block',
    },
    subtitle: {
      fontSize: '13px',
      color: '#6b7280',
      margin: '0 0 22px',
      fontStyle: 'italic',
    },
    dividerRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '18px',
    },
    dividerLine: {
      width: '32px', height: '2px',
      background: 'linear-gradient(90deg, #dc2626, transparent)',
      borderRadius: '2px',
    },
    dividerDot: {
      width: '5px', height: '5px', borderRadius: '50%',
      background: '#dc2626', opacity: 0.5,
    },
    description: {
      fontSize: '13px',
      color: '#6b7280',
      lineHeight: 1.85,
      margin: '0 0 28px',
    },
    badge: {
      display: 'inline-block',
      padding: '6px 14px',
      background: 'linear-gradient(135deg, rgba(220,38,38,0.18), rgba(220,38,38,0.06))',
      border: '1px solid rgba(220,38,38,0.35)',
      borderRadius: '6px',
      fontSize: '11px',
      color: '#f87171',
      fontWeight: 600,
      letterSpacing: '0.5px',
    },


    rightCard: {
      flex: '0 0 500px',
      background: 'linear-gradient(160deg, #1a1a1a 0%, #141414 100%)',
      border: '1px solid #272727',
      borderRadius: '16px',
      padding: '28px 28px',
      boxShadow: '0 0 0 1px rgba(220,38,38,0.07), 0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)',
      position: 'relative',
      zIndex: 1,

    },

    cardGlowBar: {
      position: 'absolute',
      top: 0, left: '10%', right: '10%',
      height: '1px',
      background: 'linear-gradient(90deg, transparent, rgba(220,38,38,0.6), transparent)',
      borderRadius: '1px',
    },
    rightHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '18px',
      paddingBottom: '14px',
      borderBottom: '1px solid #1f1f1f',
    },
    rightLabel: {
      fontSize: '11px',
      fontWeight: 700,
      color: '#ef4444',
      textTransform: 'uppercase',
      letterSpacing: '2.5px',
      margin: 0,
    },
    rightCount: {
      fontSize: '11px',
      color: '#3a3a3a',
      fontWeight: 500,
      background: '#1a1a1a',
      border: '1px solid #2a2a2a',
      borderRadius: '20px',
      padding: '2px 10px',
    },
    list: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      marginBottom: '18px',
    },
    item: {
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      background: 'linear-gradient(90deg, rgba(220,38,38,0.05), transparent)',
      border: '1px solid #1e1e1e',
      borderRadius: '10px',
      padding: '12px 14px',
      borderLeft: '2px solid #dc2626',
    },
    number: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '30px',
      height: '30px',
      minWidth: '30px',
      background: 'linear-gradient(135deg, #dc2626, #991b1b)',
      color: '#ffffff',
      borderRadius: '7px',
      fontSize: '12px',
      fontWeight: 800,
      boxShadow: '0 2px 8px rgba(220,38,38,0.35)',
    },
    infoTitle: {
      fontSize: '13px',
      fontWeight: 700,
      color: '#e5e7eb',
      margin: '0 0 2px',
    },
    infoSub: {
      fontSize: '11px',
      color: '#3d3d3d',
      margin: 0,
      lineHeight: 1.5,
    },
    note: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '12px',
      color: '#3a3a3a',
      borderTop: '1px solid #1f1f1f',
      paddingTop: '14px',
      margin: 0,
    },
    noteAccent: {
      color: '#ef4444',
      fontWeight: 600,
    },
  }

  return (
    <div style={s.page}>

      <div style={s.orb}></div>

      <div style={s.left}>
        <h1 style={s.name}>
          Hi, I'm
          <span style={s.nameAccent}>Rohan Clauwie O. Bagting</span>
        </h1>
        <p style={s.subtitle}>React Activity Portal</p>
        <div style={s.dividerRow}>
          <div style={s.dividerLine}></div>
          <div style={s.dividerDot}></div>
        </div>
        <p style={s.description}>
          Five React practical activities demonstrating core concepts including
          useState, event handling, input validation, and conditional rendering.
        </p>
        <span style={s.badge}>React JS · Practical Assessment</span>
      </div>

      <div style={s.rightCard}>
        <div style={s.cardGlowBar}></div>

        <div style={s.rightHeader}>
          <p style={s.rightLabel}>Practical Activities</p>
          <span style={s.rightCount}>5 activities</span>
        </div>

        <div style={s.list}>
          <div style={s.item}>
            <span style={s.number}>1</span>
            <div>
              <h3 style={s.infoTitle}>Login Authentication</h3>
              <p style={s.infoSub}>useState · form events · input validation · if/else</p>
            </div>
          </div>
          <div style={s.item}>
            <span style={s.number}>2</span>
            <div>
              <h3 style={s.infoTitle}>Student Grade Evaluation</h3>
              <p style={s.infoSub}>useState · onChange · onClick · if/else if/else</p>
            </div>
          </div>
          <div style={s.item}>
            <span style={s.number}>3</span>
            <div>
              <h3 style={s.infoTitle}>Password Strength Checker</h3>
              <p style={s.infoSub}>useState · String.length · if/else if/else</p>
            </div>
          </div>
          <div style={s.item}>
            <span style={s.number}>4</span>
            <div>
              <h3 style={s.infoTitle}>Electricity Bill Calculator</h3>
              <p style={s.infoSub}>useState · numeric input · calculations · conditions</p>
            </div>
          </div>
          <div style={s.item}>
            <span style={s.number}>5</span>
            <div>
              <h3 style={s.infoTitle}>Employee Attendance Checker</h3>
              <p style={s.infoSub}>multiple useState · numeric validation · if/else if/else</p>
            </div>
          </div>
        </div>

        <p style={s.note}>
          Use the <span style={s.noteAccent}>Navbar</span> above to navigate between activities.
        </p>
      </div>

    </div>
  )
}

export default Home

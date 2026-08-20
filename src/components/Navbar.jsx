import React from 'react'

function Navbar({ currentPage, setCurrentPage }) {
  const styles = {
    nav: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#0d0d0d',
      padding: '12px 24px',
      flexWrap: 'wrap',
      gap: '10px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 2px 10px rgba(220, 38, 38, 0.3)',
      borderBottom: '2px solid #dc2626',
    },
    brand: {
      color: '#ffffff',
      fontSize: '18px',
      fontWeight: 700,
      letterSpacing: '0.5px',
    },
    ul: {
      listStyle: 'none',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
      margin: 0,
      padding: 0,
    },
    btn: {
      background: 'transparent',
      color: '#a1a1a1',
      border: '2px solid transparent',
      padding: '7px 16px',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: 500,
      cursor: 'pointer',
    },
    btnActive: {
      backgroundColor: '#dc2626',
      color: '#ffffff',
      border: '2px solid #ef4444',
      padding: '7px 16px',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: 600,
      cursor: 'pointer',
    },
  }

  const getBtn = (page) => (currentPage === page ? styles.btnActive : styles.btn)

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>React JS • Practical Activity</div>
      <ul style={styles.ul}>
        <li>
          <button style={getBtn('home')} onClick={() => setCurrentPage('home')}>
            Home
          </button>
        </li>
        <li>
          <button style={getBtn('activity1')} onClick={() => setCurrentPage('activity1')}>
            Activity 1
          </button>
        </li>
        <li>
          <button style={getBtn('activity2')} onClick={() => setCurrentPage('activity2')}>
            Activity 2
          </button>
        </li>
        <li>
          <button style={getBtn('activity3')} onClick={() => setCurrentPage('activity3')}>
            Activity 3
          </button>
        </li>
        <li>
          <button style={getBtn('activity4')} onClick={() => setCurrentPage('activity4')}>
            Activity 4
          </button>
        </li>
        <li>
          <button style={getBtn('activity5')} onClick={() => setCurrentPage('activity5')}>
            Activity 5
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar

import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Activity1 from './components/Activity1'
import Activity2 from './components/Activity2'
import Activity3 from './components/Activity3'
import Activity4 from './components/Activity4'
import Activity5 from './components/Activity5'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const wrapperStyle = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  }

  const mainStyle = {
    flex: 1,
    width: '100%',
    boxSizing: 'border-box',
  }

  return (
    <div style={wrapperStyle}>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <main style={mainStyle}>
        {currentPage === 'home' && <Home />}
        {currentPage === 'activity1' && <Activity1 />}
        {currentPage === 'activity2' && <Activity2 />}
        {currentPage === 'activity3' && <Activity3 />}
        {currentPage === 'activity4' && <Activity4 />}
        {currentPage === 'activity5' && <Activity5 />}
      </main>
    </div>
  )
}

export default App

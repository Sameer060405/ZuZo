import { useState, useEffect, useRef } from 'react'
import './App.css'

const API_BASE = '/api'

const FILTER_OPTIONS = ['All', 'Tools', 'Data', 'Work', 'Admin']

function App() {
  const [cards, setCards] = useState([])
  const [activeFilter, setActiveFilter] = useState('All')
  const [sortBy] = useState('default')
  const [loading, setLoading] = useState(true)
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)

  useEffect(() => {
    fetchCards()
  }, [activeFilter, sortBy])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  const mockCards = [
    { _id: '1', title: 'Analytics', category: 'Tools', letter: 'A', order: 1 },
    { _id: '2', title: 'Dashboard', category: 'Tools', letter: 'D', order: 2 },
    { _id: '3', title: 'Reports', category: 'Data', letter: 'R', order: 3 },
    { _id: '4', title: 'Projects', category: 'Work', letter: 'P', order: 4 },
    { _id: '5', title: 'Tasks', category: 'Work', letter: 'T', order: 5 },
    { _id: '6', title: 'Charts', category: 'Data', letter: 'C', order: 6 },
    { _id: '7', title: 'Settings', category: 'Admin', letter: 'S', order: 7 },
    { _id: '8', title: 'Users', category: 'Admin', letter: 'U', order: 8 },
    { _id: '9', title: 'Files', category: 'Work', letter: 'F', order: 9 },
    { _id: '10', title: 'Logs', category: 'Data', letter: 'L', order: 10 },
    { _id: '11', title: 'Billing', category: 'Admin', letter: 'B', order: 11 },
    { _id: '12', title: 'Support', category: 'Tools', letter: 'S', order: 12 }
  ]

  const fetchCards = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (activeFilter !== 'All') params.append('category', activeFilter)
      if (sortBy !== 'default') params.append('sort', sortBy)
      const url = `${API_BASE}/cards${params.toString() ? '?' + params : ''}`
      const res = await fetch(url)
      if (!res.ok) throw new Error('API not available')
      const data = await res.json()
      setCards(data)
    } catch (err) {
      let filtered = mockCards
      if (activeFilter !== 'All') {
        filtered = mockCards.filter((c) => c.category === activeFilter)
      }
      if (sortBy === 'az') filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title))
      else if (sortBy === 'za') filtered = [...filtered].sort((a, b) => b.title.localeCompare(a.title))
      setCards(filtered)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterClick = (category) => setActiveFilter(category)

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <h1 className="org-name">ZuZo</h1>
          <div className={`profile-wrapper ${profileOpen ? 'open' : ''}`} ref={profileRef}>
            <button
              className="profile-trigger"
              onClick={() => setProfileOpen(!profileOpen)}
              aria-haspopup="true"
              aria-expanded={profileOpen}
            >
              <span className="profile-avatar">U</span>
              <span className="profile-label">Profile</span>
              <svg className="profile-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 4l4 4 4-4" />
              </svg>
            </button>
            {profileOpen && (
              <ul className="profile-dropdown">
                <li><button>My Profile</button></li>
                <li><button>Settings</button></li>
                <li><button>Preferences</button></li>
                <li><button>Help & Support</button></li>
                <li><button>Sign out</button></li>
              </ul>
            )}
          </div>
        </div>
      </header>

      <section className="filter-section">
        <div className="filter-row">
          {FILTER_OPTIONS.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => handleFilterClick(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <main className="cards-section">
        {loading ? (
          <div className="loading">Loading cards...</div>
        ) : (
          <div className="card-grid">
            {cards.map((card) => (
              <div key={card._id} className="card">
                <div className="card-image">
                  <span className="card-letter">{card.letter}</span>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{card.title}</h3>
                  <span className="card-category">{card.category}</span>
                </div>
              </div>
            ))}
          </div>
        )}
        {!loading && cards.length === 0 && (
          <div className="empty-state">
            <p>No cards found. Start the backend and seed the database.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App

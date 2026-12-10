import { useMemo, useState } from 'react'
import './App.css'

const Icon = ({ name, size = 18 }) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    bed: <><path d="M2 4v16M2 9h20v7H2M5 9V6h6a3 3 0 0 1 3 3"/></>,
    activity: <path d="M3 12h4l3-7 4 14 3-7h4"/>,
    chart: <><path d="M3 3v18h18"/><path d="m7 16 4-5 4 3 5-7"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.42 1.42-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.04 1.55V20h-2v-.49A1.7 1.7 0 0 0 12.4 18a1.7 1.7 0 0 0-1.88.34l-.06.06-1.42-1.42.06-.06A1.7 1.7 0 0 0 9.44 15 1.7 1.7 0 0 0 7.9 14H7v-2h.9a1.7 1.7 0 0 0 1.54-1 1.7 1.7 0 0 0-.34-1.88l-.06-.06L10.46 7.64l.06.06A1.7 1.7 0 0 0 12.4 8.04 1.7 1.7 0 0 0 13.44 6.5V6h2v.5A1.7 1.7 0 0 0 16.48 8a1.7 1.7 0 0 0 1.88-.34l.06-.06L19.84 9l-.06.06A1.7 1.7 0 0 0 19.44 11 1.7 1.7 0 0 0 21 12v2h-1.56A1.7 1.7 0 0 0 19.4 15z"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    filter: <path d="M4 5h16l-6 7v5l-4 2v-7z"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    alert: <><path d="M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></>,
    more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const patients = [
  { id: 'PT-10482', name: 'Maya Thompson', initials: 'MT', age: 68, sex: 'F', stage: 'waiting', wait: '1h 24m', location: 'TRIAGE', priority: 'high', acuity: '2', note: 'Chest discomfort', team: 'Dr. Patel', color: 'pink' },
  { id: 'PT-10486', name: 'Robert Chen', initials: 'RC', age: 45, sex: 'M', stage: 'waiting', wait: '42m', location: 'WAITING', priority: 'normal', acuity: '3', note: 'Abdominal pain', team: 'Unassigned', color: 'blue' },
  { id: 'PT-10491', name: 'Elena Garcia', initials: 'EG', age: 29, sex: 'F', stage: 'waiting', wait: '18m', location: 'TRIAGE', priority: 'normal', acuity: '4', note: 'Minor injury', team: 'Dr. Kim', color: 'green' },
  { id: 'PT-10473', name: 'James Wilson', initials: 'JW', age: 52, sex: 'M', stage: 'treatment', wait: '2h 06m', location: 'BED 12', priority: 'high', acuity: '2', note: 'Respiratory distress', team: 'Dr. Patel', color: 'purple' },
  { id: 'PT-10479', name: 'Sarah Miller', initials: 'SM', age: 61, sex: 'F', stage: 'treatment', wait: '1h 38m', location: 'BED 08', priority: 'normal', acuity: '3', note: 'Dehydration', team: 'Dr. Carter', color: 'yellow' },
  { id: 'PT-10488', name: 'David Okafor', initials: 'DO', age: 37, sex: 'M', stage: 'treatment', wait: '55m', location: 'BED 15', priority: 'normal', acuity: '3', note: 'Severe migraine', team: 'Dr. Kim', color: 'orange' },
  { id: 'PT-10469', name: 'Linda Brown', initials: 'LB', age: 74, sex: 'F', stage: 'diagnostics', wait: '3h 12m', location: 'RADIOLOGY', priority: 'high', acuity: '2', note: 'CT scan pending', team: 'Dr. Singh', color: 'pink' },
  { id: 'PT-10481', name: 'Michael Davis', initials: 'MD', age: 56, sex: 'M', stage: 'diagnostics', wait: '1h 50m', location: 'LAB', priority: 'normal', acuity: '3', note: 'Blood panel', team: 'Dr. Carter', color: 'blue' },
  { id: 'PT-10465', name: 'Patricia Moore', initials: 'PM', age: 83, sex: 'F', stage: 'discharge', wait: '4h 41m', location: 'BED 03', priority: 'normal', acuity: '3', note: 'Discharge pending', team: 'Dr. Patel', color: 'green' },
  { id: 'PT-10477', name: 'Anthony Lewis', initials: 'AL', age: 43, sex: 'M', stage: 'discharge', wait: '3h 25m', location: 'BED 19', priority: 'normal', acuity: '4', note: 'Medication review', team: 'Dr. Kim', color: 'purple' },
]

const stages = [
  { id: 'waiting', title: 'Waiting', subtitle: 'Awaiting assessment', tone: 'blue' },
  { id: 'diagnostics', title: 'Diagnostics', subtitle: 'Tests & imaging', tone: 'purple' },
  { id: 'treatment', title: 'In Treatment', subtitle: 'Active care', tone: 'orange' },
  { id: 'discharge', title: 'Ready to Discharge', subtitle: 'Final clearance', tone: 'green' },
]

function App() {
  const [activeNav, setActiveNav] = useState('Flow board')
  const [query, setQuery] = useState('')
  const [stageFilter, setStageFilter] = useState('All stages')
  const [selected, setSelected] = useState(patients[0])

  const filtered = useMemo(() => patients.filter((patient) => {
    const matchesQuery = `${patient.name} ${patient.id}`.toLowerCase().includes(query.toLowerCase())
    const matchesStage = stageFilter === 'All stages' || stageFilter === stages.find((stage) => stage.id === patient.stage)?.title
    return matchesQuery && matchesStage
  }), [query, stageFilter])

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><span>+</span></div>
          <div><strong>Central</strong><span>Health</span></div>
        </div>
        <nav>
          <p className="nav-label">Workspace</p>
          {[
            ['Flow board', 'grid'],
            ['Patients', 'users'],
            ['Capacity', 'bed'],
            ['Live activity', 'activity'],
            ['Analytics', 'chart'],
          ].map(([label, icon]) => (
            <button key={label} className={activeNav === label ? 'nav-item active' : 'nav-item'} onClick={() => setActiveNav(label)}>
              <Icon name={icon} /><span>{label}</span>
              {label === 'Live activity' && <b className="nav-count">12</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><Icon name="settings" /><span>Settings</span></button>
          <div className="profile">
            <div className="avatar">JD</div>
            <div><strong>Jordan Davis</strong><span>Operations Lead</span></div>
            <Icon name="more" />
          </div>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <div className="page-title">
            <h1>Patient Flow</h1>
            <span className="live-dot">Live</span>
          </div>
          <div className="top-actions">
            <label className="search-box">
              <Icon name="search" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search patients..." />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button" aria-label="Notifications"><Icon name="bell" /><span className="notification-dot"/></button>
            <button className="add-button"><Icon name="plus" /> Add patient</button>
          </div>
        </header>

        <div className="content">
          <section className="metric-grid">
            <article className="metric-card">
              <div className="metric-icon blue"><Icon name="users" /></div>
              <div><span>Patients today</span><strong>184</strong></div>
              <div className="trend up">↗ 8.2%</div>
            </article>
            <article className="metric-card">
              <div className="metric-icon green"><Icon name="bed" /></div>
              <div><span>Beds available</span><strong>24 <small>/ 120</small></strong></div>
              <div className="capacity-bar"><i style={{ width: '80%' }}/></div>
            </article>
            <article className="metric-card">
              <div className="metric-icon orange"><Icon name="clock" /></div>
              <div><span>Avg. wait time</span><strong>38m</strong></div>
              <div className="trend down">↘ 12m</div>
            </article>
            <article className="metric-card">
              <div className="metric-icon purple"><Icon name="activity" /></div>
              <div><span>Discharges today</span><strong>31</strong></div>
              <div className="trend up">↗ 6.4%</div>
            </article>
          </section>

          <section className="board-panel">
            <div className="board-header">
              <div className="board-tabs">
                <button className="board-tab active">All departments</button>
                <button className="board-tab">Emergency</button>
                <button className="board-tab">ICU</button>
              </div>
              <div className="board-tools">
                <button className="filter-button"><Icon name="filter" /> Priority <i>2</i></button>
                <select value={stageFilter} onChange={(event) => setStageFilter(event.target.value)} aria-label="Filter stage">
                  <option>All stages</option>
                  {stages.map((stage) => <option key={stage.id}>{stage.title}</option>)}
                </select>
              </div>
            </div>

            <div className="board">
              {stages.map((stage) => {
                const cards = filtered.filter((patient) => patient.stage === stage.id)
                return (
                  <div className="board-column" key={stage.id}>
                    <div className="column-header">
                      <div>
                        <span className={`status-dot ${stage.tone}`}/>
                        <strong>{stage.title}</strong>
                        <b>{cards.length}</b>
                      </div>
                      <button aria-label={`More options for ${stage.title}`}><Icon name="more" /></button>
                    </div>
                    <p className="column-subtitle">{stage.subtitle}</p>
                    <div className="patient-list">
                      {cards.map((patient) => (
                        <button
                          className={`patient-card ${selected.id === patient.id ? 'selected' : ''}`}
                          key={patient.id}
                          onClick={() => setSelected(patient)}
                        >
                          <div className="patient-main">
                            <div className={`patient-avatar ${patient.color}`}>{patient.initials}</div>
                            <div className="patient-info">
                              <strong>{patient.name}</strong>
                              <span>{patient.age} {patient.sex === 'F' ? 'yrs' : 'yrs'} · {patient.id}</span>
                            </div>
                            {patient.priority === 'high' && <span className="priority">High</span>}
                          </div>
                          <div className="patient-tags">
                            <span className="location">{patient.location}</span>
                            <span className="acuity">Acuity {patient.acuity}</span>
                          </div>
                          <p>{patient.note}</p>
                          <div className="patient-footer">
                            <span><Icon name="clock" /> {patient.wait}</span>
                            <span>{patient.team}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App

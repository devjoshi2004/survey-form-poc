const Settings = () => {
  const containerStyle = {
    padding: '2rem',
    maxWidth: '800px',
    margin: '0 auto'
  }

  const cardStyle = {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    border: '1px solid #e0e0e0',
    marginBottom: '2rem'
  }

  const titleStyle = {
    fontSize: '2rem',
    fontWeight: '600',
    color: '#333',
    marginBottom: '2rem'
  }

  const sectionTitleStyle = {
    fontSize: '1.3rem',
    fontWeight: '600',
    color: '#333',
    marginBottom: '1rem'
  }

  const settingItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 0',
    borderBottom: '1px solid #f0f0f0'
  }

  const settingLabelStyle = {
    fontSize: '1rem',
    color: '#333',
    fontWeight: '500'
  }

  const settingDescStyle = {
    fontSize: '0.9rem',
    color: '#666',
    marginTop: '0.25rem'
  }

  const toggleStyle = {
    position: 'relative' as const,
    width: '50px',
    height: '26px',
    backgroundColor: '#ccc',
    borderRadius: '13px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease'
  }

  const toggleActiveStyle = {
    ...toggleStyle,
    backgroundColor: '#007bff'
  }

  const toggleKnobStyle = {
    position: 'absolute' as const,
    top: '2px',
    left: '2px',
    width: '22px',
    height: '22px',
    backgroundColor: 'white',
    borderRadius: '50%',
    transition: 'transform 0.3s ease'
  }

  const toggleKnobActiveStyle = {
    ...toggleKnobStyle,
    transform: 'translateX(24px)'
  }

  const selectStyle = {
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '6px',
    backgroundColor: 'white',
    fontSize: '0.9rem'
  }

  const buttonStyle = {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease'
  }

  const Toggle = ({ active, onClick }: { active: boolean; onClick: () => void }) => (
    <div
      style={active ? toggleActiveStyle : toggleStyle}
      onClick={onClick}
    >
      <div style={active ? toggleKnobActiveStyle : toggleKnobStyle} />
    </div>
  )

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Settings</h1>

      {/* General Settings */}
      <div style={cardStyle}>
        <h2 style={sectionTitleStyle}>General Settings</h2>

        <div style={settingItemStyle}>
          <div>
            <div style={settingLabelStyle}>Email Notifications</div>
            <div style={settingDescStyle}>
              Receive email notifications for survey responses
            </div>
          </div>
          <Toggle active={true} onClick={() => console.log('Toggle email notifications')} />
        </div>

        <div style={settingItemStyle}>
          <div>
            <div style={settingLabelStyle}>Auto-save Surveys</div>
            <div style={settingDescStyle}>
              Automatically save survey changes as you work
            </div>
          </div>
          <Toggle active={true} onClick={() => console.log('Toggle auto-save')} />
        </div>

        <div style={settingItemStyle}>
          <div>
            <div style={settingLabelStyle}>Dark Mode</div>
            <div style={settingDescStyle}>
              Switch to dark theme for better night viewing
            </div>
          </div>
          <Toggle active={false} onClick={() => console.log('Toggle dark mode')} />
        </div>

        <div style={{ ...settingItemStyle, borderBottom: 'none' }}>
          <div>
            <div style={settingLabelStyle}>Language</div>
            <div style={settingDescStyle}>
              Choose your preferred language
            </div>
          </div>
          <select style={selectStyle} defaultValue="en">
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </select>
        </div>
      </div>

      {/* Survey Settings */}
      <div style={cardStyle}>
        <h2 style={sectionTitleStyle}>Survey Settings</h2>

        <div style={settingItemStyle}>
          <div>
            <div style={settingLabelStyle}>Default Survey Privacy</div>
            <div style={settingDescStyle}>
              Set default privacy level for new surveys
            </div>
          </div>
          <select style={selectStyle} defaultValue="private">
            <option value="public">Public</option>
            <option value="private">Private</option>
            <option value="unlisted">Unlisted</option>
          </select>
        </div>

        <div style={settingItemStyle}>
          <div>
            <div style={settingLabelStyle}>Response Limit</div>
            <div style={settingDescStyle}>
              Default maximum responses per survey
            </div>
          </div>
          <select style={selectStyle} defaultValue="1000">
            <option value="100">100</option>
            <option value="500">500</option>
            <option value="1000">1,000</option>
            <option value="5000">5,000</option>
            <option value="unlimited">Unlimited</option>
          </select>
        </div>

        <div style={{ ...settingItemStyle, borderBottom: 'none' }}>
          <div>
            <div style={settingLabelStyle}>Anonymous Responses</div>
            <div style={settingDescStyle}>
              Allow anonymous responses by default
            </div>
          </div>
          <Toggle active={true} onClick={() => console.log('Toggle anonymous responses')} />
        </div>
      </div>

      {/* Data & Privacy */}
      <div style={cardStyle}>
        <h2 style={sectionTitleStyle}>Data & Privacy</h2>

        <div style={settingItemStyle}>
          <div>
            <div style={settingLabelStyle}>Data Export Format</div>
            <div style={settingDescStyle}>
              Preferred format for exporting survey data
            </div>
          </div>
          <select style={selectStyle} defaultValue="csv">
            <option value="csv">CSV</option>
            <option value="excel">Excel</option>
            <option value="json">JSON</option>
            <option value="pdf">PDF</option>
          </select>
        </div>

        <div style={{ ...settingItemStyle, borderBottom: 'none' }}>
          <div>
            <div style={settingLabelStyle}>Data Retention Period</div>
            <div style={settingDescStyle}>
              How long to keep survey responses
            </div>
          </div>
          <select style={selectStyle} defaultValue="1year">
            <option value="3months">3 Months</option>
            <option value="6months">6 Months</option>
            <option value="1year">1 Year</option>
            <option value="2years">2 Years</option>
            <option value="indefinite">Indefinite</option>
          </select>
        </div>
      </div>

      {/* Save Settings */}
      <div style={{ textAlign: 'center' }}>
        <button
          style={buttonStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#0056b3'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#007bff'
          }}
          onClick={() => console.log('Save settings')}
        >
          Save Settings
        </button>
      </div>
    </div>
  )
}

export default Settings

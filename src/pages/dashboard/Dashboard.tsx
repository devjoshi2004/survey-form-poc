import { Assessment, People, TrendingUp, BarChart } from '@mui/icons-material'
import SurveyFormsSection from '../../components/SurveyFormsSection'

const Dashboard = () => {
  // Main container styles
  const containerStyle = {
    minHeight: '100vh',
    backgroundColor: '#f8fafc',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    width: '100%',
    maxWidth: '100%',
    overflowX: 'hidden' as const
  }

  // Main content styles
  const mainContentStyle = {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box' as const
  }

  const welcomeSectionStyle = {
    textAlign: 'center' as const,
    marginBottom: '3rem'
  }

  const welcomeTitleStyle = {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '0.5rem',
    margin: 0
  }

  const welcomeSubtitleStyle = {
    fontSize: '1.1rem',
    color: '#64748b',
    margin: 0
  }

  // Statistics cards styles
  const cardsContainerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
    marginTop: '2rem',
    maxWidth: '100%',
    width: '100%'
  }

  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '1.5rem',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
    border: '1px solid #f1f5f9',
    transition: 'all 0.2s ease',
    width: '100%',
    maxWidth: '100%',
    boxSizing: 'border-box' as const
  }

  const cardHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem'
  }

  const cardTitleStyle = {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#64748b',
    margin: 0,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em'
  }

  const cardIconStyle = {
    color: '#94a3b8',
    fontSize: '20px'
  }

  const cardValueStyle = {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: '0.5rem 0',
    lineHeight: 1
  }

  const cardComparisonStyle = {
    fontSize: '0.875rem',
    color: '#10b981',
    fontWeight: '500',
    margin: 0
  }

  const cardComparisonNeutralStyle = {
    fontSize: '0.875rem',
    color: '#64748b',
    fontWeight: '500',
    margin: 0
  }

  // Sample data
  const statsData = [
    {
      title: 'Total Surveys',
      value: '12',
      comparison: '+2 from last month',
      icon: <Assessment style={cardIconStyle} />,
      isPositive: true
    },
    {
      title: 'Total Responses',
      value: '479',
      comparison: '+18% from last month',
      icon: <People style={cardIconStyle} />,
      isPositive: true
    },
    {
      title: 'Completion Rate',
      value: '73%',
      comparison: '+5% from last month',
      icon: <TrendingUp style={cardIconStyle} />,
      isPositive: true
    },
    {
      title: 'Active Surveys',
      value: '8',
      comparison: '2 ending this week',
      icon: <BarChart style={cardIconStyle} />,
      isPositive: false
    }
  ]

  return (
    <>
      <style>
        {`
          .dashboard-container {
            min-height: 100vh;
            background-color: #f8fafc;
            font-family: system-ui, -apple-system, sans-serif;
            width: 100%;
            max-width: 100%;
            overflow-x: hidden;
          }
          
          .stat-card {
            background-color: white;
            border-radius: 16px;
            padding: 1.5rem;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
            border: 1px solid #f1f5f9;
            transition: all 0.2s ease;
            width: 100%;
            max-width: 100%;
            box-sizing: border-box;
          }
          
          .stat-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          }
          
          .cards-container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.5rem;
            margin-top: 2rem;
            max-width: 100%;
            width: 100%;
            box-sizing: border-box;
          }
          
          @media (max-width: 1024px) {
            .cards-container {
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 1.25rem;
            }
          }
          
          @media (max-width: 768px) {
            .cards-container {
              grid-template-columns: 1fr;
              gap: 1rem;
            }
            
            .welcome-title {
              font-size: 2rem !important;
            }
            
            .main-content {
              padding: 1rem !important;
            }
          }
          
          @media (max-width: 480px) {
            .welcome-title {
              font-size: 1.75rem !important;
            }
            
            .welcome-subtitle {
              font-size: 1rem !important;
            }
            
            .stat-card {
              padding: 1rem;
            }
          }
        `}
      </style>
      <div className="dashboard-container" style={containerStyle}>
        {/* Main Content */}
        <main className="main-content" style={mainContentStyle}>
          {/* Welcome Section */}
          <div style={welcomeSectionStyle}>
            <h2 className="welcome-title" style={welcomeTitleStyle}>Welcome back!</h2>
            <p className="welcome-subtitle" style={welcomeSubtitleStyle}>
              Here's what's happening with your surveys today.
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="cards-container" style={cardsContainerStyle}>
            {statsData.map((stat, index) => (
              <div key={index} className="stat-card" style={cardStyle}>
                <div style={cardHeaderStyle}>
                  <h3 style={cardTitleStyle}>{stat.title}</h3>
                  {stat.icon}
                </div>
                <div style={cardValueStyle}>{stat.value}</div>
                <p style={stat.isPositive ? cardComparisonStyle : cardComparisonNeutralStyle}>
                  {stat.comparison}
                </p>
              </div>
            ))}
          </div>

          {/* Survey Forms Section */}
          <SurveyFormsSection />
        </main>
      </div>
    </>
  )
}

export default Dashboard

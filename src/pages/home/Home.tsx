import { useNavigate } from 'react-router-dom'
import { useAppSelector } from '../../redux/hooks'

const Home = () => {
  const navigate = useNavigate()
  const { isAlreadyLoggedIn } = useAppSelector((state) => state.auth)

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8f9fa',
    padding: '2rem'
  }

  const heroStyle = {
    textAlign: 'center' as const,
    maxWidth: '800px'
  }

  const titleStyle = {
    fontSize: '3.5rem',
    fontWeight: '700',
    color: '#333',
    marginBottom: '1rem'
  }

  const subtitleStyle = {
    fontSize: '1.4rem',
    color: '#666',
    marginBottom: '3rem',
    lineHeight: '1.6'
  }

  const buttonContainerStyle = {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap' as const
  }

  const primaryButtonStyle = {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '1rem 2rem',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textDecoration: 'none',
    display: 'inline-block'
  }

  const secondaryButtonStyle = {
    backgroundColor: 'transparent',
    color: '#007bff',
    border: '2px solid #007bff',
    padding: '1rem 2rem',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textDecoration: 'none',
    display: 'inline-block'
  }

  const featuresStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    marginTop: '4rem',
    maxWidth: '1000px',
    margin: '4rem auto 0'
  }

  const featureCardStyle = {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center' as const
  }

  const featureIconStyle = {
    fontSize: '3rem',
    marginBottom: '1rem'
  }

  const featureTitleStyle = {
    fontSize: '1.3rem',
    fontWeight: '600',
    color: '#333',
    marginBottom: '1rem'
  }

  const featureDescStyle = {
    color: '#666',
    lineHeight: '1.6'
  }

  return (
    <div style={containerStyle}>
      <div style={heroStyle}>
        <h1 style={titleStyle}>
          Survey Tool
        </h1>
        <p style={subtitleStyle}>
          Create, manage, and analyze surveys with ease. 
          Build beautiful surveys, collect responses, and gain valuable insights 
          from your data.
        </p>
        
        <div style={buttonContainerStyle}>
          {isAlreadyLoggedIn ? (
            <button
              style={primaryButtonStyle}
              onClick={() => navigate('/dashboard')}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#0056b3'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#007bff'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              Go to Dashboard
            </button>
          ) : (
            <>
              <button
                style={primaryButtonStyle}
                onClick={() => navigate('/login')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#0056b3'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#007bff'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                Get Started
              </button>
              <button
                style={secondaryButtonStyle}
                onClick={() => navigate('/about')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#007bff'
                  e.currentTarget.style.color = 'white'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                  e.currentTarget.style.color = '#007bff'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                Learn More
              </button>
            </>
          )}
        </div>

        <div style={featuresStyle}>
          <div style={featureCardStyle}>
            <div style={featureIconStyle}>🎨</div>
            <h3 style={featureTitleStyle}>Easy Design</h3>
            <p style={featureDescStyle}>
              Create beautiful surveys with our intuitive drag-and-drop interface
            </p>
          </div>
          
          <div style={featureCardStyle}>
            <div style={featureIconStyle}>📊</div>
            <h3 style={featureTitleStyle}>Real-time Analytics</h3>
            <p style={featureDescStyle}>
              Get instant insights with comprehensive analytics and reporting
            </p>
          </div>
          
          <div style={featureCardStyle}>
            <div style={featureIconStyle}>🚀</div>
            <h3 style={featureTitleStyle}>Fast & Reliable</h3>
            <p style={featureDescStyle}>
              Built for scale with enterprise-grade performance and security
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
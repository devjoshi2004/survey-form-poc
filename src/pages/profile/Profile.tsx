import { useState, useEffect } from 'react'
import { useAppSelector, useAppDispatch } from '../../redux/hooks'
import { fetchUserProfile, updateUserProfile, changePassword } from '../../redux/slices/authSlice'

const Profile = () => {
  const dispatch = useAppDispatch()
  const { user, profileLoading, profileError, updateLoading, updateError, passwordLoading, passwordError } = useAppSelector((state) => state.auth)
  console.log("🚀 ~ Profile ~ user:", user)
  
  // Profile form state
  const [profileForm, setProfileForm] = useState({
    user_name: '',
    email: '',
    designation: '',
    contact_no: '',
    company_name: '',
    first_name: '',
    last_name: '',
    no_of_employees: 0
  })

  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  // Form validation states
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({})
  const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({})
  const [successMessage, setSuccessMessage] = useState('')

  // Fetch user profile on component mount
  useEffect(() => {
    if (user?.id) {
      dispatch(fetchUserProfile(user.id))
    }
  }, [dispatch, user?.id])

  // Update form when user data changes
  useEffect(() => {
    console.log("🚀 ~ Profile ~ user:", user)
    if (user) {
      setProfileForm({
        user_name : user?.user_name || user?.username || '',
        email: user.email || '',
        designation: user.designation || '',
        contact_no: user.contact_no || '',
        company_name: user.company_name || '',
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        no_of_employees: user.no_of_employees || 0
      })
    }
  }, [user])

  // Clear success message after 3 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 3000)
      return () => clearTimeout(timer)
    }
  }, [successMessage])

  const handleProfileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setProfileForm(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (profileErrors[name]) {
      setProfileErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handlePasswordInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setPasswordForm(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (passwordErrors[name]) {
      setPasswordErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateProfileForm = () => {
    const errors: Record<string, string> = {}
    
    if (!profileForm.user_name.trim()) {
      errors.username = 'Username is required'
    }
    
    if (!profileForm.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(profileForm.email)) {
      errors.email = 'Email is invalid'
    }
    
    if (!profileForm.designation.trim()) {
      errors.designation = 'Designation is required'
    }
    
    if (!profileForm.contact_no.trim()) {
      errors.contact_no = 'Contact number is required'
    }
    
    if (!profileForm.company_name.trim()) {
      errors.company_name = 'Company name is required'
    }

    setProfileErrors(errors)
    return Object.keys(errors).length === 0
  }

  const validatePasswordForm = () => {
    const errors: Record<string, string> = {}
    
    if (!passwordForm.currentPassword.trim()) {
      errors.currentPassword = 'Current password is required'
    }
    
    if (!passwordForm.newPassword.trim()) {
      errors.newPassword = 'New password is required'
    } else if (passwordForm.newPassword.length < 6) {
      errors.newPassword = 'New password must be at least 6 characters'
    }
    
    if (!passwordForm.confirmPassword.trim()) {
      errors.confirmPassword = 'Please confirm your new password'
    } else if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }

    setPasswordErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateProfileForm() || !user?.id) return

    try {
      await dispatch(updateUserProfile({ 
        userId: user.id, 
        profileData: profileForm 
      })).unwrap()
      setSuccessMessage('Profile updated successfully!')
    } catch (error) {
      console.error('Profile update failed:', error)
    }
  }

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validatePasswordForm() || !user?.id) return

    try {
      await dispatch(changePassword({ 
        userId: user.id, 
        passwordData: {
          current_password: passwordForm.currentPassword,
          new_password: passwordForm.newPassword
        }
      })).unwrap()
      setSuccessMessage('Password changed successfully!')
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (error) {
      console.error('Password change failed:', error)
    }
  }

  // Main container styles
  const containerStyle = {
    minHeight: '100vh',
    backgroundColor: '#f8fafc',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto'
  }

  const titleStyle = {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '0.5rem',
    margin: 0
  }

  const subtitleStyle = {
    fontSize: '1.1rem',
    color: '#64748b',
    margin: '0 0 2rem 0'
  }

  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '2rem',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
    border: '1px solid #f1f5f9',
    marginBottom: '2rem',
    transition: 'all 0.2s ease'
  }

  const sectionTitleStyle = {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: '1.5rem',
    margin: '0 0 1.5rem 0'
  }

  const formGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem'
  }

  const fieldGroupStyle = {
    marginBottom: '1.5rem'
  }

  const labelStyle = {
    display: 'block',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '0.5rem',
    fontSize: '0.875rem'
  }

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    backgroundColor: 'white'
  }

  const inputErrorStyle = {
    ...inputStyle,
    borderColor: '#ef4444',
    boxShadow: '0 0 0 3px rgba(239, 68, 68, 0.1)'
  }

  const errorTextStyle = {
    color: '#ef4444',
    fontSize: '0.75rem',
    marginTop: '0.25rem',
    display: 'block'
  }

  const buttonStyle = {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease, transform 0.1s ease',
    minWidth: '120px'
  }

  const buttonDisabledStyle = {
    ...buttonStyle,
    backgroundColor: '#9ca3af',
    cursor: 'not-allowed'
  }

  const avatarStyle = {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    backgroundColor: '#3b82f6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    color: 'white',
    marginBottom: '1rem'
  }

  const successMessageStyle = {
    backgroundColor: '#d1fae5',
    color: '#065f46',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    border: '1px solid #a7f3d0'
  }

  const errorMessageStyle = {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    border: '1px solid #fca5a5'
  }

  const loadingSpinnerStyle = {
    display: 'inline-block',
    width: '16px',
    height: '16px',
    border: '2px solid #ffffff',
    borderTop: '2px solid transparent',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginRight: '0.5rem'
  }

  if (profileLoading) {
    return (
      <div style={containerStyle}>
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <div style={loadingSpinnerStyle}></div>
          <p style={{ color: '#64748b', marginTop: '1rem' }}>Loading profile...</p>
        </div>
      </div>
    )
  }

  if (profileError) {
    return (
      <div style={containerStyle}>
        <div style={errorMessageStyle}>
          <strong>Error:</strong> {profileError}
        </div>
      </div>
    )
  }

  return (
    <>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          .profile-container {
            min-height: 100vh;
            background-color: #f8fafc;
            font-family: system-ui, -apple-system, sans-serif;
          }
          
          .profile-card {
            background-color: white;
            border-radius: 16px;
            padding: 2rem;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
            border: 1px solid #f1f5f9;
            margin-bottom: 2rem;
            transition: all 0.2s ease;
          }
          
          .profile-card:hover {
            transform: translateY(-1px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          }
          
          .form-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;
            margin-bottom: 2rem;
          }
          
          .input-field {
            width: 100%;
            padding: 0.75rem;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            font-size: 1rem;
            outline: none;
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
            background-color: white;
          }
          
          .input-field:focus {
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
          }
          
          .input-field.error {
            border-color: #ef4444;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
          }
          
          .btn-primary {
            background-color: #3b82f6;
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.2s ease, transform 0.1s ease;
            min-width: 120px;
          }
          
          .btn-primary:hover:not(:disabled) {
            background-color: #2563eb;
            transform: translateY(-1px);
          }
          
          .btn-primary:disabled {
            background-color: #9ca3af;
            cursor: not-allowed;
            transform: none;
          }
          
          @media (max-width: 768px) {
            .form-grid {
              grid-template-columns: 1fr;
              gap: 1rem;
            }
            
            .profile-container {
              padding: 1rem;
            }
            
            .profile-card {
              padding: 1.5rem;
            }
          }
        `}
      </style>
      <div className="profile-container" style={containerStyle}>
        <h1 style={titleStyle}>Profile Settings</h1>
        <p style={subtitleStyle}>Manage your account settings and preferences</p>

        {/* Success Message */}
        {successMessage && (
          <div style={successMessageStyle}>
            {successMessage}
          </div>
        )}

        {/* Profile Information */}
        <div className="profile-card" style={cardStyle}>
          <h2 style={sectionTitleStyle}>Profile Information</h2>
          
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={avatarStyle}>
              {user?.first_name?.charAt(0) || user?.username?.charAt(0) || '👤'}
            </div>
            <div style={{ marginLeft: '1rem' }}>
              <h3 style={{ margin: 0, color: '#1e293b', fontSize: '1.25rem' }}>
                {user?.first_name && user?.last_name 
                  ? `${user.first_name} ${user.last_name}` 
                  : user?.username || 'User'
                }
              </h3>
              <p style={{ margin: '0.25rem 0 0 0', color: '#64748b' }}>
                {user?.designation || 'Survey Tool User'}
              </p>
            </div>
          </div>

          <form onSubmit={handleProfileUpdate}>
            <div className="form-grid" style={formGridStyle}>
              <div style={fieldGroupStyle}>
                <label style={labelStyle} htmlFor="username">
                  Username *
                </label>
                <input
                  id="username"
                  name="user_name"
                  type="text"
                  value={profileForm.user_name}
                  onChange={handleProfileInputChange}
                  className={`input-field ${profileErrors.username ? 'error' : ''}`}
                  style={profileErrors.username ? inputErrorStyle : inputStyle}
                />
                {profileErrors.username && (
                  <span style={errorTextStyle}>{profileErrors.username}</span>
                )}
              </div>

              <div style={fieldGroupStyle}>
                <label style={labelStyle} htmlFor="email">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={profileForm.email}
                  onChange={handleProfileInputChange}
                  className={`input-field ${profileErrors.email ? 'error' : ''}`}
                  style={profileErrors.email ? inputErrorStyle : inputStyle}
                />
                {profileErrors.email && (
                  <span style={errorTextStyle}>{profileErrors.email}</span>
                )}
              </div>

              <div style={fieldGroupStyle}>
                <label style={labelStyle} htmlFor="designation">
                  Designation *
                </label>
                <input
                  id="designation"
                  name="designation"
                  type="text"
                  value={profileForm.designation}
                  onChange={handleProfileInputChange}
                  className={`input-field ${profileErrors.designation ? 'error' : ''}`}
                  style={profileErrors.designation ? inputErrorStyle : inputStyle}
                />
                {profileErrors.designation && (
                  <span style={errorTextStyle}>{profileErrors.designation}</span>
                )}
              </div>

              <div style={fieldGroupStyle}>
                <label style={labelStyle} htmlFor="contact_no">
                  Contact Number *
                </label>
                <input
                  id="contact_no"
                  name="contact_no"
                  type="tel"
                  value={profileForm.contact_no}
                  onChange={handleProfileInputChange}
                  className={`input-field ${profileErrors.contact_no ? 'error' : ''}`}
                  style={profileErrors.contact_no ? inputErrorStyle : inputStyle}
                />
                {profileErrors.contact_no && (
                  <span style={errorTextStyle}>{profileErrors.contact_no}</span>
                )}
              </div>

              <div style={fieldGroupStyle}>
                <label style={labelStyle} htmlFor="company_name">
                  Company Name *
                </label>
                <input
                  id="company_name"
                  name="company_name"
                  type="text"
                  value={profileForm.company_name}
                  onChange={handleProfileInputChange}
                  className={`input-field ${profileErrors.company_name ? 'error' : ''}`}
                  style={profileErrors.company_name ? inputErrorStyle : inputStyle}
                />
                {profileErrors.company_name && (
                  <span style={errorTextStyle}>{profileErrors.company_name}</span>
                )}
              </div>

              <div style={fieldGroupStyle}>
                <label style={labelStyle} htmlFor="no_of_employees">
                  Number of Employees
                </label>
                <input
                  id="no_of_employees"
                  name="no_of_employees"
                  type="number"
                  min="0"
                  value={profileForm.no_of_employees}
                  onChange={handleProfileInputChange}
                  className="input-field"
                  style={inputStyle}
                />
              </div>

              <div style={fieldGroupStyle}>
                <label style={labelStyle} htmlFor="first_name">
                  First Name
                </label>
                <input
                  id="first_name"
                  name="first_name"
                  type="text"
                  value={profileForm.first_name}
                  onChange={handleProfileInputChange}
                  className="input-field"
                  style={inputStyle}
                />
              </div>

              <div style={fieldGroupStyle}>
                <label style={labelStyle} htmlFor="last_name">
                  Last Name
                </label>
                <input
                  id="last_name"
                  name="last_name"
                  type="text"
                  value={profileForm.last_name}
                  onChange={handleProfileInputChange}
                  className="input-field"
                  style={inputStyle}
                />
              </div>
            </div>

            {updateError && (
              <div style={errorMessageStyle}>
                <strong>Error:</strong> {updateError}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary"
              style={updateLoading ? buttonDisabledStyle : buttonStyle}
              disabled={updateLoading}
            >
              {updateLoading && <span style={loadingSpinnerStyle}></span>}
              {updateLoading ? 'Updating...' : 'Update Profile'}
            </button>
          </form>
        </div>

        {/* Security Settings */}
        <div className="profile-card" style={cardStyle}>
          <h2 style={sectionTitleStyle}>Security Settings</h2>

          <form onSubmit={handlePasswordChange}>
            <div className="form-grid" style={formGridStyle}>
              <div style={fieldGroupStyle}>
                <label style={labelStyle} htmlFor="currentPassword">
                  Current Password *
                </label>
                <input
                  id="currentPassword"
                  name="currentPassword"
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={handlePasswordInputChange}
                  className={`input-field ${passwordErrors.currentPassword ? 'error' : ''}`}
                  style={passwordErrors.currentPassword ? inputErrorStyle : inputStyle}
                  placeholder="Enter current password"
                />
                {passwordErrors.currentPassword && (
                  <span style={errorTextStyle}>{passwordErrors.currentPassword}</span>
                )}
              </div>

              <div style={fieldGroupStyle}>
                <label style={labelStyle} htmlFor="newPassword">
                  New Password *
                </label>
                <input
                  id="newPassword"
                  name="newPassword"
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={handlePasswordInputChange}
                  className={`input-field ${passwordErrors.newPassword ? 'error' : ''}`}
                  style={passwordErrors.newPassword ? inputErrorStyle : inputStyle}
                  placeholder="Enter new password"
                />
                {passwordErrors.newPassword && (
                  <span style={errorTextStyle}>{passwordErrors.newPassword}</span>
                )}
              </div>

              <div style={fieldGroupStyle}>
                <label style={labelStyle} htmlFor="confirmPassword">
                  Confirm New Password *
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={handlePasswordInputChange}
                  className={`input-field ${passwordErrors.confirmPassword ? 'error' : ''}`}
                  style={passwordErrors.confirmPassword ? inputErrorStyle : inputStyle}
                  placeholder="Confirm new password"
                />
                {passwordErrors.confirmPassword && (
                  <span style={errorTextStyle}>{passwordErrors.confirmPassword}</span>
                )}
              </div>
            </div>

            {passwordError && (
              <div style={errorMessageStyle}>
                <strong>Error:</strong> {passwordError}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary"
              style={passwordLoading ? buttonDisabledStyle : buttonStyle}
              disabled={passwordLoading}
            >
              {passwordLoading && <span style={loadingSpinnerStyle}></span>}
              {passwordLoading ? 'Changing...' : 'Change Password'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Profile
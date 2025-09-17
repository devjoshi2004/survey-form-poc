import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { fetchSurveyForms, deleteSurveyForm } from '../redux/slices/formSlice'
import { Edit, Delete, Visibility,   } from '@mui/icons-material'

const SurveyFormsSection = () => {
  const dispatch = useAppDispatch()
  const { forms, fetchLoading, fetchError } = useAppSelector(state => state.form)

  useEffect(() => {
    dispatch(fetchSurveyForms())
  }, [dispatch])

  const handleDeleteForm = async (formId: string) => {
    if (window.confirm('Are you sure you want to delete this survey?')) {
      try {
        await dispatch(deleteSurveyForm(formId)).unwrap()
      } catch (error) {
        console.error('Failed to delete survey:', error)
      }
    }
  }

  // const formatDate = (dateString: string) => {
  //   return new Date(dateString).toLocaleDateString('en-US', {
  //     month: 'numeric',
  //     day: 'numeric',
  //     year: 'numeric'
  //   })
  // }

  const containerStyle = {
    marginTop: '3rem',
    width: '100%'
  }

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem'
  }

  const titleStyle = {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: 0
  }

  const createButtonStyle = {
    backgroundColor: '#14b8a6',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    padding: '0.75rem 1.5rem',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem'
  }

  const formsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem',
    width: '100%'
  }

  const formCardStyle = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
    border: '1px solid #f1f5f9',
    transition: 'all 0.2s ease',
    position: 'relative' as const
  }


  const formHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1rem'
  }

  const formTitleStyle = {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: '#1e293b',
    margin: 0,
    flex: 1,
    marginRight: '0.5rem'
  }

  // const editIconStyle = {
  //   color: '#64748b',
  //   fontSize: '16px',
  //   cursor: 'pointer',
  //   padding: '0.25rem',
  //   borderRadius: '4px',
  //   transition: 'all 0.2s ease'
  // }

  // const menuIconStyle = {
  //   color: '#64748b',
  //   fontSize: '20px',
  //   cursor: 'pointer',
  //   padding: '0.25rem',
  //   borderRadius: '4px',
  //   transition: 'all 0.2s ease'
  // }

  // const formMetaStyle = {
  //   display: 'flex',
  //   alignItems: 'center',
  //   gap: '1rem',
  //   marginBottom: '1rem'
  // }

  // const metaItemStyle = {
  //   display: 'flex',
  //   alignItems: 'center',
  //   gap: '0.25rem',
  //   fontSize: '0.875rem',
  //   color: '#64748b'
  // }

  // const iconStyle = {
  //   fontSize: '14px'
  // }

  const loadingStyle = {
    textAlign: 'center' as const,
    padding: '2rem',
    color: '#64748b'
  }

  const errorStyle = {
    textAlign: 'center' as const,
    padding: '2rem',
    color: '#ef4444',
    backgroundColor: '#fef2f2',
    borderRadius: '8px',
    border: '1px solid #fecaca'
  }

  const emptyStateStyle = {
    textAlign: 'center' as const,
    padding: '3rem',
    color: '#64748b'
  }

  const emptyTitleStyle = {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
    color: '#1e293b'
  }

  const emptyDescriptionStyle = {
    fontSize: '0.875rem',
    marginBottom: '1.5rem'
  }

  if (fetchLoading) {
    return (
      <div style={containerStyle}>
        <div style={loadingStyle}>Loading your surveys...</div>
      </div>
    )
  }

  if (fetchError) {
    return (
      <div style={containerStyle}>
        <div style={errorStyle}>
          Error loading surveys: {fetchError}
        </div>
      </div>
    )
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h2 style={titleStyle}>My Surveys</h2>
        {/* <a href="/create-survey" style={createButtonStyle}>
          Create a Survey
        </a> */}
      </div>

      {forms.length === 0 ? (
        <div style={emptyStateStyle}>
          <h3 style={emptyTitleStyle}>No surveys yet</h3>
          <p style={emptyDescriptionStyle}>
            Create your first survey to get started collecting responses.
          </p>
          <a href="/create-survey" style={createButtonStyle}>
            Create a Survey
          </a>
        </div>
      ) : (
        <div style={formsGridStyle}>
          {forms.map((form) => (
            <div key={form.id} style={formCardStyle}>
              <div style={formHeaderStyle}>
                <h3 style={formTitleStyle}>{form.title || 'Untitled Survey'}</h3>
                {/* <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Edit style={editIconStyle} />
                  <MoreVert style={menuIconStyle} />
                </div> */}
              </div>

              {/* <div style={formMetaStyle}>
                <div style={metaItemStyle}>
                  <CalendarToday style={iconStyle} />
                  <span>{form.created_at ? formatDate(form.created_at) : 'N/A'}</span>
                </div>
                <div style={metaItemStyle}>
                  <AccessTime style={iconStyle} />
                  <span>{form.updated_at ? formatDate(form.updated_at) : 'N/A'}</span>
                </div>
              </div> */}

              {form.description && (
                <p style={{ 
                  fontSize: '0.875rem', 
                  color: '#64748b', 
                  margin: '0 0 1rem 0',
                  lineHeight: '1.4'
                }}>
                  {form.description}
                </p>
              )}

              <div style={{ 
                display: 'flex', 
                gap: '0.5rem', 
                marginTop: 'auto',
                paddingTop: '1rem',
                borderTop: '1px solid #f1f5f9'
              }}>
                <button
                  style={{
                    ...createButtonStyle,
                    backgroundColor: '#3b82f6',
                    padding: '0.5rem 1rem',
                    fontSize: '0.75rem'
                  }}
                  onClick={() => window.open(`/survey/${form.id}`, '_blank')}
                >
                  <Visibility style={{ fontSize: '14px' }} />
                  View
                </button>
                <button
                  style={{
                    ...createButtonStyle,
                    backgroundColor: '#f59e0b',
                    padding: '0.5rem 1rem',
                    fontSize: '0.75rem'
                  }}
                  onClick={() => window.location.href = `/form-builder?edit=${form.id}`}
                >
                  <Edit style={{ fontSize: '14px' }} />
                  Edit
                </button>
                <button
                  style={{
                    ...createButtonStyle,
                    backgroundColor: '#ef4444',
                    padding: '0.5rem 1rem',
                    fontSize: '0.75rem'
                  }}
                  onClick={() => handleDeleteForm(form.id!)}
                >
                  <Delete style={{ fontSize: '14px' }} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SurveyFormsSection

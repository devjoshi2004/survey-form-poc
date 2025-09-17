import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { userRegister } from "../../redux/slices/authSlice";
import logo from "../../assets/images/icons8-survey-100.png";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import * as yup from "yup";

// Validation schema
const validationSchema = yup.object({
  company_name: yup
    .string()
    .required("Company name is required")
    .min(2, "Company name must be at least 2 characters"),
  user_name: yup
    .string()
    .required("Username is required")
    .min(3, "Username must be at least 3 characters")
    .matches(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
  designation: yup
    .string()
    .required("Designation is required")
    .min(2, "Designation must be at least 2 characters"),
  first_name: yup
    .string()
    .required("First name is required")
    .min(2, "First name must be at least 2 characters")
    .matches(/^[a-zA-Z\s]+$/, "First name can only contain letters and spaces"),
  last_name: yup
    .string()
    .required("Last name is required")
    .min(2, "Last name must be at least 2 characters")
    .matches(/^[a-zA-Z\s]+$/, "Last name can only contain letters and spaces"),
  email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email address"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
    ),
  confirm_password: yup
    .string()
    .required("Confirm password is required")
    .oneOf([yup.ref("password")], "Passwords must match"),
  contact_no: yup
    .string()
    .required("Contact number is required")
    // .matches(/^[0-9+\-\s()]+$/, "Please enter a valid contact number")
    .min(10, "Contact number must be at least 10 digits"),
});

const Register = () => {
  const [formData, setFormData] = useState({
    company_name: "",
    user_name: "",
    designation: "",
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirm_password: "",
    contact_no: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);

  // Validate individual field
  const validateField = async (field: string, value: string, currentFormData?: typeof formData) => {
    try {
      const dataToValidate = currentFormData ? { ...currentFormData, [field]: value } : { ...formData, [field]: value };
      await validationSchema.validateAt(field, dataToValidate);
      setErrors(prev => ({ ...prev, [field]: "" }));
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        setErrors(prev => ({ ...prev, [field]: error.message }));
      }
    }
  };

  // Handle field blur
  const handleFieldBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateField(field, formData[field as keyof typeof formData], formData);
  };

  // Handle field change
  const handleFieldChange = (field: string, value: string) => {
    const updatedFormData = { ...formData, [field]: value };
    setFormData(updatedFormData);
    
    if (touched[field]) {
      validateField(field, value, updatedFormData);
    }
    
    // If password field changes, also validate confirm_password if it's been touched
    if (field === "password" && touched.confirm_password) {
      validateField("confirm_password", updatedFormData.confirm_password, updatedFormData);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched
    const allFieldsTouched = Object.keys(formData).reduce((acc, field) => {
      acc[field] = true;
      return acc;
    }, {} as { [key: string]: boolean });
    setTouched(allFieldsTouched);

    // Validate all fields
    try {
      await validationSchema.validate(formData, { abortEarly: false });
      setErrors({});
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const newErrors: { [key: string]: string } = {};
        error.inner.forEach((err) => {
          if (err.path) {
            newErrors[err.path] = err.message;
          }
        });
        setErrors(newErrors);
        return;
      }
    }

    try {
      const result = await dispatch(userRegister(formData));

      if (userRegister.fulfilled.match(result)) {
        navigate("/login");
      }
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  // Main container styles
  const containerStyle = {
    height: "100vh",
    width: "100vw",
    display: "flex",
    backgroundColor: "#f8fafc",
    margin: 0,
    padding: 0,
    position: "fixed" as const,
    top: 0,
    left: 0,
    overflow: "hidden",
  };

  // Left side with image/animation
  const leftSideStyle = {
    flex: 1,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative" as const,
    overflow: "hidden",
  };

  const imageContainerStyle = {
    textAlign: "center" as const,
    color: "white",
    zIndex: 2,
  };

  const animatedBgStyle = {
    position: "absolute" as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 40% 40%, rgba(120, 119, 198, 0.2) 0%, transparent 50%)
    `,
    animation: "float 6s ease-in-out infinite",
  };

  // Right side with form
  const rightSideStyle = {
    flex: 1,
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "0.5rem",
    backgroundColor: "white",
    overflowY: "auto" as const,
  };

  const formContainerStyle = {
    width: "100%",
    maxWidth: "450px",
    padding: "0.5rem",
    marginTop: "1rem",
  };

  const titleStyle = {
    textAlign: "center" as const,
    marginBottom: "0.25rem",
    color: "#1e293b",
    fontSize: "1.6rem",
    fontWeight: "700",
  };

  const subtitleStyle = {
    textAlign: "center" as const,
    marginBottom: "1rem",
    color: "#64748b",
    fontSize: "0.85rem",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.75rem",
  };

  const inputGroupStyle = {
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.25rem",
  };

  const labelStyle = {
    fontWeight: "600",
    color: "#374151",
    fontSize: "0.8rem",
  };

  const inputStyle = {
    padding: "0.6rem",
    color: "black",
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "0.85rem",
    transition: "all 0.2s ease",
    outline: "none",
    backgroundColor: "#f9fafb",
  };

  const inputErrorStyle = {
    ...inputStyle,
    border: "2px solid #ef4444",
    backgroundColor: "#fef2f2",
  };

  const errorMessageStyle = {
    color: "#ef4444",
    fontSize: "0.75rem",
    marginTop: "0.1rem",
    marginLeft: "0.25rem",
  };

  const passwordInputContainerStyle = {
    position: "relative" as const,
    display: "flex",
    alignItems: "center",
  };

  const passwordInputStyle = {
    ...inputStyle,
    paddingRight: "3rem",
    width: "100%",
  };

  const eyeButtonStyle = {
    position: "absolute" as const,
    right: "0.75rem",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    color: "#6b7280",
    transition: "color 0.2s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0.5rem",
    borderRadius: "4px",
    backgroundColor: "transparent",
    border: "none",
    width: "2rem",
    height: "2rem",
  };

  const buttonStyle = {
    padding: "0.6rem",
    background: loading
      ? "#9ca3af"
      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "0.85rem",
    fontWeight: "600",
    cursor: loading ? "not-allowed" : "pointer",
    transition: "all 0.2s ease",
    marginTop: "0.25rem",
    boxShadow: loading ? "none" : "0 4px 15px rgba(102, 126, 234, 0.4)",
  };

  const errorStyle = {
    color: "#ef4444",
    fontSize: "0.9rem",
    textAlign: "center" as const,
    padding: "0.75rem",
    backgroundColor: "#fef2f2",
    border: "1px solid #fecaca",
    borderRadius: "8px",
    marginBottom: "1rem",
  };
  const confirmPasswordInputStyle = {
    ...inputStyle,
    paddingRight: "3rem",
    width: "100%",
  };

  const loginLinkStyle = {
    textAlign: "center" as const,
    marginTop: "0.75rem",
    color: "#64748b",
    fontSize: "0.8rem",
  };

  const linkStyle = {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "600",
    cursor: "pointer",
  };

  return (
    <>
      <style>
        {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body, html {
            margin: 0;
            padding: 0;
            height: 100%;
            overflow: hidden;
          }
          
          #root {
            margin: 0;
            padding: 0;
            height: 100vh;
            width: 100vw;
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            33% { transform: translateY(-10px) rotate(1deg); }
            66% { transform: translateY(10px) rotate(-1deg); }
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 0.6; }
            50% { opacity: 1; }
          }

          .survey-icon {
            animation: pulse 2s infinite;
          }

          .register-input:focus {
            border-color: #667eea !important;
            background-color: white !important;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1) !important;
          }

          .register-input.error:focus {
            border-color: #ef4444 !important;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
          }

          .register-button:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6) !important;
          }

          .eye-button:hover {
            color: #374151 !important;
            background-color: rgba(0, 0, 0, 0.05) !important;
          }

          @media (max-width: 768px) {
            .register-container {
              flex-direction: column !important;
            }
            .left-side {
              min-height: 120px !important;
              flex: none !important;
            }
            .right-side {
              flex: 1 !important;
              padding: 0.25rem !important;
              align-items: flex-start !important;
            }
            .form-container {
              padding: 0.25rem !important;
              margin-top: 0.5rem !important;
            }
            .form-title {
              font-size: 1.4rem !important;
              margin-bottom: 0.1rem !important;
            }
            .form-subtitle {
              font-size: 0.75rem !important;
              margin-bottom: 0.75rem !important;
            }
            .form-field {
              gap: 0.5rem !important;
            }
            .form-input {
              padding: 0.5rem !important;
              font-size: 0.8rem !important;
            }
            .form-button {
              padding: 0.5rem !important;
              font-size: 0.8rem !important;
            }
            .name-row {
              flex-direction: column !important;
              gap: 0.5rem !important;
            }
          }
        `}
      </style>
      <div className="register-container" style={containerStyle}>
        {/* Left Side - Image/Animation */}
        <div className="left-side" style={leftSideStyle}>
          <div style={animatedBgStyle}></div>
          <div style={imageContainerStyle}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>
              <div className="survey-icon">
                <img src={logo} alt="Survey Tool" />
              </div>
            </div>
            <h2
              style={{
                fontSize: "2.5rem",
                fontWeight: "bold",
                marginBottom: "1rem",
                textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
              }}
            >
              Survey Tool
            </h2>
            <p
              style={{
                fontSize: "1.2rem",
                opacity: 0.9,
                maxWidth: "400px",
                lineHeight: 1.6,
              }}
            >
              Join our platform and start creating powerful surveys
            </p>
            <div
              style={{
                marginTop: "2rem",
                display: "flex",
                justifyContent: "center",
                gap: "1rem",
              }}
            >
              <div
                style={{
                  width: "60px",
                  height: "4px",
                  backgroundColor: "rgba(255,255,255,0.5)",
                  borderRadius: "2px",
                }}
              ></div>
              <div
                style={{
                  width: "60px",
                  height: "4px",
                  backgroundColor: "rgba(255,255,255,0.8)",
                  borderRadius: "2px",
                }}
              ></div>
              <div
                style={{
                  width: "60px",
                  height: "4px",
                  backgroundColor: "rgba(255,255,255,0.5)",
                  borderRadius: "2px",
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="right-side" style={rightSideStyle}>
          <div className="form-container" style={formContainerStyle}>
            <h1 className="form-title" style={titleStyle}>Create Account</h1>
            <p className="form-subtitle" style={subtitleStyle}>Please fill in your information to get started</p>

            {error && <div style={errorStyle}>{error}</div>}

            <form onSubmit={handleSubmit} className="form-field" style={formStyle}>
              {/* Company Name */}
              <div style={inputGroupStyle}>
                <label htmlFor="company_name" style={labelStyle}>
                  Company Name
                </label>
                <input
                  id="company_name"
                  type="text"
                  value={formData.company_name}
                  onChange={(e) => handleFieldChange("company_name", e.target.value)}
                  onBlur={() => handleFieldBlur("company_name")}
                  className={`register-input form-input ${errors.company_name ? 'error' : ''}`}
                  style={errors.company_name ? inputErrorStyle : inputStyle}
                  placeholder="Enter your company name"
                  disabled={loading}
                />
                {errors.company_name && (
                  <div style={errorMessageStyle}>{errors.company_name}</div>
                )}
              </div>

              {/* Username */}
              <div style={inputGroupStyle}>
                <label htmlFor="user_name" style={labelStyle}>
                  Username
                </label>
                <input
                  id="user_name"
                  type="text"
                  value={formData.user_name}
                  onChange={(e) => handleFieldChange("user_name", e.target.value)}
                  onBlur={() => handleFieldBlur("user_name")}
                  className={`register-input form-input ${errors.user_name ? 'error' : ''}`}
                  style={errors.user_name ? inputErrorStyle : inputStyle}
                  placeholder="Enter your username"
                  disabled={loading}
                />
                {errors.user_name && (
                  <div style={errorMessageStyle}>{errors.user_name}</div>
                )}
              </div>

              {/* Designation */}
              <div style={inputGroupStyle}>
                <label htmlFor="designation" style={labelStyle}>
                  Designation
                </label>
                <input
                  id="designation"
                  type="text"
                  value={formData.designation}
                  onChange={(e) => handleFieldChange("designation", e.target.value)}
                  onBlur={() => handleFieldBlur("designation")}
                  className={`register-input form-input ${errors.designation ? 'error' : ''}`}
                  style={errors.designation ? inputErrorStyle : inputStyle}
                  placeholder="Enter your designation"
                  disabled={loading}
                />
                {errors.designation && (
                  <div style={errorMessageStyle}>{errors.designation}</div>
                )}
              </div>

              {/* First Name and Last Name Row */}
              <div className="name-row" style={{ display: "flex", gap: "0.75rem" }}>
                <div style={{ ...inputGroupStyle, flex: 1 }}>
                  <label htmlFor="first_name" style={labelStyle}>
                    First Name
                  </label>
                  <input
                    id="first_name"
                    type="text"
                    value={formData.first_name}
                    onChange={(e) => handleFieldChange("first_name", e.target.value)}
                    onBlur={() => handleFieldBlur("first_name")}
                    className={`register-input form-input ${errors.first_name ? 'error' : ''}`}
                    style={errors.first_name ? inputErrorStyle : inputStyle}
                    placeholder="First name"
                    disabled={loading}
                  />
                  {errors.first_name && (
                    <div style={errorMessageStyle}>{errors.first_name}</div>
                  )}
                </div>

                <div style={{ ...inputGroupStyle, flex: 1 }}>
                  <label htmlFor="last_name" style={labelStyle}>
                    Last Name
                  </label>
                  <input
                    id="last_name"
                    type="text"
                    value={formData.last_name}
                    onChange={(e) => handleFieldChange("last_name", e.target.value)}
                    onBlur={() => handleFieldBlur("last_name")}
                    className={`register-input form-input ${errors.last_name ? 'error' : ''}`}
                    style={errors.last_name ? inputErrorStyle : inputStyle}
                    placeholder="Last name"
                    disabled={loading}
                  />
                  {errors.last_name && (
                    <div style={errorMessageStyle}>{errors.last_name}</div>
                  )}
                </div>
              </div>

              {/* Email */}
              <div style={inputGroupStyle}>
                <label htmlFor="email" style={labelStyle}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  onBlur={() => handleFieldBlur("email")}
                  className={`register-input form-input ${errors.email ? 'error' : ''}`}
                  style={errors.email ? inputErrorStyle : inputStyle}
                  placeholder="Enter your email address"
                  disabled={loading}
                />
                {errors.email && (
                  <div style={errorMessageStyle}>{errors.email}</div>
                )}
              </div>

              {/* Password */}
              <div style={inputGroupStyle}>
                <label htmlFor="password" style={labelStyle}>
                  Password
                </label>
                <div style={passwordInputContainerStyle}>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleFieldChange("password", e.target.value)}
                    onBlur={() => handleFieldBlur("password")}
                    className={`register-input form-input ${errors.password ? 'error' : ''}`}
                    style={errors.password ? { ...passwordInputStyle, ...inputErrorStyle } : passwordInputStyle}
                    placeholder="Enter your password"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="eye-button"
                    style={eyeButtonStyle}
                    disabled={loading}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <Visibility fontSize="small" />
                    ) : (
                      <VisibilityOff fontSize="small" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <div style={errorMessageStyle}>{errors.password}</div>
                )}
              </div>

              {/* Confirm Password */}
              <div style={inputGroupStyle}>
                <label htmlFor="confirm_password" style={labelStyle}>
                  Confirm Password
                </label>
                <div style={passwordInputContainerStyle}>
                   <input
                     id="confirm_password"
                     type={showConfirmPassword ? "text" : "password"}
                     value={formData.confirm_password}
                     onChange={(e) => handleFieldChange("confirm_password", e.target.value)}
                     onBlur={() => handleFieldBlur("confirm_password")}
                     className={`register-input form-input ${errors.confirm_password ? 'error' : ''}`}
                     style={errors.confirm_password ? { ...confirmPasswordInputStyle, ...inputErrorStyle } : confirmPasswordInputStyle}
                     placeholder="Confirm your password"
                     disabled={loading}
                   />
                   <button
                     type="button"
                     onClick={toggleConfirmPasswordVisibility}
                     className="eye-button"
                     style={eyeButtonStyle}
                     disabled={loading}
                     aria-label={
                       showConfirmPassword ? "Hide password" : "Show password"
                     }
                   >
                     {showConfirmPassword ? (
                       <Visibility fontSize="small" />
                     ) : (
                       <VisibilityOff fontSize="small" />
                     )}
                   </button>
                </div>
                {errors.confirm_password && (
                  <div style={errorMessageStyle}>{errors.confirm_password}</div>
                )}
              </div>

              {/* Contact Number */}
              <div style={inputGroupStyle}>
                <label htmlFor="contact_no" style={labelStyle}>
                  Contact Number
                </label>
                <input
                  id="contact_no"
                  type="tel"
                  value={formData.contact_no}
                  onChange={(e) => handleFieldChange("contact_no", e.target.value)}
                  onBlur={() => handleFieldBlur("contact_no")}
                  className={`register-input form-input ${errors.contact_no ? 'error' : ''}`}
                  style={errors.contact_no ? inputErrorStyle : inputStyle}
                  placeholder="Enter your contact number"
                  disabled={loading}
                />
                {errors.contact_no && (
                  <div style={errorMessageStyle}>{errors.contact_no}</div>
                )}
              </div>

              <button
                type="submit"
                className="register-button form-button"
                style={buttonStyle}
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            <div style={loginLinkStyle}>
              Already have an account?{" "}
              <span
                style={linkStyle}
                onClick={() => navigate("/login")}
              >
                Sign in here
              </span>
            </div>

            <div
              style={{
                textAlign: "center",
                marginTop: "0.5rem",
                color: "#64748b",
                fontSize: "0.75rem",
              }}
            >
              © 2025 Survey Tool. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;

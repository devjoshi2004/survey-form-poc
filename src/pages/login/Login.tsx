import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { userLogin } from "../../redux/slices/authSlice";
import logo from "../../assets/images/icons8-survey-100.png";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import * as yup from "yup";

// Validation schema
const validationSchema = yup.object({
  username: yup
    .string()
    .required("Username is required")
    .min(3, "Username must be at least 3 characters"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);

  // Validate individual field
  const validateField = async (field: string, value: string) => {
    try {
      await validationSchema.validateAt(field, { [field]: value });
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
    if (field === "username") {
      validateField("username", username);
    } else if (field === "password") {
      validateField("password", password);
    }
  };

  // Handle field change
  const handleFieldChange = (field: string, value: string) => {
    if (field === "username") {
      setUsername(value);
      if (touched.username) {
        validateField("username", value);
      }
    } else if (field === "password") {
      setPassword(value);
      if (touched.password) {
        validateField("password", value);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({ username: true, password: true });

    // Validate all fields
    try {
      await validationSchema.validate({ username, password }, { abortEarly: false });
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
      const result = await dispatch(
        userLogin({
          loginId: username,
          password: password,
        })
      );

      if (userLogin.fulfilled.match(result)) {
        navigate("/dashboard");
      }
      // Error handling is now done in the redux slice
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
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
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    backgroundColor: "white",
  };

  const formContainerStyle = {
    width: "100%",
    maxWidth: "400px",
    padding: "2rem",
  };

  const titleStyle = {
    textAlign: "center" as const,
    marginBottom: "2rem",
    color: "#1e293b",
    fontSize: "2rem",
    fontWeight: "700",
  };

  const subtitleStyle = {
    textAlign: "center" as const,
    marginBottom: "2rem",
    color: "#64748b",
    fontSize: "1rem",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column" as const,
    gap: "1.5rem",
  };

  const inputGroupStyle = {
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.5rem",
  };

  const labelStyle = {
    fontWeight: "600",
    color: "#374151",
    fontSize: "0.9rem",
  };

  const inputStyle = {
    padding: "1rem",
    color: "black",
    border: "2px solid #e5e7eb",
    borderRadius: "12px",
    fontSize: "1rem",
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
    fontSize: "0.875rem",
    marginTop: "0.25rem",
    marginLeft: "0.25rem",
  };

  const passwordInputContainerStyle = {
    position: "relative" as const,
    display: "flex",
    alignItems: "center",
  };

  const passwordInputStyle = {
    ...inputStyle,
    paddingRight: "3rem", // Make room for the eye button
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
    padding: "1rem",
    background: loading
      ? "#9ca3af"
      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: loading ? "not-allowed" : "pointer",
    transition: "all 0.2s ease",
    marginTop: "1rem",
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

          .login-input:focus {
            border-color: #667eea !important;
            background-color: white !important;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1) !important;
          }

          .login-input.error:focus {
            border-color: #ef4444 !important;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
          }

          .login-button:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6) !important;
          }

          .eye-button:hover {
            color: #374151 !important;
            background-color: rgba(0, 0, 0, 0.05) !important;
          }

          @media (max-width: 768px) {
            .login-container {
              flex-direction: column !important;
            }
            .left-side {
              min-height: 200px !important;
              flex: none !important;
            }
            .right-side {
              flex: 1 !important;
            }
          }
        `}
      </style>
      <div className="login-container" style={containerStyle}>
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
              Create, manage, and analyze surveys with our powerful and
              intuitive platform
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
          <div style={formContainerStyle}>
            <h1 style={titleStyle}>Welcome Back</h1>
            <p style={subtitleStyle}>Please sign in to your account</p>

            {error && <div style={errorStyle}>{error}</div>}

            <form onSubmit={handleSubmit} style={formStyle}>
              <div style={inputGroupStyle}>
                <label htmlFor="username" style={labelStyle}>
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => handleFieldChange("username", e.target.value)}
                  onBlur={() => handleFieldBlur("username")}
                  className={`login-input ${errors.username ? 'error' : ''}`}
                  style={errors.username ? inputErrorStyle : inputStyle}
                  placeholder="Enter your username"
                  disabled={loading}
                />
                {errors.username && (
                  <div style={errorMessageStyle}>{errors.username}</div>
                )}
              </div>

              <div style={inputGroupStyle}>
                <label htmlFor="password" style={labelStyle}>
                  Password
                </label>
                <div style={passwordInputContainerStyle}>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => handleFieldChange("password", e.target.value)}
                    onBlur={() => handleFieldBlur("password")}
                    className={`login-input ${errors.password ? 'error' : ''}`}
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

              <button
                type="submit"
                className="login-button"
                style={buttonStyle}
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div
              style={{
                textAlign: "center",
                marginTop: "1.5rem",
                color: "#64748b",
                fontSize: "0.9rem",
              }}
            >
              Don't have an account?{" "}
              <span
                style={{
                  color: "#667eea",
                  textDecoration: "none",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
                onClick={() => navigate("/register")}
              >
                Sign up here
              </span>
            </div>

            <div
              style={{
                textAlign: "center",
                marginTop: "2rem",
                color: "#64748b",
                fontSize: "0.9rem",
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

export default Login;

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { userLogout } from "../redux/slices/authSlice";
import AddIcon from "@mui/icons-material/Add";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = async () => {
    try {
      await dispatch(userLogout());
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
      // Navigate to login even if logout API fails
      navigate("/login");
    }
  };

  const handleCreateSurvey = () => {
    navigate("/create-survey");
    // TODO: Navigate to create survey page
    // window.location.href = "https://accounts.google.com/o/oauth2/v2/auth/oauthchooseaccount?scope=openid%20profile%20email&redirect_uri=https%3A%2F%2Fmy.heyform.net%2Fconnect%2Fgoogle%2Fcallback&state=xEBZ7HUFfZEv&response_type=code&client_id=758414102116-0qk21dop9ccvrftr95t05mkorrrsjr5i.apps.googleusercontent.com&service=lso&o2v=2&flowName=GeneralOAuthFlow";

    console.log("Create survey clicked");
  };

  const headerStyle = {
    backgroundColor: "white",
    padding: "1rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    position: "sticky" as const,
    top: 0,
    zIndex: 1000,
  };

  const logoContainerStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  };

  const logoIconStyle = {
    width: "32px",
    height: "32px",
    backgroundColor: "#667eea",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontSize: "18px",
  };

  const brandNameStyle = {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#1e293b",
    margin: 0,
    cursor: "pointer",
  };

  const headerActionsStyle = {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  };

  const createFormButtonStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.75rem 1.5rem",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "0.9rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
  };

  const userIconStyle = {
    width: "40px",
    height: "40px",
    backgroundColor: "#e5e7eb",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#6b7280",
    cursor: "pointer",
    transition: "all 0.2s ease",
  };

  const profileContainerStyle = {
    position: "relative" as const,
  };

  const dropdownStyle = {
    position: "absolute" as const,
    top: "100%",
    right: 0,
    marginTop: "0.5rem",
    backgroundColor: "white",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
    minWidth: "200px",
    zIndex: 1001,
    overflow: "hidden",
  };

  const dropdownItemStyle = {
    color: "#374151",
    padding: "0.75rem 1rem",
    cursor: "pointer",
    borderBottom: "1px solid #f1f5f9",
    transition: "background-color 0.2s ease",
    fontSize: "0.9rem",
  };

  const userInfoStyle = {
    padding: "1rem",
    borderBottom: "1px solid #f1f5f9",
    backgroundColor: "#f8fafc",
  };

  return (
    <>
      <style>
        {`
          .create-form-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
          }
          
          .user-icon:hover {
            background-color: #d1d5db;
            color: #374151;
          }
          
          .dropdown-item:hover {
            background-color: #f8fafc;
          }
          
          @media (max-width: 768px) {
            .header-actions {
              gap: 0.5rem;
            }
            
            .create-form-button {
              padding: 0.5rem 1rem;
              font-size: 0.8rem;
            }
          }
        `}
      </style>
      <header style={headerStyle}>
        {/* Logo */}
        <div style={logoContainerStyle}>
          <div style={logoIconStyle}>
            <BarChartIcon />
          </div>
          <h1 onClick={() => navigate("/")} style={brandNameStyle}>
            SurveyTool
          </h1>
        </div>

        {/* Header Actions */}
        <div style={headerActionsStyle}>
          {/* Create Form Button */}
          <button
            className="create-form-button"
            style={createFormButtonStyle}
            onClick={handleCreateSurvey}
          >
            <AddIcon fontSize="small" />
            Create Form
          </button>

          {/* Profile Dropdown */}
          <div style={profileContainerStyle}>
            <div
              className="user-icon"
              style={userIconStyle}
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <PeopleIcon />
            </div>

            {isDropdownOpen && (
              <div style={dropdownStyle}>
                <div style={userInfoStyle}>
                  <div
                    style={{
                      fontWeight: "600",
                      color: "#1e293b",
                      fontSize: "0.9rem",
                    }}
                  >
                    {user?.username || "User"}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#64748b" }}>
                    SurveyTool
                  </div>
                </div>

                <div
                  className="dropdown-item"
                  style={dropdownItemStyle}
                  onClick={() => {
                    setIsDropdownOpen(false);
                    navigate("/profile");
                  }}
                >
                  👤 Profile
                </div>
                {/* 
                <div
                  className="dropdown-item"
                  style={dropdownItemStyle}
                  onClick={() => {
                    setIsDropdownOpen(false);
                    navigate("/settings");
                  }}
                >
                  ⚙️ Settings
                </div> */}

                <div
                  className="dropdown-item"
                  style={{
                    ...dropdownItemStyle,
                    borderBottom: "none",
                    color: "#ef4444",
                  }}
                  onClick={() => {
                    setIsDropdownOpen(false);
                    handleLogout();
                  }}
                >
                  🚪 Logout
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Click outside to close dropdown */}
        {isDropdownOpen && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 999,
            }}
            onClick={() => setIsDropdownOpen(false)}
          />
        )}
      </header>
    </>
  );
};

export default Header;

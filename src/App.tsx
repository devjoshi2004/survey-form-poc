import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useAppSelector } from "./redux/hooks";
import Header from "./layout/Header";
import ProtectedRoute from "./RoutesLayout/ProtectedRoute";
import Login from "./pages/login/Login";
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Dashboard from "./pages/dashboard/Dashboard";
import Profile from "./pages/profile/Profile";
// import Settings from "./pages/setting/Settings";
import NotFound from "./pages/NotFound";
import { DASHBOARD_ROUTER, FORM_BUILDER_ROUTER, LOGIN_ROUTER, PROFILE_ROUTER, REGISTER_ROUTER, SURVEY_ROUTER } from "./constant/routerConstant";
import "./App.css";
import Register from "./pages/sign-up/Register";
import BuilderPage from "./pages/form-builder/BuilderPage";
import SurveyPage from "./pages/preview-form/SurveyPage";

function App() {
  const { isAlreadyLoggedIn } = useAppSelector((state) => state.auth);

  return (
    <Router>
      <div className="app">
        {isAlreadyLoggedIn && <Header />}

         <main
           style={{
             backgroundColor: "#f8f9fa",
             minHeight: isAlreadyLoggedIn ? "calc(100vh - 80px)" : "100vh",
           }}
         >
           <Routes>
             {/* Public Routes */}
             <Route path="/" element={<Home />} />
             <Route path="/about" element={<About />} />
             <Route
               path={LOGIN_ROUTER}
               element={
                 isAlreadyLoggedIn ? <Navigate to="/dashboard" replace /> : <Login />
               }
             />
             <Route path={REGISTER_ROUTER} element={<Register />} />
             {/* Protected Routes Group */}
             <Route
               element={<ProtectedRoute isAuthenticated={isAlreadyLoggedIn} />}
             >
               <Route path={DASHBOARD_ROUTER} element={<Dashboard />} />
               <Route path={PROFILE_ROUTER} element={<Profile />} />
               <Route path={FORM_BUILDER_ROUTER} element={<BuilderPage />} />
               <Route path={SURVEY_ROUTER} element={<SurveyPage />} />
               {/* <Route path={SETTINGS_ROUTER} element={<Settings />} /> */}
             </Route>

             {/* Fallback Routes */}
             <Route
               path="*"
               element={
                 isAlreadyLoggedIn ? (
                   <NotFound />
                 ) : (
                   <Navigate to={LOGIN_ROUTER} replace />
                 )
               }
             />
           </Routes>
         </main>
      </div>
    </Router>
  );
}

export default App;

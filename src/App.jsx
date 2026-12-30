
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useLocation,
} from 'react-router-dom';

import { useEffect, useState } from 'react';

import './App.css';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EmployerRegisterPage from './pages/EmployerRegisterPage';
import ChooseRolePage from './pages/ChooseRolePage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import AuthCallbackPage from './pages/AuthCallbackPage';

import HomePage from './pages/HomePage';
import WelcomePage from './pages/WelcomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

import EmployerCabinet from './pages/EmployerCabinet';
import CandidateDashboardPage from './pages/CandidateDashboardPage';

import JobsPage from './pages/JobsPage';
import VacancyPage from './pages/VacancyPage';
import CreateVacancyPage from './pages/CreateVacancyPage';

import EmployerReviewsPage from './pages/EmployerReviewsPage';

import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminVacanciesPage from './pages/admin/AdminVacanciesPage';
import AdminVacancyReviewPage from './pages/admin/AdminVacancyReviewPage';

import ProtectedRoute from './components/ProtectedRoute';
import NotificationProvider from './components/NotificationProvider';

import { getCurrentUser } from './services/authService';

// старі адреси історії відгуків ведуть у кабінет
function ReviewsRedirect() {
  const { state } = useLocation();
  return <Navigate to="/dashboard-candidate?tab=reviews" state={state} replace />;
}

function NotFoundPage() {
  return (
    <div className="simple-page">
      <h2>Сторінку не знайдено</h2>
      <Link to="/">На головну</Link>
    </div>
  );
}

function AccountRedirect() {
  const [destination, setDestination] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function redirectUser() {
      try {
        const user = await getCurrentUser();

        if (cancelled) return;

        const role = Number(user?.role);
        
        if (role === 2) {
          setDestination('/admin');
        } else if (role === 1) {
          setDestination('/employer');
        } else if (role === 0) {
          setDestination('/dashboard-candidate');
        } else {
          setDestination('/');
        }
      } catch {
        if (!cancelled) {
          setDestination('/login');
        }
      }
    }

    redirectUser();

    return () => {
      cancelled = true;
    };
  }, []);

  if (!destination) {
    return <p>Завантаження профілю...</p>;
  }

  return <Navigate to={destination} replace />;
}

export default function App() {
  return (
    <NotificationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/register/employer" element={<EmployerRegisterPage />} />
          <Route path="/choose-role" element={<ChooseRolePage />} />

          <Route
            path="/forgot-password"
            element={<ForgotPasswordPage />}
          />

          <Route
            path="/reset-password"
            element={<ResetPasswordPage />}
          />

          <Route
            path="/verify-email"
            element={<VerifyEmailPage />}
          />

          <Route
            path="/auth/callback"
            element={<AuthCallbackPage />}
          />

          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:id" element={<VacancyPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<AccountRedirect />} />
            <Route path="/dashboard" element={<AccountRedirect />} />
            <Route path="/home" element={<HomePage />} />

            <Route
              path="/dashboard-candidate"
              element={<CandidateDashboardPage />}
            />

            <Route
              path="/candidate/reviews"
              element={<ReviewsRedirect />}
            />

            <Route
              path="/my-applications"
              element={<ReviewsRedirect />}
            />

            <Route
              path="/employer"
              element={<EmployerCabinet />}
            />

            <Route
              path="/employer/reviews"
              element={<EmployerReviewsPage />}
            />

            <Route
              path="/create-vacancy"
              element={<CreateVacancyPage />}
            />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={[2]} />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/vacancies" element={<AdminVacanciesPage />} />
          <Route
          path="/admin/vacancies/:id"
          element={<AdminVacancyReviewPage />}
          />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </NotificationProvider>
  );
}

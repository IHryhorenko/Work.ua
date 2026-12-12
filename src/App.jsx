
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
} from 'react-router-dom';

import './App.css';

// Сторінки авторизації
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ChooseRolePage from './pages/ChooseRolePage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import AuthCallbackPage from './pages/AuthCallbackPage';

// Головна сторінка
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

// Кабінети
import EmployerCabinet from './pages/EmployerCabinet';
import CandidateDashboardPage from './pages/CandidateDashboardPage';

// Вакансії
import JobsPage from './pages/JobsPage';
import VacancyPage from './pages/VacancyPage';
import CreateVacancyPage from './pages/CreateVacancyPage';

// Відгуки
import MyApplicationsPage from './pages/MyApplicationsPage';
import EmployerReviewsPage from './pages/EmployerReviewsPage';
import CandidateReviewsPage from './pages/CandidateReviewsPage';

// Компоненти
import ProtectedRoute from './components/ProtectedRoute';
import NotificationProvider from './components/NotificationProvider';

function NotFoundPage() {
  return (
    <div className="simple-page">
      <h2>Сторінку не знайдено</h2>
      <Link to="/">На головну</Link>
    </div>
  );
}

export default function App() {
  return (
    <NotificationProvider>
      <BrowserRouter>
        <Routes>
          {/* Публічні сторінки */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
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

          {/* Публічний перегляд вакансій */}
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:id" element={<VacancyPage />} />

          {/* Захищені сторінки */}
          <Route element={<ProtectedRoute />}>
            {/* Кабінет кандидата */}
            <Route path="/profile" element={<Navigate to="/dashboard" replace />} />
            <Route
              path="/dashboard"
              element={<CandidateDashboardPage />}
            />
            <Route
              path="/candidate/reviews"
              element={<CandidateReviewsPage />}
            />
            <Route
              path="/my-applications"
              element={<MyApplicationsPage />}
            />

            {/* Кабінет роботодавця */}
            <Route path="/employer" element={<EmployerCabinet />} />
            <Route
              path="/employer/reviews"
              element={<EmployerReviewsPage />}
            />
            <Route
              path="/create-vacancy"
              element={<CreateVacancyPage />}
            />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </NotificationProvider>
  );
}

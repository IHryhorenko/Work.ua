
import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { getCurrentUser } from '../services/authService';
import { ApiError } from '../services/api';

export default function ProtectedRoute() {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let cancelled = false;

    async function checkUser() {
      try {
        await getCurrentUser();

        if (!cancelled) {
          setStatus('authenticated');
        }
      } catch (error) {
        if (cancelled) return;

        if (error instanceof ApiError && error.status === 401) {
          setStatus('unauthenticated');
        } else if (error instanceof ApiError && error.status === 403) {
          setStatus('forbidden');
        } else {
          setStatus('error');
        }
      }
    }

    checkUser();

    return () => {
      cancelled = true;
    };
  }, []);

  if (status === 'loading') {
    return <p>Checking authentication...</p>;
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/login" replace />;
  }

  if (status === 'forbidden') {
    return <p>У вас немає доступу до цієї сторінки.</p>;
  }

  if (status === 'error') {
    return <p>Не вдалося перевірити авторизацію. Спробуйте пізніше.</p>;
  }

  return <Outlet />;
}

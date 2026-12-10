import { Outlet } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';
import AuthProvider from './AuthProvider';
import DemoSignIn from './DemoSignIn';
import { isDemoMode } from './demoMode';
import { useAuth } from './useAuth';
import AuthForm from './AuthForm';

// Decides what to show: loading, the login form, or the real Community pages.
function Gate() {
  const { t } = useLanguage();
  const { loading, session, profile } = useAuth();

  if (loading) return <p className="cm-muted">{t('community.loading')}</p>;
  if (!session || !profile) return isDemoMode ? <DemoSignIn /> : <AuthForm />;
  return <Outlet />; // renders the matched child route (CommunityPage or ClubPage)
}

export default function CommunityLayout() {
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  );
}
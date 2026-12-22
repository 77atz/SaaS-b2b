'use client';

import { useRouter } from 'next/navigation';
import { useDemo } from './demo-provider';

export function LogoutButton() {
  const router = useRouter();
  const { logout } = useDemo();

  function handleLogout() {
    logout();
    router.push('/login');
  }

  return (
    <button className="button ghost small" type="button" onClick={handleLogout}>
      Déconnexion
    </button>
  );
}

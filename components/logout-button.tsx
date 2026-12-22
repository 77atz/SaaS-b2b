'use client';

import { useRouter } from 'next/navigation';
import { useDemo } from './demo-provider';
import { Icon } from './icon';

export function LogoutButton() {
  const router = useRouter();
  const { logout } = useDemo();

  function handleLogout() {
    logout();
    router.push('/login');
  }

  return (
    <button className="button ghost small logout-button" type="button" onClick={handleLogout} title="Quitter la démo">
      <Icon name="logout" size={16} />
      <span>Quitter</span>
    </button>
  );
}

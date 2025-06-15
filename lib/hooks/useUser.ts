import { useAuthContext } from '../Context/Auth';

export function useUser() {
  const { user, loading, refreshUser, isConnected } = useAuthContext();
  return { user, loading, refreshUser, isConnected };
}

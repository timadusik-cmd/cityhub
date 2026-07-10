import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { apiFetch } from '@/lib/api';

export function useUserData() {
  const { data: session, status } = useSession();
  const [userData, setUserData] = useState<any>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      setLoading(false);
    } else if (status === "authenticated" && session?.user?.email) {
      apiFetch(`users/email/${session.user.email}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.id) {
            setUserData(data);
            setUserId(data.id);
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [session, status]);

  return { session, status, userData, userId, loading };
}

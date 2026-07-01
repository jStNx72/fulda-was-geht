import { useCallback, useEffect, useState } from 'react';

import { syncPushRegistration } from '@/lib/sync/pushRegistrationSync';

type PushRegistrationState = {
  registered: boolean;
  loading: boolean;
  error: string | null;
};

export function usePushRegistration() {
  const [state, setState] = useState<PushRegistrationState>({
    registered: false,
    loading: true,
    error: null,
  });

  const register = useCallback(async () => {
    setState((current) => ({ ...current, loading: true, error: null }));

    try {
      await syncPushRegistration();
      setState({ registered: true, loading: false, error: null });
    } catch (err) {
      setState({
        registered: false,
        loading: false,
        error: err instanceof Error ? err.message : 'Push-Registrierung fehlgeschlagen',
      });
    }
  }, []);

  useEffect(() => {
    void register();
  }, [register]);

  return {
    ...state,
    register,
  };
}

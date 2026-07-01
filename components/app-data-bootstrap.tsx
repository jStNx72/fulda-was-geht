import { useEffect } from 'react';

import { bootstrapAppData, shutdownAppData } from '@/lib/sync/appBootstrap';

export function AppDataBootstrap() {
  useEffect(() => {
    void bootstrapAppData();

    return () => {
      shutdownAppData();
    };
  }, []);

  return null;
}

import { useCallback, useEffect, useState } from 'react';

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback((message: string) => {
    console.log('Toast:', message);
  }, []);

  return { toast };
}

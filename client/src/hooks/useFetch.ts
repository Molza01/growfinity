import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

interface State<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  status?: number;
}

/** Minimal GET hook with abort handling. Pass null to skip the request. */
export function useFetch<T>(path: string | null): State<T> {
  const [state, setState] = useState<State<T>>({ data: null, loading: path !== null, error: null });

  useEffect(() => {
    if (path === null) return;
    const ctrl = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));
    api<T>(path, { signal: ctrl.signal })
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        setState({ data: null, loading: false, error: err.message, status: err.status });
      });
    return () => ctrl.abort();
  }, [path]);

  return state;
}

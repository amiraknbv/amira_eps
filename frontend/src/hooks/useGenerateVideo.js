import { useCallback, useMemo, useState } from 'react';
import axios from 'axios';

const useGenerateVideo = () => {
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const client = useMemo(() => {
    const instance = axios.create({
      baseURL: import.meta?.env?.VITE_API_BASE_URL || '/',
    });
    return instance;
  }, []);

  const triggerGeneration = useCallback(
    async (payload) => {
      setIsLoading(true);
      setError('');

      try {
        const response = await client.post('/api/generate', payload);
        setResult(response.data.result);
        return response.data.result;
      } catch (err) {
        const message = err.response?.data?.detail || err.message || 'Failed to generate video.';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [client],
  );

  const reset = useCallback(() => {
    setResult(null);
    setError('');
  }, []);

  return { triggerGeneration, reset, result, error, isLoading };
};

export default useGenerateVideo;

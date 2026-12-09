import { useEffect, useState } from 'react';

import { getProjectById } from '../api/projectApi.js';
import getErrorMessage from '../utils/getErrorMessage.js';

function useProject(id) {
  const [result, setResult] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  // Retrieve a project when the ID changes
  useEffect(() => {
    const controller = new AbortController();

    const loadProject = async () => {
      try {
        const data = await getProjectById(id, controller.signal);

        if (!controller.signal.aborted) {
          setResult({
            id,
            retryCount,
            project: data,
            error: '',
            notFound: false,
          });
        }
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        const status = error.response?.status;

        // AuthProvider handles unauthorized requests
        if (status === 401) {
          return;
        }

        setResult({
          id,
          retryCount,
          project: null,
          error: getErrorMessage(error, 'Unable to load the project.'),
          notFound: status === 404,
        });
      }
    };

    loadProject();

    return () => {
      controller.abort();
    };
  }, [id, retryCount]);

  // Only display results for the current request
  const isCurrentResult =
    result?.id === id && result?.retryCount === retryCount;

  const retry = () => {
    setRetryCount((previousCount) => previousCount + 1);
  };

  return {
    project: isCurrentResult ? result.project : null,
    loading: !isCurrentResult,
    error: isCurrentResult ? result.error : '',
    notFound: isCurrentResult ? result.notFound : false,
    retry,
  };
}

export default useProject;

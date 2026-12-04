import { useEffect, useState } from "react";

export function useAsync(fetcher) {
  const [result, setResult] = useState({
    source: null,
    data: null,
    error: "",
  });

  useEffect(() => {
    let active = true;

    fetcher()
      .then((data) => {
        if (active) setResult({ source: fetcher, data, error: "" });
      })
      .catch((error) => {
        if (active) {
          setResult({
            source: fetcher,
            data: null,
            error: error.message || "No se pudieron cargar los datos",
          });
        }
      });

      return () => {
        active = false;
      }
  }, [fetcher]);

  const settled = result.source === fetcher;

  return {
    data: settled ? result.data : null,
    error: settled ? result.error : "",
    loading: !settled
  };
}

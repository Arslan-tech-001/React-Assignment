import { useState, useEffect } from "react";

/**
 * useFetch: fetches JSON from `url` and tracks { data, loading, error }.
 * AbortController cancels the in-flight request if the url changes or the
 * component unmounts, so an old slow response can never overwrite a new one.
 */
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // ignore cancelled requests
        setError(err.message || "Something went wrong");
        setLoading(false);
      });

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

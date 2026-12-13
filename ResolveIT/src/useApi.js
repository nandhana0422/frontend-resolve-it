import { useCallback, useEffect, useState } from "react";

import { api } from "./api.js";

// Loads data from the API and ignores replies that arrive after the path has changed.
export function useApi(path) {
  const [state, setState] = useState({ data: null, error: "", loading: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let ignore = false;
    setState((previous) => ({ ...previous, error: "", loading: true }));
    api(path)
      .then((data) => !ignore && setState({ data, error: "", loading: false }))
      .catch((e) => !ignore && setState({ data: null, error: e.message, loading: false }));
    return () => {
      ignore = true;
    };
  }, [path, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  return { ...state, reload };
}

import { useCallback, useState } from "react";

import { AUDIENCES } from "../constants/studio";

// Who the visitor said they are (an AUDIENCES id, or null). Kept for this
// browser tab only, so Services and Projects can lead with what fits them.
const KEY = "diyb:audience";

const read = () => {
  try {
    const id = window.sessionStorage.getItem(KEY);
    return AUDIENCES.some((a) => a.id === id) ? id : null;
  } catch {
    return null; // storage can be blocked (private mode)
  }
};

export function saveAudience(id) {
  try {
    if (id) window.sessionStorage.setItem(KEY, id);
    else window.sessionStorage.removeItem(KEY);
  } catch {
    // Not remembered; everything still works.
  }
}

export function useAudience() {
  const [audience, setState] = useState(read);
  const setAudience = useCallback((id) => {
    saveAudience(id);
    setState(id);
  }, []);
  return [audience, setAudience];
}

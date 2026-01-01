import { useEffect } from "react";
export default function useTitle(t) {
  useEffect(() => {
    const p = document.title;
    document.title = t ? `Gamehub — ${t}` : "Gamehub — Home";
    return () => { document.title = p; };
  }, [t]);
}

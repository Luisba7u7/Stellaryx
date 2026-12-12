import { useCallback, useEffect, useState } from "react";
import { getSaved, toggleFavorite, toggleFollow } from "../utils/data.js";

const emptySavedItems = {
  favorites: [],
  followedLaunches: [],
  followedMissions: [],
};

export function useSaved() {
  const [saved, setSaved] = useState(emptySavedItems);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    getSaved()
      .then((data) => {
        if (cancelled) return;
        setSaved(data);
        setError("");
      })
      .catch((loadError) => {
        if (cancelled) return;
        setError(loadError.message);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const refresh = useCallback(async () => {
    try {
      setSaved(await getSaved());
      setError("");
    } catch (loadError) {
      setError(loadError.message);
    }
  }, []);

  async function favorite(item) {
    try {
      setSaved(await toggleFavorite(item));
      setError("");
    } catch (saveError) {
      setError(saveError.message);
    }
  }

  async function follow(item) {
    try {
      setSaved(await toggleFollow(item));
      setError("");
    } catch (saveError) {
      setError(saveError.message);
    }
  }
  return { saved, favorite, follow, error, refresh };
}

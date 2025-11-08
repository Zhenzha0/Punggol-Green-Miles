import * as Location from "expo-location";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { haversineDistanceInMeters, type Coordinate } from "../utils/geo";

export type TripMode = "Walk" | "Cycle" | "Bus" | "MRT" | "Scooter";
export type TrackerStatus = "idle" | "active" | "paused" | "completed";
type PermissionStatus = "unknown" | "granted" | "denied";

type TrackerState = {
  status: TrackerStatus;
  mode: TripMode;
  path: Coordinate[];
  distanceKm: number;
  durationSeconds: number;
  permissionStatus: PermissionStatus;
  error?: string;
};

const INITIAL_STATE: TrackerState = {
  status: "idle",
  mode: "Walk",
  path: [],
  distanceKm: 0,
  durationSeconds: 0,
  permissionStatus: "unknown",
};

const MIN_DISTANCE_METERS = 5;
const MAX_ACCEPTED_JUMP_METERS = 1000;

export const useTripTracker = () => {
  const [state, setState] = useState<TrackerState>(INITIAL_STATE);
  const ticker = useRef<NodeJS.Timeout | null>(null);
  const watcher = useRef<Location.LocationSubscription | null>(null);

  const stopTicker = useCallback(() => {
    if (ticker.current) {
      clearInterval(ticker.current);
      ticker.current = null;
    }
  }, []);

  const startTicker = useCallback(() => {
    stopTicker();
    ticker.current = setInterval(() => {
      setState((prev) => {
        if (prev.status !== "active") {
          return prev;
        }
        return {
          ...prev,
          durationSeconds: prev.durationSeconds + 1,
        };
      });
    }, 1000);
  }, [stopTicker]);

  const stopWatcher = useCallback(() => {
    if (watcher.current) {
      watcher.current.remove();
      watcher.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopTicker();
      stopWatcher();
    };
  }, [stopTicker, stopWatcher]);

  const appendCoordinate = useCallback((coordinate: Coordinate) => {
    setState((prev) => {
      if (prev.status !== "active") {
        return prev;
      }

      const lastPoint = prev.path[prev.path.length - 1];

      if (!lastPoint) {
        return {
          ...prev,
          path: [coordinate],
        };
      }

      const delta = haversineDistanceInMeters(lastPoint, coordinate);

      if (delta > MAX_ACCEPTED_JUMP_METERS) {
        return prev;
      }

      if (delta < MIN_DISTANCE_METERS) {
        const nextPath = [...prev.path];
        nextPath[nextPath.length - 1] = coordinate;
        return {
          ...prev,
          path: nextPath,
        };
      }

      return {
        ...prev,
        path: [...prev.path, coordinate],
        distanceKm: prev.distanceKm + delta / 1000,
      };
    });
  }, []);

  const startWatcher = useCallback(async () => {
    stopWatcher();

    watcher.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.Balanced,
        distanceInterval: 3,
        timeInterval: 2000,
      },
      (location) => {
        appendCoordinate({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      },
    );
  }, [appendCoordinate, stopWatcher]);

  const start = useCallback(
    async (mode: TripMode) => {
      setState((prev) => {
        if (prev.status === "active") {
          return prev;
        }
        return {
          ...INITIAL_STATE,
          status: "active",
          mode,
        };
      });

      startTicker();

      try {
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
          stopTicker();
          setState((prev) => ({
            ...prev,
            status: "idle",
            permissionStatus: "denied",
            error: "Location permission is required to track your journeys.",
          }));
          return;
        }

        setState((prev) => ({
          ...prev,
          permissionStatus: "granted",
          error: undefined,
        }));

        await startWatcher();
      } catch (error) {
        stopTicker();
        stopWatcher();
        setState((prev) => ({
          ...prev,
          status: "idle",
          error: "Unable to start location tracking. Check that GPS is enabled.",
        }));
      }
    },
    [startTicker, startWatcher, stopTicker, stopWatcher],
  );

  const pause = useCallback(() => {
    stopTicker();
    stopWatcher();
    setState((prev) => {
      if (prev.status !== "active") {
        return prev;
      }
      return { ...prev, status: "paused" };
    });
  }, [stopTicker, stopWatcher]);

  const resume = useCallback(async () => {
    startTicker();
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        stopTicker();
        setState((prev) => ({
          ...prev,
          status: "paused",
          permissionStatus: "denied",
          error: "Location permission is required to track your journeys.",
        }));
        return;
      }

      setState((prev) => ({
        ...prev,
        status: "active",
        permissionStatus: "granted",
        error: undefined,
      }));

      await startWatcher();
    } catch (error) {
      stopTicker();
      stopWatcher();
      setState((prev) => ({
        ...prev,
        status: "paused",
        error: "Unable to resume tracking. Check that GPS is enabled.",
      }));
    }
  }, [startTicker, startWatcher, stopTicker, stopWatcher]);

  const complete = useCallback(() => {
    stopTicker();
    stopWatcher();
    setState((prev) => {
      if (prev.status === "completed") {
        return prev;
      }
      return { ...prev, status: "completed" };
    });
  }, [stopTicker, stopWatcher]);

  const reset = useCallback(() => {
    stopTicker();
    stopWatcher();
    setState(INITIAL_STATE);
  }, [stopTicker, stopWatcher]);

  const formattedDuration = useMemo(() => {
    const minutes = Math.floor(state.durationSeconds / 60);
    const seconds = state.durationSeconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  }, [state.durationSeconds]);

  return {
    state,
    start,
    pause,
    resume,
    complete,
    reset,
    formattedDuration,
  };
};


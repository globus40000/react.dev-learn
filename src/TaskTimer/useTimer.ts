import { useCallback, useEffect, useRef, useState } from "react";

type TimerState =
  | { status: "stopped" }
  | { status: "running"; secondsElapsed: number }
  | { status: "paused"; secondsElapsed: number; reason: string };

export const useTimer = () => {
  const [timerState, setTimerState] = useState<TimerState>({
    status: "stopped",
  });

  const startTimer = useCallback(() => {
    setTimerState({
      status: "running",
      secondsElapsed: 0,
    });
  }, []);

  const stopTimer = useCallback(() => {
    setTimerState({ status: "stopped" });
  }, []);

  const pauseTimer = useCallback(() => {
    setTimerState((state) => {
      if (state.status === "running") {
        return {
          status: "paused",
          secondsElapsed: state.secondsElapsed,
          reason: "UFO came to Earth",
        };
      }
      return state;
    });
  }, []);

  const resumeTimer = useCallback(() => {
    setTimerState((state) => {
      if (state.status === "paused") {
        return {
          status: "running",
          secondsElapsed: state.secondsElapsed,
        };
      }
      return state;
    });
  }, []);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerState.status === "running") {
      timerRef.current = window.setInterval(() => {
        setTimerState((state) => {
          if (state.status === "running") {
            return {
              status: "running",
              secondsElapsed: state.secondsElapsed + 1,
            };
          }
          return state;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [timerState.status]);

  return { timerState, startTimer, stopTimer, pauseTimer, resumeTimer };
};

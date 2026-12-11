import { useCallback, useEffect, useReducer, useRef } from "react";

type TimerState =
  | { status: "stopped" }
  | { status: "running"; secondsElapsed: number }
  | { status: "paused"; secondsElapsed: number; reason: string };

interface StartAction {
  type: "START";
}
interface StopAction {
  type: "STOP";
}
interface PauseAction {
  type: "PAUSE";
  payload: { reason: string };
}
interface ResumeAction {
  type: "RESUME";
}
interface TickAction {
  type: "TICK";
}

type TimerAction =
  | StartAction
  | StopAction
  | PauseAction
  | ResumeAction
  | TickAction;

const reducer = (state: TimerState, action: TimerAction): TimerState => {
  switch (action.type) {
    case "START":
      return {
        status: "running",
        secondsElapsed: 0,
      };
    case "STOP":
      return {
        status: "stopped",
      };
    case "PAUSE":
      return state.status === "running"
        ? {
            status: "paused",
            secondsElapsed: state.secondsElapsed,
            reason: action.payload.reason,
          }
        : state;
    case "RESUME":
      return state.status === "paused"
        ? {
            status: "running",
            secondsElapsed: state.secondsElapsed,
          }
        : state;
    case "TICK":
      return state.status === "running"
        ? {
            status: "running",
            secondsElapsed: state.secondsElapsed + 1,
          }
        : state;
    default:
      return state;
  }
};

const initialState: TimerState = { status: "stopped" };

export const useTimer = () => {
  const [timerState, dispatch] = useReducer(reducer, initialState);

  const startTimer = useCallback(() => {
    dispatch({ type: "START" });
  }, []);

  const stopTimer = useCallback(() => {
    dispatch({ type: "STOP" });
  }, []);

  const pauseTimer = useCallback(() => {
    dispatch({ type: "PAUSE", payload: { reason: "UFO came to Earth" } });
  }, []);

  const resumeTimer = useCallback(() => {
    dispatch({ type: "RESUME" });
  }, []);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerState.status === "running") {
      timerRef.current = window.setInterval(() => {
        dispatch({ type: "TICK" });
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

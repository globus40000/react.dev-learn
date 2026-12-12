import { useCallback, useEffect, useReducer, useRef } from "react";

type TimerState =
  | { status: "stopped" }
  | { status: "running"; secondsElapsed: number }
  | { status: "paused"; secondsElapsed: number; reason: string };

const ActionType = {
  START: "START",
  STOP: "STOP",
  PAUSE: "PAUSE",
  RESUME: "RESUME",
  TICK: "TICK",
} as const;

interface StartAction {
  type: typeof ActionType.START;
}
interface StopAction {
  type: typeof ActionType.STOP;
}
interface PauseAction {
  type: typeof ActionType.PAUSE;
  payload: { reason: string };
}
interface ResumeAction {
  type: typeof ActionType.RESUME;
}
interface TickAction {
  type: typeof ActionType.TICK;
}

type TimerAction =
  | StartAction
  | StopAction
  | PauseAction
  | ResumeAction
  | TickAction;

const reducer = (state: TimerState, action: TimerAction): TimerState => {
  switch (action.type) {
    case ActionType.START:
      return {
        status: "running",
        secondsElapsed: 0,
      };
    case ActionType.STOP:
      return {
        status: "stopped",
      };
    case ActionType.PAUSE:
      return state.status === "running"
        ? {
            status: "paused",
            secondsElapsed: state.secondsElapsed,
            reason: action.payload.reason,
          }
        : state;
    case ActionType.RESUME:
      return state.status === "paused"
        ? {
            status: "running",
            secondsElapsed: state.secondsElapsed,
          }
        : state;
    case ActionType.TICK:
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
    dispatch({ type: ActionType.START });
  }, []);

  const stopTimer = useCallback(() => {
    dispatch({ type: ActionType.STOP });
  }, []);

  const pauseTimer = useCallback(() => {
    dispatch({
      type: ActionType.PAUSE,
      payload: { reason: "UFO came to Earth" },
    });
  }, []);

  const resumeTimer = useCallback(() => {
    dispatch({ type: ActionType.RESUME });
  }, []);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerState.status === "running") {
      timerRef.current = window.setInterval(() => {
        dispatch({ type: ActionType.TICK });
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

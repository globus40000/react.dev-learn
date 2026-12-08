import { useEffect, useRef, useState } from "react";

type TimerState =
  | { status: "stopped" }
  | { status: "running"; secondsElapsed: number }
  | { status: "paused"; secondsElapsed: number; reason: string };

export const TaskTimer = () => {
  const [timerState, setTimerState] = useState<TimerState>({
    status: "stopped",
  });

  const startTimer = () => {
    setTimerState({
      status: "running",
      secondsElapsed: 0,
    });
  };
  const stopTimer = () => {
    setTimerState({ status: "stopped" });
  };
  const pauseTimer = () => {
    if (timerState.status === "running") {
      setTimerState({
        status: "paused",
        secondsElapsed: timerState.secondsElapsed,
        reason: "UFO came to Earth",
      });
    }
  };
  const resumeTimer = () => {
    if (timerState.status === "paused") {
      setTimerState({
        status: "running",
        secondsElapsed: timerState.secondsElapsed,
      });
    }
  };

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerState.status == "running") {
      timerRef.current = setInterval(() => {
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
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [timerState.status]);

  return (
    <div>
      <div>
        {timerState.status === "stopped" && <p>Timer is stopped</p>}
        {timerState.status === "running" && (
          <p>Timer is running {timerState.secondsElapsed} seconds</p>
        )}
        {timerState.status === "paused" && (
          <p>
            Timer is paused ({timerState.reason}), already run{" "}
            {timerState.secondsElapsed} seconds
          </p>
        )}
      </div>
      <div>
        {timerState.status === "stopped" && (
          <button type="button" onClick={startTimer}>
            Start timer
          </button>
        )}
        {timerState.status === "running" && (
          <div>
            <button type="button" onClick={stopTimer}>
              Stop timer
            </button>
            <button type="button" onClick={pauseTimer}>
              Pause timer
            </button>
          </div>
        )}
        {timerState.status === "paused" && (
          <div>
            <button type="button" onClick={stopTimer}>
              Stop timer
            </button>
            <button type="button" onClick={resumeTimer}>
              Resume timer
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

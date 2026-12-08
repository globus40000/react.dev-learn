import { useTimer } from "./useTimer";

export const TaskTimer = () => {
  const { timerState, startTimer, stopTimer, pauseTimer, resumeTimer } =
    useTimer();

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

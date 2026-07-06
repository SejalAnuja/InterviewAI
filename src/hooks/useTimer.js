/**
 * useTimer
 *
 * Countdown timer for the Live Interview screen.
 * Counts down from initialSeconds to 0, then calls onExpire.
 *
 * Features:
 *   - start(), pause(), reset() controls
 *   - isRunning, isExpired flags
 *   - Formatted display string (MM:SS)
 *   - onExpire callback when timer reaches 0
 *   - onWarning callback when below warningThreshold (default 30s)
 *
 * Usage:
 *   const timer = useTimer({
 *     initialSeconds: 120,
 *     onExpire: () => goToNext(),
 *     onWarning: () => setWarning(true),
 *   });
 *
 *   <Timer seconds={timer.seconds} formatted={timer.formatted} />
 */

import { useState, useEffect, useRef, useCallback } from 'react';

const useTimer = ({
  initialSeconds  = 120,
  autoStart       = false,
  onExpire        = () => {},
  onWarning       = () => {},
  warningThreshold = 30,
} = {}) => {
  const [seconds,   setSeconds]   = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [isExpired, setIsExpired] = useState(false);
  const [hasWarned, setHasWarned] = useState(false);

  const intervalRef   = useRef(null);
  const onExpireRef   = useRef(onExpire);
  const onWarningRef  = useRef(onWarning);

  // Keep callbacks fresh without restarting the timer
  useEffect(() => { onExpireRef.current  = onExpire;  }, [onExpire]);
  useEffect(() => { onWarningRef.current = onWarning; }, [onWarning]);

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        // Warning threshold
        if (prev === warningThreshold + 1 && !hasWarned) {
          setHasWarned(true);
          onWarningRef.current();
        }
        // Expired
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setIsRunning(false);
          setIsExpired(true);
          onExpireRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isRunning, hasWarned, warningThreshold]);

  const start = useCallback(() => {
    if (!isExpired) setIsRunning(true);
  }, [isExpired]);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback((newSeconds = initialSeconds) => {
    clearInterval(intervalRef.current);
    setSeconds(newSeconds);
    setIsRunning(false);
    setIsExpired(false);
    setHasWarned(false);
  }, [initialSeconds]);

  const restart = useCallback((newSeconds = initialSeconds) => {
    reset(newSeconds);
    setTimeout(() => setIsRunning(true), 0);
  }, [reset, initialSeconds]);

  // Format as MM:SS
  const minutes   = Math.floor(seconds / 60);
  const remaining = seconds % 60;
  const formatted = `${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`;

  // Percentage remaining (for progress ring)
  const percentRemaining = Math.round((seconds / initialSeconds) * 100);

  // Urgency state for styling
  const urgency = seconds <= warningThreshold
    ? 'danger'
    : seconds <= warningThreshold * 2
      ? 'warning'
      : 'normal';

  return {
    seconds,
    formatted,
    percentRemaining,
    urgency,
    isRunning,
    isExpired,
    start,
    pause,
    reset,
    restart,
  };
};

export default useTimer;

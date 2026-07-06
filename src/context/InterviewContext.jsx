/**
 * InterviewAI — InterviewContext
 *
 * Manages the complete lifecycle of one interview session:
 *   - config         — type, company, difficulty, language, etc.
 *   - questions[]    — loaded from backend / dummy data
 *   - currentIndex   — which question the user is on
 *   - answers{}      — map of questionId → { text, code, transcript, timeTaken }
 *   - sessionStatus  — 'idle' | 'loading' | 'active' | 'submitting' | 'completed'
 *   - results        — AI evaluation response after submission
 *   - activeInterview— full interview document from backend
 *
 * Setup flow (Phase 3):
 *   1. InterviewSetupPage calls setupInterview(config)
 *   2. Context calls interviewService.createInterview(config)
 *   3. Questions stored, status → 'active'
 *   4. Navigate to /interview/live
 *
 * Submission flow:
 *   1. LiveInterviewPage calls submitInterview()
 *   2. Context calls interviewService.submitInterview(id)
 *   3. Results stored, status → 'completed'
 *   4. Navigate to /interview/result
 *
 * Backend mapping: Interviews, Questions, Answers, Feedbacks collections.
 *
 * Phase 3: Each service call becomes an active Axios request.
 *          InterviewSession heartbeat starts here via setInterval.
 */

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useRef,
} from 'react';
import interviewService from '../services/interview/interview.service.js';

const InterviewContext = createContext(null);

export const InterviewProvider = ({ children }) => {
  const [config,          setConfig]          = useState(null);
  const [activeInterview, setActiveInterview] = useState(null);
  const [questions,       setQuestions]       = useState([]);
  const [currentIndex,    setCurrentIndex]    = useState(0);
  const [answers,         setAnswers]         = useState({});  // { [questionId]: answerObj }
  const [sessionStatus,   setSessionStatus]   = useState('idle');
  const [results,         setResults]         = useState(null);
  const [error,           setError]           = useState(null);

  // Ref for heartbeat interval (Phase 3: sends to InterviewSession collection)
  const heartbeatRef = useRef(null);

  // ── Setup interview ───────────────────────────────────
  const setupInterview = useCallback(async (interviewConfig) => {
    setSessionStatus('loading');
    setError(null);
    try {
      const interview = await interviewService.createInterview(interviewConfig);
      setConfig(interviewConfig);
      setActiveInterview(interview);
      setQuestions(interview.questions || []);
      setCurrentIndex(0);
      setAnswers({});
      setResults(null);
      setSessionStatus('active');
      return { success: true, interviewId: interview._id };
    } catch (err) {
      setError(err?.message || 'Failed to create interview');
      setSessionStatus('idle');
      return { success: false, message: err?.message };
    }
  }, []);

  // ── Save answer for current question ─────────────────
  const saveAnswer = useCallback(async ({ answerText = '', answerCode = '', voiceTranscript = '', timeTaken = 0 }) => {
    const question = questions[currentIndex];
    if (!question || !activeInterview) return;

    const answerPayload = { answerText, answerCode, voiceTranscript, timeTaken };

    // Optimistic local save
    setAnswers((prev) => ({
      ...prev,
      [question._id]: answerPayload,
    }));

    // Phase 3: also persists to backend immediately
    try {
      await interviewService.submitAnswer(activeInterview._id, {
        questionId: question._id,
        ...answerPayload,
      });
    } catch {
      // Non-blocking — answer is already saved locally
    }
  }, [questions, currentIndex, activeInterview]);

  // ── Navigate questions ────────────────────────────────
  const goToNext = useCallback(() => {
    setCurrentIndex((i) => Math.min(i + 1, questions.length - 1));
  }, [questions.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((i) => Math.max(i - 1, 0));
  }, []);

  const goToIndex = useCallback((index) => {
    if (index >= 0 && index < questions.length) {
      setCurrentIndex(index);
    }
  }, [questions.length]);

  // ── Submit entire interview ───────────────────────────
  const submitInterview = useCallback(async () => {
    if (!activeInterview) return { success: false };
    setSessionStatus('submitting');
    try {
      const result = await interviewService.submitInterview(activeInterview._id);
      const fullResults = await interviewService.getResults(activeInterview._id);
      setResults(fullResults);
      setSessionStatus('completed');
      // Phase 3: clear heartbeat interval here
      if (heartbeatRef.current) clearInterval(heartbeatRef.current);
      return { success: true };
    } catch (err) {
      setError(err?.message || 'Submission failed');
      setSessionStatus('active');
      return { success: false, message: err?.message };
    }
  }, [activeInterview]);

  // ── Abandon / exit interview ──────────────────────────
  const abandonInterview = useCallback(() => {
    if (heartbeatRef.current) clearInterval(heartbeatRef.current);
    setSessionStatus('idle');
    // Phase 3: call interviewService.updateStatus(id, 'abandoned')
  }, []);

  // ── Reset context (navigate away from results) ────────
  const resetInterview = useCallback(() => {
    setConfig(null);
    setActiveInterview(null);
    setQuestions([]);
    setCurrentIndex(0);
    setAnswers({});
    setResults(null);
    setSessionStatus('idle');
    setError(null);
  }, []);

  // ── Derived helpers ───────────────────────────────────
  const currentQuestion  = questions[currentIndex] || null;
  const isFirstQuestion  = currentIndex === 0;
  const isLastQuestion   = currentIndex === questions.length - 1;
  const answeredCount    = Object.keys(answers).length;
  const progressPercent  = questions.length > 0
    ? Math.round((answeredCount / questions.length) * 100)
    : 0;

  const value = useMemo(() => ({
    // State
    config,
    activeInterview,
    questions,
    currentIndex,
    currentQuestion,
    answers,
    sessionStatus,
    results,
    error,
    // Derived
    isFirstQuestion,
    isLastQuestion,
    answeredCount,
    progressPercent,
    totalQuestions: questions.length,
    // Actions
    setupInterview,
    saveAnswer,
    goToNext,
    goToPrev,
    goToIndex,
    submitInterview,
    abandonInterview,
    resetInterview,
  }), [
    config, activeInterview, questions, currentIndex, currentQuestion,
    answers, sessionStatus, results, error,
    isFirstQuestion, isLastQuestion, answeredCount, progressPercent,
    setupInterview, saveAnswer, goToNext, goToPrev, goToIndex,
    submitInterview, abandonInterview, resetInterview,
  ]);

  return (
    <InterviewContext.Provider value={value}>
      {children}
    </InterviewContext.Provider>
  );
};

export const useInterview = () => {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error('useInterview must be used within an InterviewProvider');
  }
  return context;
};

export default InterviewContext;

/**
 * InterviewAI — ResumeContext
 *
 * Manages:
 *   - resumes[]          — all uploaded resumes for the user
 *   - activeResume       — the currently selected/active resume
 *   - uploadProgress     — 0–100 percentage during upload
 *   - isUploading        — upload in progress flag
 *   - isAnalyzing        — AI analysis in progress flag
 *   - isLoading          — initial fetch in progress
 *   - uploadResume()     — handle file → service → update state
 *   - deleteResume()     — remove from list
 *   - analyzeResume()    — trigger AI analysis, update activeResume
 *   - setActiveResume()  — user selects a different resume
 *
 * Used by:
 *   - ResumePage          (primary consumer)
 *   - DashboardContext    (reads activeResume for status card)
 *   - InterviewSetupPage  (optionally attaches resume to interview)
 *
 * Phase 3: All service methods become Axios calls.
 *          uploadResume uses FormData with Multer on the backend.
 *          Upload progress tracked via Axios onUploadProgress callback.
 *
 * Backend mapping: Resumes collection (Phase 1 blueprint)
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import resumeService from '../services/resume/resume.service.js';

const ResumeContext = createContext(null);

export const ResumeProvider = ({ children }) => {
  const [resumes,        setResumes]        = useState([]);
  const [activeResume,   setActiveResume]   = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading,    setIsUploading]    = useState(false);
  const [isAnalyzing,    setIsAnalyzing]    = useState(false);
  const [isLoading,      setIsLoading]      = useState(true);
  const [error,          setError]          = useState(null);

  // ── Load resumes on mount ─────────────────────────────
  useEffect(() => {
    const load = async () => {
      try {
        const data = await resumeService.getResumes();
        setResumes(data);
        // Auto-select the active resume
        const active = data.find((r) => r.isActive) || data[0] || null;
        setActiveResume(active);
      } catch (err) {
        setError(err?.message || 'Failed to load resumes');
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  // ── Upload ────────────────────────────────────────────
  const uploadResume = useCallback(async (file) => {
    setIsUploading(true);
    setUploadProgress(0);
    setError(null);

    // Simulate progress for Phase 2
    const progressInterval = setInterval(() => {
      setUploadProgress((p) => {
        if (p >= 90) { clearInterval(progressInterval); return 90; }
        return p + 10;
      });
    }, 150);

    try {
      const formData = new FormData();
      formData.append('resume', file);
      // Phase 3: pass onUploadProgress callback to resumeService
      const newResume = await resumeService.uploadResume(formData);
      clearInterval(progressInterval);
      setUploadProgress(100);
      setResumes((prev) => [newResume, ...prev]);
      setActiveResume(newResume);
      return { success: true, resume: newResume };
    } catch (err) {
      clearInterval(progressInterval);
      setError(err?.message || 'Upload failed');
      return { success: false, message: err?.message };
    } finally {
      setIsUploading(false);
      setTimeout(() => setUploadProgress(0), 1000);
    }
  }, []);

  // ── Delete ────────────────────────────────────────────
  const deleteResume = useCallback(async (id) => {
    try {
      await resumeService.deleteResume(id);
      setResumes((prev) => prev.filter((r) => r._id !== id));
      if (activeResume?._id === id) {
        const remaining = resumes.filter((r) => r._id !== id);
        setActiveResume(remaining[0] || null);
      }
      return { success: true };
    } catch (err) {
      setError(err?.message || 'Delete failed');
      return { success: false };
    }
  }, [activeResume, resumes]);

  // ── Trigger AI analysis ───────────────────────────────
  const analyzeResume = useCallback(async (id) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const analysis = await resumeService.analyzeResume(id);
      // Update the resume in state with new analysis
      setResumes((prev) =>
        prev.map((r) => r._id === id ? { ...r, aiAnalysis: analysis } : r),
      );
      if (activeResume?._id === id) {
        setActiveResume((prev) => ({ ...prev, aiAnalysis: analysis }));
      }
      return { success: true, analysis };
    } catch (err) {
      setError(err?.message || 'Analysis failed');
      return { success: false };
    } finally {
      setIsAnalyzing(false);
    }
  }, [activeResume]);

  // ── Select active resume ──────────────────────────────
  const selectResume = useCallback((id) => {
    const found = resumes.find((r) => r._id === id);
    if (found) setActiveResume(found);
  }, [resumes]);

  const value = useMemo(() => ({
    resumes,
    activeResume,
    uploadProgress,
    isUploading,
    isAnalyzing,
    isLoading,
    error,
    hasResume: resumes.length > 0,
    uploadResume,
    deleteResume,
    analyzeResume,
    selectResume,
    setActiveResume,
  }), [
    resumes, activeResume, uploadProgress,
    isUploading, isAnalyzing, isLoading, error,
    uploadResume, deleteResume, analyzeResume, selectResume,
  ]);

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};

export default ResumeContext;

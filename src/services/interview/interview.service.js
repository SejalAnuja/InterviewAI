/**
 * InterviewAI — Interview Service
 *
 * Phase 2: Returns dummy data.
 * Phase 3: Replace with axiosClient calls to /api/interview/*
 *
 * Backend mapping:
 *   createInterview() → POST /api/interview/create
 *   getInterviews()   → GET  /api/interview
 *   getInterview()    → GET  /api/interview/:id
 *   submitAnswer()    → POST /api/interview/:id/answer
 *   submitInterview() → POST /api/interview/:id/submit
 *   getResults()      → GET  /api/interview/:id/results
 *   deleteInterview() → DELETE /api/interview/:id
 */

import { dummyQuestions, dummyFeedback, dummyInterviewHistory } from '../../data/interviewData.js';

const interviewService = {

  createInterview: async (config) => {
    await new Promise((r) => setTimeout(r, 1200)); // Simulate AI question generation
    return Promise.resolve({
      _id:        'int_new_001',
      ...config,
      status:     'in-progress',
      questions:  dummyQuestions,
      createdAt:  new Date().toISOString(),
    });
  },

  getInterviews: async ({ page = 1, limit = 10, type, company } = {}) => {
    await new Promise((r) => setTimeout(r, 400));
    return Promise.resolve({
      interviews: dummyInterviewHistory,
      total:      dummyInterviewHistory.length,
      page,
      limit,
    });
  },

  getInterview: async (id) => {
    return Promise.resolve({
      _id:       id,
      type:      'technical',
      company:   'Google',
      difficulty:'hard',
      status:    'in-progress',
      questions: dummyQuestions,
    });
  },

  submitAnswer: async (interviewId, { questionId, answerText, answerCode, voiceTranscript, timeTaken }) => {
    return Promise.resolve({ message: 'Answer saved', answerId: 'ans_' + Date.now() });
  },

  submitInterview: async (interviewId) => {
    await new Promise((r) => setTimeout(r, 2000)); // Simulate AI evaluation
    return Promise.resolve({
      interviewId,
      status:     'completed',
      totalScore: 78,
      maxScore:   100,
    });
  },

  getResults: async (interviewId) => {
    await new Promise((r) => setTimeout(r, 500));
    return Promise.resolve({
      interview: { _id: interviewId, totalScore: 78, type: 'technical', company: 'Google' },
      feedbacks: dummyQuestions.map((q) => ({ questionId: q._id, ...dummyFeedback })),
    });
  },

  deleteInterview: async (id) => {
    return Promise.resolve({ message: 'Interview deleted' });
  },
};

export default interviewService;

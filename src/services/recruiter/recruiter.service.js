/**
 * InterviewAI — Recruiter Service
 *
 * Phase 2: Returns dummy data.
 * Phase 3: Replace with axiosClient calls to /api/recruiter/*
 */

import { dummyCandidates, dummyInterviewTemplates } from '../../data/recruiterData.js';

const recruiterService = {

  /** Phase 3: GET /api/recruiter/candidates */
  getCandidates: async () => {
    await new Promise((r) => setTimeout(r, 500));
    return Promise.resolve(dummyCandidates);
  },

  /** Phase 3: POST /api/recruiter/invite */
  inviteCandidate: async ({ email, templateId }) => {
    await new Promise((r) => setTimeout(r, 600));
    return Promise.resolve({ message: `Invite sent to ${email}`, inviteLink: 'https://interviewai.app/join/abc123' });
  },

  /** Phase 3: GET /api/recruiter/candidates/:userId/results */
  getCandidateResults: async (userId) => {
    return Promise.resolve({ candidateId: userId, avgScore: 78, interviews: 3 });
  },

  /** Phase 3: GET /api/recruiter/templates */
  getTemplates: async () => {
    return Promise.resolve(dummyInterviewTemplates);
  },

  /** Phase 3: POST /api/recruiter/templates */
  createTemplate: async (template) => {
    return Promise.resolve({ ...template, _id: 'tmpl_new', createdAt: new Date().toISOString() });
  },
};

export default recruiterService;

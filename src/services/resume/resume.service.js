/**
 * InterviewAI — Resume Service
 *
 * Phase 2: Returns dummy data.
 * Phase 3: Replace with axiosClient calls to /api/resume/*
 *
 * Backend mapping:
 *   uploadResume()   → POST /api/resume/upload  (multipart/form-data)
 *   getResumes()     → GET  /api/resume
 *   getResume()      → GET  /api/resume/:id
 *   deleteResume()   → DELETE /api/resume/:id
 *   analyzeResume()  → POST /api/resume/:id/analyze
 *   getAnalysis()    → GET  /api/resume/:id/analysis
 */

const dummyResume = {
  _id:              'res_001',
  originalFileName: 'Sejal_Sharma_Resume.pdf',
  fileSize:          245000,
  isActive:          true,
  uploadedAt:       '2025-02-20T10:00:00Z',
  parsedData: {
    skills:          ['React', 'Node.js', 'Python', 'MongoDB', 'SQL'],
    technicalSkills: ['Docker', 'Git', 'REST APIs'],
    softSkills:      ['Leadership', 'Communication', 'Team Collaboration'],
    experienceLevel: 'fresher',
    domain:          'Full Stack Web Development',
    experience: [
      {
        company:     'TechStartup Pvt Ltd',
        role:        'Frontend Developer Intern',
        duration:    '3 months',
        description: 'Built React components for the admin dashboard',
      },
    ],
    education: [
      {
        institution: 'KIIT University',
        degree:      'B.Tech Computer Science',
        year:        '2025',
        gpa:         '8.6',
      },
    ],
    projects: [
      {
        name:        'E-Commerce Platform',
        description: 'Full-stack app with React, Node.js, and MongoDB',
        tech:        ['React', 'Node.js', 'MongoDB', 'Stripe'],
      },
    ],
    certifications: ['AWS Cloud Practitioner'],
    achievements:   ['Hackathon Winner — KIIT Hack 2024'],
  },
  aiAnalysis: {
    atsScore:        68,
    overallScore:    72,
    missingKeywords: ['CI/CD', 'System Design', 'Microservices'],
    strengths:       ['Strong project section', 'Relevant internship', 'Clean formatting'],
    weaknesses:      ['No system design experience', 'Missing LinkedIn URL'],
    suggestions:     ['Add CI/CD keywords', 'Quantify achievements with numbers'],
    analysisDate:    '2025-02-20T10:05:00Z',
  },
};

const resumeService = {

  uploadResume: async (formData) => {
    await new Promise((r) => setTimeout(r, 1500));
    return Promise.resolve(dummyResume);
  },

  getResumes: async () => {
    await new Promise((r) => setTimeout(r, 400));
    return Promise.resolve([dummyResume]);
  },

  getResume: async (id) => {
    return Promise.resolve(dummyResume);
  },

  deleteResume: async (id) => {
    return Promise.resolve({ message: 'Resume deleted successfully' });
  },

  analyzeResume: async (id) => {
    await new Promise((r) => setTimeout(r, 2000)); // Simulate AI call
    return Promise.resolve(dummyResume.aiAnalysis);
  },

  getAnalysis: async (id) => {
    return Promise.resolve(dummyResume.aiAnalysis);
  },
};

export default resumeService;

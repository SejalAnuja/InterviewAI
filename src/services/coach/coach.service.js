/**
 * InterviewAI — Career Coach Service
 *
 * Phase 2: Returns dummy data / simulated AI responses.
 * Phase 3: Replace with axiosClient calls to /api/coach/*
 *
 * Backend mapping:
 *   sendMessage()      → POST /api/coach/chat
 *   getSuggestions()   → GET  /api/coach/suggestions
 *
 * The coach chat is a stateful conversation. Phase 3 will send the
 * full conversationHistory array in each request body so the backend
 * Gemini prompt has full context (see gemini.service.js in backend).
 */

const dummyResponses = [
  "Based on your recent interview performance, I'd recommend focusing on System Design concepts. Your technical fundamentals are strong, but System Design answers need more structure — start every answer by clarifying requirements before jumping into design.",
  "Your communication scores have improved by 12% this month — that's excellent progress! For your upcoming Google interview, practice the STAR method specifically for questions about handling ambiguity.",
  "Looking at your skill breakdown, Dynamic Programming is your weakest area at 52%. I recommend the NeetCode DP playlist — 20 problems covering all major patterns. Two weeks of focused practice should push this above 70%.",
  "Great question! For Flipkart SDE-1 interviews, they typically focus on: (1) Data Structures and Algorithms, (2) OOP concepts, (3) One system design question for experienced candidates. Based on your profile, focus on arrays, linked lists, and trees.",
];

let responseIndex = 0;

const coachService = {

  /**
   * Send a message to the AI career coach.
   * Phase 3: POST /api/coach/chat
   * Body: { message: string, conversationHistory: Message[] }
   * Returns: { reply: string, suggestions: string[] }
   */
  sendMessage: async ({ message, conversationHistory = [] }) => {
    await new Promise((r) => setTimeout(r, 1200)); // Simulate AI latency
    const reply = dummyResponses[responseIndex % dummyResponses.length];
    responseIndex += 1;
    return Promise.resolve({
      reply,
      suggestions: [
        'Tell me about System Design best practices',
        'How should I prepare for a Google interview?',
        'What topics should I focus on this week?',
      ],
    });
  },

  /**
   * Get AI-generated improvement suggestions based on analytics.
   * Phase 3: GET /api/coach/suggestions
   * Returns: { tips: Suggestion[], roadmap: RoadmapItem[] }
   */
  getSuggestions: async () => {
    await new Promise((r) => setTimeout(r, 800));
    return Promise.resolve({
      tips: [
        {
          category: 'Technical',
          tip:      'Your System Design score is 23% below average. Practice 3 designs per week.',
          priority: 'high',
        },
        {
          category: 'Communication',
          tip:      'Use the STAR method consistently — your behavioral answers lack structured outcomes.',
          priority: 'medium',
        },
        {
          category: 'Coding',
          tip:      "You're solving problems correctly but missing edge cases. Always ask: empty input? Single element? Overflow?",
          priority: 'medium',
        },
      ],
      roadmap: [
        { week: 1, focus: 'Arrays, Hashing, Two Pointers',      resources: ['NeetCode Arrays', 'LeetCode Top 50'] },
        { week: 2, focus: 'Trees, Graphs, BFS/DFS',             resources: ['NeetCode Trees', 'Graph Theory Intro'] },
        { week: 3, focus: 'Dynamic Programming Fundamentals',   resources: ['NeetCode DP', 'DP Patterns Guide'] },
        { week: 4, focus: 'System Design + Mock Interviews',    resources: ['Grokking System Design', '5 mock interviews'] },
      ],
    });
  },
};

export default coachService;

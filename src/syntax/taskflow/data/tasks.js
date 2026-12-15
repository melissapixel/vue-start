import { ref } from 'vue'
export const tasks = ref([
  {
    id: 1,
    title: 'Design Homepage Mockup',
    description: 'Create wireframes and high-fidelity UI for the new landing page.',
    deadline: '2024-10-24',
    status: 'todo',
    priority: 'high'
  },
  {
    id: 2,
    title: 'API Integration',
    description: 'Connect frontend with the new RESTful backend endpoints.',
    deadline: '2024-10-26',
    status: 'todo',
    priority: 'medium'
  },
  {
    id: 3,
    title: 'Setup CI/CD Pipeline',
    description: 'Configure GitHub Actions for automated testing and deployment.',
    deadline: '2024-10-30',
    status: 'todo',
    priority: 'low'
  },
  {
    id: 4,
    title: 'Write Unit Tests',
    description: 'Cover core business logic with Vitest unit tests.',
    deadline: '2024-11-02',
    status: 'todo',
    priority: 'medium'
  },
  {
    id: 5,
    title: 'Update Documentation',
    description: 'Refresh README and API docs with latest changes.',
    deadline: '2024-11-05',
    status: 'todo',
    priority: 'low'
  },

  // --- IN PROGRESS (4 задачи) ---
  {
    id: 6,
    title: 'User Authentication',
    description: 'Implement OAuth2 login and session management.',
    deadline: '2024-10-22',
    status: 'in-progress',
    priority: 'high'
  },
  {
    id: 7,
    title: 'Database Schema',
    description: 'Finalize PostgreSQL tables and relationships.',
    deadline: '2024-10-18',
    status: 'in-progress',
    priority: 'high'
  },
  {
    id: 8,
    title: 'Mobile App Prototype',
    description: 'Initial React Native exploration and basic navigation.',
    deadline: '2024-11-10',
    status: 'in-progress',
    priority: 'medium'
  },
  {
    id: 9,
    title: 'Refactor Legacy Code',
    description: 'Migrate old jQuery components to Vue 3 Composition API.',
    deadline: '2024-11-15',
    status: 'in-progress',
    priority: 'low'
  },

  // --- DONE (5 задач) ---
  {
    id: 10,
    title: 'Project Kickoff Meeting',
    description: 'Align on goals, timeline, and responsibilities.',
    deadline: '2024-09-01',
    status: 'done',
    priority: 'high'
  },
  {
    id: 11,
    title: 'Environment Setup',
    description: 'Configure dev, staging, and production environments.',
    deadline: '2024-09-05',
    status: 'done',
    priority: 'medium'
  },
  {
    id: 12,
    title: 'Brand Identity Design',
    description: 'Logo, color palette, and typography selection.',
    deadline: '2024-09-10',
    status: 'done',
    priority: 'high'
  },
  {
    id: 13,
    title: 'Competitor Analysis',
    description: 'Research top 5 competitors and document findings.',
    deadline: '2024-09-15',
    status: 'done',
    priority: 'low'
  },
  {
    id: 14,
    title: 'Tech Stack Decision',
    description: 'Choose frameworks, libraries, and hosting provider.',
    deadline: '2024-09-20',
    status: 'done',
    priority: 'medium'
  },

  // --- DEFERRED (6 задач) ---
  {
    id: 15,
    title: 'Dark Mode Implementation',
    description: 'Add theme toggle and CSS variables for dark theme.',
    deadline: '2024-12-01',
    status: 'deferred',
    priority: 'low'
  },
  {
    id: 16,
    title: 'Performance Optimization',
    description: 'Lazy load images and implement virtual scrolling.',
    deadline: '2024-12-15',
    status: 'deferred',
    priority: 'medium'
  },
  {
    id: 17,
    title: 'Accessibility Audit',
    description: 'Ensure WCAG 2.1 AA compliance across all pages.',
    deadline: '2025-01-10',
    status: 'deferred',
    priority: 'high'
  },
  {
    id: 18,
    title: 'Multi-language Support',
    description: 'Integrate i18n library and translate content.',
    deadline: '2025-02-01',
    status: 'deferred',
    priority: 'medium'
  },
  {
    id: 19,
    title: 'Analytics Integration',
    description: 'Setup Google Analytics and custom event tracking.',
    deadline: '2025-02-15',
    status: 'deferred',
    priority: 'low'
  },
  {
    id: 20,
    title: 'User Feedback System',
    description: 'Build in-app feedback widget and survey forms.',
    deadline: '2025-03-01',
    status: 'deferred',
    priority: 'medium'
  }
]);
import Counter from '../pages/counter/Counter';
import StudentCard from '../pages/student-card/StudentCard';

export const MASTER_CATEGORIES = [
  {
    id: 'react',
    name: 'React',
    description: 'Components, hooks, state management and interactive UI apps.',
    taskCountLabel: '12+ Tasks',
    taskCount: 12,
    iconBg: '#E8F7FD',
    iconColor: '#0EA5E9',
    topics: ['JSX & Props', 'useState & useEffect', 'Custom Hooks', 'Context API'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    description: 'Strongly typed models, interfaces and type-safe applications.',
    taskCountLabel: '8+ Tasks',
    taskCount: 8,
    iconBg: '#E8F1FE',
    iconColor: '#2563EB',
    topics: ['Interfaces & Types', 'Generics', 'Utility Types', 'Type Narrowing'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    description: 'Core ES6+ logic, async workflows and DOM utilities.',
    taskCountLabel: '15+ Tasks',
    taskCount: 15,
    iconBg: '#FEF7DC',
    iconColor: '#EAB308',
    topics: ['Closures & Scope', 'Async/Await', 'Array Methods', 'DOM Manipulation'],
  },
  {
    id: 'html-css',
    name: 'HTML & CSS',
    description: 'Responsive layouts, design systems and modern CSS.',
    taskCountLabel: '10+ Tasks',
    taskCount: 10,
    iconBg: '#FDECE6',
    iconColor: '#EA580C',
    topics: ['Flexbox & Grid', 'Semantic HTML', 'Responsive Media', 'CSS Variables'],
  },
];

export const MASTER_STATS = [
  {
    id: 'categories',
    value: '4+',
    label: 'Tech Stacks',
    icon: 'check',
  },
  {
    id: 'tasks',
    value: '45+',
    label: 'Completed Tasks',
    icon: 'trophy',
  },
  {
    id: 'quality',
    value: '100%',
    label: 'Hands-On Builds',
    icon: 'infinity',
  },
];

export const MASTER_TASKS = [
  {
    id: 'counter',
    title: 'Counter Increment',
    description:
      'Interactive counter implementation with increment, decrement, and reset controls powered by React state and useEffect lifecycle side effects.',
    categoryId: 'react',
    status: 'completed',
    icon: '🔢',
    tags: ['React', 'Hooks', 'useEffect', 'State'],
    highlights: [
      'Increment and decrement operations using button controls',
      'Side-effect synchronization with useEffect hook',
    ],
    component: Counter,
  },
  {
    id: 'student-card',
    title: 'Student Card',
    description:
      'A responsive student card component with avatar, name, and contact information.',
    categoryId: 'react',
    status: 'completed',
    icon: '',
    tags: ['React', 'Components', 'Responsive', 'CSS'],
    highlights: [
      'It will display a student card with avatar, name, and contact information.',
      'The component will be responsive and adapt to different screen sizes.',
    ],
    component: StudentCard,
  },
];

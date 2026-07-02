import { Project, Task, Activity, Notification, User } from './types';

export const CURRENT_USER: User = {
  id: 'u-1',
  name: 'Sarah Jenkins',
  email: 'sarah.j@vertex.io',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  role: 'Product Lead'
};

export const TEAM_MEMBERS: User[] = [
  CURRENT_USER,
  {
    id: 'u-2',
    name: 'David Chen',
    email: 'david.c@vertex.io',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    role: 'Senior Frontend Engineer'
  },
  {
    id: 'u-3',
    name: 'Elena Rostova',
    email: 'elena.r@vertex.io',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
    role: 'UI/UX Designer'
  },
  {
    id: 'u-4',
    name: 'Marcus Vance',
    email: 'marcus.v@vertex.io',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    role: 'Backend Engineer'
  },
  {
    id: 'u-5',
    name: 'Aisha Rahman',
    email: 'aisha.r@vertex.io',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    role: 'DevOps Specialist'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p-1',
    name: 'Stripe Integration v2',
    description: 'Upgrade payment gateway to support localized payment methods, billing portals, and tax automation.',
    color: 'indigo',
    status: 'active',
    progress: 68,
    key: 'STRIPE',
    category: 'Engineering',
    memberCount: 4,
    taskCount: 12
  },
  {
    id: 'p-2',
    name: 'Design System Redesign',
    description: 'Establish a pristine, modern design token registry and component catalog similar to Linear and Notion.',
    color: 'blue',
    status: 'active',
    progress: 85,
    key: 'DS',
    category: 'Design',
    memberCount: 3,
    taskCount: 8
  },
  {
    id: 'p-3',
    name: 'Q3 Product Roadmap',
    description: 'Outline core product milestones, focus groups, resource allocation, and key OKRs for executive review.',
    color: 'purple',
    status: 'planning',
    progress: 30,
    key: 'MAP',
    category: 'Product',
    memberCount: 5,
    taskCount: 6
  },
  {
    id: 'p-4',
    name: 'SOC2 Compliance Audit',
    description: 'Gather evidence, configure vulnerability scanners, and perform access control audits to secure certification.',
    color: 'emerald',
    status: 'active',
    progress: 45,
    key: 'SOC2',
    category: 'Security',
    memberCount: 2,
    taskCount: 15
  },
  {
    id: 'p-5',
    name: 'Mobile App Beta Launch',
    description: 'Deliver the initial native beta client to external testers via TestFlight and Google Play Console.',
    color: 'rose',
    status: 'on_hold',
    progress: 92,
    key: 'MOBI',
    category: 'Engineering',
    memberCount: 3,
    taskCount: 10
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 't-1',
    key: 'STRIPE-104',
    projectId: 'p-1',
    title: 'Migrate legacy subscription webhook handlers',
    description: 'Refactor standard webhook listener to support stripe-signature validation and handle customer.subscription.updated reliably.',
    status: 'in_progress',
    priority: 'high',
    assignee: TEAM_MEMBERS[3], // Marcus Vance
    dueDate: '2026-07-08',
    tags: ['Backend', 'Security'],
    estimate: 5,
    createdAt: '2026-06-28'
  },
  {
    id: 't-2',
    key: 'STRIPE-105',
    projectId: 'p-1',
    title: 'Implement Multi-currency Checkout UI Flow',
    description: 'Integrate dynamic currency converter component in product grid and verify Stripe Price API overrides.',
    status: 'todo',
    priority: 'medium',
    assignee: TEAM_MEMBERS[1], // David Chen
    dueDate: '2026-07-12',
    tags: ['Frontend', 'Billing'],
    estimate: 3,
    createdAt: '2026-06-29'
  },
  {
    id: 't-3',
    key: 'DS-201',
    projectId: 'p-2',
    title: 'Publish dark-mode palette system specs',
    description: 'Formulate primary visual rules and color-contrast ranges matching WCAG AAA constraints. Export tokens to Figma.',
    status: 'done',
    priority: 'low',
    assignee: TEAM_MEMBERS[2], // Elena Rostova
    dueDate: '2026-06-30',
    tags: ['Design', 'Figma'],
    estimate: 2,
    createdAt: '2026-06-20'
  },
  {
    id: 't-4',
    key: 'DS-202',
    projectId: 'p-2',
    title: 'Code review interactive sidebar layout component',
    description: 'Test fluid transitions, collapsing states, focus trap accessibility, and sub-nav trigger events.',
    status: 'in_review',
    priority: 'high',
    assignee: TEAM_MEMBERS[0], // Sarah Jenkins
    dueDate: '2026-07-04',
    tags: ['Frontend', 'Accessibility'],
    estimate: 2,
    createdAt: '2026-06-25'
  },
  {
    id: 't-5',
    key: 'SOC2-014',
    projectId: 'p-4',
    title: 'Run automated vulnerability scan on production VPC',
    description: 'Utilize AWS Inspector and scan containers for outdated packages, verify TLS cipher suite enforcement.',
    status: 'done',
    priority: 'urgent',
    assignee: TEAM_MEMBERS[4], // Aisha Rahman
    dueDate: '2026-07-01',
    tags: ['DevOps', 'Security'],
    estimate: 8,
    createdAt: '2026-06-22'
  },
  {
    id: 't-6',
    key: 'MAP-301',
    projectId: 'p-3',
    title: 'Draft Q3 feature list and epic milestones',
    description: 'Synthesize feature request spreadsheets, coordinate with success managers to isolate blocking user issues.',
    status: 'backlog',
    priority: 'medium',
    assignee: TEAM_MEMBERS[0], // Sarah Jenkins
    dueDate: '2026-07-20',
    tags: ['Product', 'Planning'],
    estimate: 5,
    createdAt: '2026-06-27'
  },
  {
    id: 't-7',
    key: 'STRIPE-106',
    projectId: 'p-1',
    title: 'Resolve Apple Pay button styling issues in iframe container',
    description: 'Verify padding boundaries, CSS vendor prefixes, and resolve layout shifts on iOS 16 mobile Safari browsers.',
    status: 'in_progress',
    priority: 'medium',
    assignee: TEAM_MEMBERS[1], // David Chen
    dueDate: '2026-07-06',
    tags: ['Frontend', 'iOS'],
    estimate: 3,
    createdAt: '2026-06-30'
  },
  {
    id: 't-8',
    key: 'SOC2-015',
    projectId: 'p-4',
    title: 'Generate formal employee access log report',
    description: 'Collect IAM role assignment reports, verify multi-factor authorization status across all active directories.',
    status: 'todo',
    priority: 'high',
    assignee: TEAM_MEMBERS[4], // Aisha Rahman
    dueDate: '2026-07-10',
    tags: ['Security', 'Admin'],
    estimate: 5,
    createdAt: '2026-06-29'
  }
];

export const INITIAL_ACTIVITIES: Activity[] = [
  {
    id: 'act-1',
    type: 'task_completed',
    user: TEAM_MEMBERS[4], // Aisha
    message: 'completed critical task',
    timestamp: '2 hours ago',
    entityName: 'Run automated vulnerability scan on production VPC'
  },
  {
    id: 'act-2',
    type: 'task_created',
    user: TEAM_MEMBERS[0], // Sarah
    message: 'created task',
    timestamp: '4 hours ago',
    entityName: 'Draft Q3 feature list and epic milestones'
  },
  {
    id: 'act-3',
    type: 'status_changed',
    user: TEAM_MEMBERS[1], // David
    message: 'moved to In Progress',
    timestamp: '1 day ago',
    entityName: 'Resolve Apple Pay button styling issues in iframe container'
  },
  {
    id: 'act-4',
    type: 'comment_added',
    user: TEAM_MEMBERS[3], // Marcus
    message: 'commented on webhook signature validations',
    timestamp: '1 day ago',
    entityName: 'Migrate legacy subscription webhook handlers'
  },
  {
    id: 'act-5',
    type: 'project_created',
    user: TEAM_MEMBERS[0], // Sarah
    message: 'initialized project',
    timestamp: '3 days ago',
    entityName: 'SOC2 Compliance Audit'
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n-1',
    title: 'Mentioned in STRIPE-104',
    message: 'Marcus Vance: "@sarah.j I deployed the initial security verification routines. Ready for high-level outline review."',
    read: false,
    type: 'mention',
    timestamp: '2 hours ago'
  },
  {
    id: 'n-2',
    title: 'Vulnerability scan complete',
    message: 'The scheduled AWS automated scan finished with 0 critical security patches missing.',
    read: false,
    type: 'alert',
    timestamp: '4 hours ago'
  },
  {
    id: 'n-3',
    title: 'SOC2 project updated',
    message: 'David Chen uploaded 3 fresh access policies to SOC2 evidence library.',
    read: true,
    type: 'update',
    timestamp: '1 day ago'
  }
];

export const PROJECT_ANALYTICS_WEEKLY = [
  { name: 'Mon', completed: 3, active: 10, points: 14 },
  { name: 'Tue', completed: 5, active: 8, points: 18 },
  { name: 'Wed', completed: 4, active: 9, points: 15 },
  { name: 'Thu', completed: 7, active: 7, points: 24 },
  { name: 'Fri', completed: 9, active: 5, points: 32 },
  { name: 'Sat', completed: 2, active: 5, points: 8 },
  { name: 'Sun', completed: 3, active: 6, points: 12 },
];

export const PROJECT_BURNDOWN_DATA = [
  { sprint: 'Day 1', ideal: 120, remaining: 120 },
  { sprint: 'Day 2', ideal: 100, remaining: 110 },
  { sprint: 'Day 3', ideal: 80, remaining: 82 },
  { sprint: 'Day 4', ideal: 60, remaining: 55 },
  { sprint: 'Day 5', ideal: 40, remaining: 35 },
  { sprint: 'Day 6', ideal: 20, remaining: 15 },
  { sprint: 'Day 7', ideal: 0, remaining: 0 },
];

export const CATEGORY_DISTRIBUTION = [
  { name: 'Engineering', value: 45, color: '#3b82f6' }, // blue
  { name: 'Design', value: 25, color: '#6366f1' }, // indigo
  { name: 'Product', value: 15, color: '#a855f7' }, // purple
  { name: 'Security', value: 15, color: '#10b981' }, // emerald
];

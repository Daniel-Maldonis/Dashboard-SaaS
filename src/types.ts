export interface Project {
  id: string;
  name: string;
  description: string;
  color: string; // e.g., 'blue', 'purple', 'emerald', 'amber', 'rose', 'indigo'
  status: 'planning' | 'active' | 'completed' | 'on_hold';
  progress: number; // 0 to 100
  key: string; // e.g., 'PROJ', 'MKT', 'DES'
  category: string;
  memberCount: number;
  taskCount: number;
}

export type TaskStatus = 'backlog' | 'todo' | 'in_progress' | 'in_review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
  role: string;
}

export interface Task {
  id: string;
  key: string; // e.g., 'PROJ-123'
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: User;
  dueDate: string;
  tags: string[];
  estimate: number; // in story points or hours
  createdAt: string;
}

export interface Activity {
  id: string;
  type: 'task_created' | 'task_completed' | 'status_changed' | 'comment_added' | 'project_created';
  user: User;
  message: string;
  timestamp: string;
  entityName: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  type: 'mention' | 'update' | 'alert';
  timestamp: string;
}

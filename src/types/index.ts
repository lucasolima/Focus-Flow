export type TaskStatus = 'pending' | 'in_progress' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category: string;
  status: TaskStatus;
  priority: TaskPriority;
  estimated_time: number;
  created_at: string;
}

export type TaskInsert = Omit<Task, 'id' | 'user_id' | 'created_at'>;
export type TaskUpdate = Partial<TaskInsert>;

export interface TaskFilters {
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
  search: string;
}

export interface DashboardStats {
  total: number;
  completed: number;
  pending: number;
  in_progress: number;
  total_estimated_minutes: number;
}

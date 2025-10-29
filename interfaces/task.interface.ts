import { TaskPriority, TaskStatus } from "@/types";

export interface Task {
  id: number;
  name: string;
  priority: TaskPriority;
  status: TaskStatus;
  description: string;
}

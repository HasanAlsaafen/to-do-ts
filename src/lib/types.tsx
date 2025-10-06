export interface Task {
  id: number;
  text: string;
  completed: boolean;
}
export interface TaskListProps {
  tasks: Task[];
  onAddTask: () => void;
  onToggleTask: (id: number) => void;
  onDeleteTask: (id: number) => void;
  onChange: (event: React.FormEvent<HTMLInputElement>) => void;
  props?: React.CSSProperties;
  children?: React.ReactNode;
  value: string;
}

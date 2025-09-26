export interface Task {
  id: number;
  title: string;
  description: string;
  dueDate: string;   // ISO yyyy-mm-dd
  status: string;    // tratado como string simples
}
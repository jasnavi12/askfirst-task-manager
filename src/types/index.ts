export type Priority = "Low" | "Medium" | "High";
export type Status = "pending" | "done";
export type Filter = "All" | "Pending" | "Done";

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  status: Status;
  createdAt: number;
}

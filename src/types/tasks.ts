import type { Vehicle } from "./vehicle";

export interface Task {
  id: number;
  title: string;
  start_date: Date;
  end_date: Date;
  assigneeAvatar: string;
  color: string;
  description: string;
  assigned_to: number;
  assigned: {
    name: string;
    avatar: string;
  };
  vehicle_id: number;
  vehicle: Vehicle;
  status: string;
  priority: string;
  reminder_type: string;
  // vehicle: Vehicle;
}
export type RequestStatus = "pending" | "approved" | "completed";

export type RequestType =
  | "device"
  | "software"
  | "training"
  | "repair"
  | "other";

export interface AccessRequestRow {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  type: string;
  description: string;
  status: RequestStatus;
  created_at: string;
}

export const REQUEST_TYPE_LABELS: Record<RequestType, string> = {
  device: "Device or hardware",
  software: "Software or accounts",
  training: "Training or onboarding",
  repair: "Repair or troubleshooting",
  other: "Something else",
};

export const STATUS_LABELS: Record<RequestStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  completed: "Completed",
};

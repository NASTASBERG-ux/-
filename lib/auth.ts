export type Role = "tenant" | "landlord";

export interface Profile {
  id: string;
  full_name: string;
  role: Role;
}

export function isRole(value: unknown): value is Role {
  return value === "tenant" || value === "landlord";
}

export function homePathForRole(role: Role): string {
  return role === "landlord" ? "/my-flats" : "/";
}

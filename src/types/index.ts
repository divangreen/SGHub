export interface Service {
  id: string;
  name: string;
  description: string;
  url: string;
  category: CategoryId;
  tags: string[];
  icon: string;
  popular?: boolean;
  emergency?: boolean;
  lifeEvents?: LifeEventId[];
  badge?: string;
}

export type CategoryId =
  | "government"
  | "healthcare"
  | "hospitals"
  | "cdc"
  | "housing"
  | "cpf-taxes"
  | "jobs"
  | "education"
  | "family"
  | "transport"
  | "immigration"
  | "grants"
  | "environment"
  | "daily-life";

export type LifeEventId =
  | "having-baby"
  | "buying-home"
  | "losing-job"
  | "retirement"
  | "starting-business"
  | "healthcare-needs"
  | "passport-renewal";

export interface Category {
  id: CategoryId;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
  count?: number;
}

export interface LifeEvent {
  id: LifeEventId;
  name: string;
  icon: string;
  description: string;
}

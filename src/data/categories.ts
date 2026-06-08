import type { Category, LifeEvent } from "@/types";

export const CATEGORIES: Category[] = [
  { id: "government", name: "Government Services", icon: "🏛️", color: "text-blue-600 dark:text-blue-400", bgColor: "bg-blue-50 dark:bg-blue-950/40" },
  { id: "healthcare", name: "Healthcare", icon: "🏥", color: "text-red-600 dark:text-red-400", bgColor: "bg-red-50 dark:bg-red-950/40" },
  { id: "hospitals", name: "Hospitals & Appointments", icon: "🩺", color: "text-pink-600 dark:text-pink-400", bgColor: "bg-pink-50 dark:bg-pink-950/40" },
  { id: "cdc", name: "CDC & Community", icon: "🤝", color: "text-orange-600 dark:text-orange-400", bgColor: "bg-orange-50 dark:bg-orange-950/40" },
  { id: "housing", name: "Housing & Property", icon: "🏠", color: "text-green-600 dark:text-green-400", bgColor: "bg-green-50 dark:bg-green-950/40" },
  { id: "cpf-taxes", name: "CPF & Taxes", icon: "💰", color: "text-yellow-600 dark:text-yellow-400", bgColor: "bg-yellow-50 dark:bg-yellow-950/40" },
  { id: "jobs", name: "Jobs & Careers", icon: "💼", color: "text-indigo-600 dark:text-indigo-400", bgColor: "bg-indigo-50 dark:bg-indigo-950/40" },
  { id: "education", name: "Education", icon: "📚", color: "text-purple-600 dark:text-purple-400", bgColor: "bg-purple-50 dark:bg-purple-950/40" },
  { id: "family", name: "Family & Children", icon: "👨‍👩‍👧‍👦", color: "text-teal-600 dark:text-teal-400", bgColor: "bg-teal-50 dark:bg-teal-950/40" },
  { id: "transport", name: "Transport & Driving", icon: "🚌", color: "text-cyan-600 dark:text-cyan-400", bgColor: "bg-cyan-50 dark:bg-cyan-950/40" },
  { id: "immigration", name: "Immigration & NS", icon: "🛂", color: "text-slate-600 dark:text-slate-400", bgColor: "bg-slate-50 dark:bg-slate-950/40" },
  { id: "grants", name: "Grants & Financial Assistance", icon: "🎁", color: "text-emerald-600 dark:text-emerald-400", bgColor: "bg-emerald-50 dark:bg-emerald-950/40" },
  { id: "environment", name: "Environment & Utilities", icon: "🌿", color: "text-lime-600 dark:text-lime-400", bgColor: "bg-lime-50 dark:bg-lime-950/40" },
  { id: "daily-life", name: "Daily Life Services", icon: "⭐", color: "text-amber-600 dark:text-amber-400", bgColor: "bg-amber-50 dark:bg-amber-950/40" },
];

export const LIFE_EVENTS: LifeEvent[] = [
  { id: "having-baby", name: "Having a Baby", icon: "👶", description: "Baby Bonus, MediSave grants, leave entitlements" },
  { id: "buying-home", name: "Buying a Home", icon: "🏠", description: "HDB BTO, CPF housing grants, stamp duty" },
  { id: "losing-job", name: "Lost My Job", icon: "💼", description: "ComCare, SkillsFuture, job matching" },
  { id: "retirement", name: "Planning Retirement", icon: "👴", description: "CPF Life, Silver Support, Pioneer Package" },
  { id: "starting-business", name: "Starting a Business", icon: "🚀", description: "ACRA, EntrePass, SME grants" },
  { id: "healthcare-needs", name: "Healthcare Needs", icon: "🏥", description: "CHAS, MediShield, hospital subsidies" },
  { id: "passport-renewal", name: "Renewing Passport", icon: "🛂", description: "ICA ePassport, SingPass, fees" },
];

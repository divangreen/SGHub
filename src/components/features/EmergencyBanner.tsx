import { AlertCircle, Phone } from "lucide-react";

export function EmergencyBanner() {
  const services = [
    { name: "Police", number: "999", color: "text-blue-600 dark:text-blue-400" },
    { name: "SCDF / Ambulance", number: "995", color: "text-red-600 dark:text-red-400" },
    { name: "Non-Emergency Police", number: "1800-255-0000", color: "text-slate-600 dark:text-slate-400" },
    { name: "SOS (Mental Health)", number: "1800-221-4444", color: "text-green-600 dark:text-green-400" },
  ];

  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 dark:border-red-900/40 dark:bg-red-950/20 p-4">
      <div className="flex items-center gap-2 mb-3">
        <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400 shrink-0" />
        <h2 className="text-sm font-semibold text-red-700 dark:text-red-300">Emergency Hotlines</h2>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {services.map((s) => (
          <a
            key={s.number}
            href={`tel:${s.number}`}
            className="flex flex-col items-center rounded-xl border border-red-200 bg-white px-3 py-2 text-center hover:border-red-300 hover:shadow-sm dark:border-red-900/40 dark:bg-slate-900 transition-all"
          >
            <Phone className="mb-1 h-3.5 w-3.5 text-red-400" />
            <span className="text-[10px] text-slate-500 dark:text-slate-400">{s.name}</span>
            <span className={`text-sm font-bold ${s.color}`}>{s.number}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

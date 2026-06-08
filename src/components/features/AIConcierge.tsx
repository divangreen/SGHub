"use client";
import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, X, Bot, User, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/data/services";
import { CATEGORIES } from "@/data/categories";

interface Message {
  role: "user" | "assistant";
  content: string;
  links?: { name: string; url: string; icon: string }[];
}

const QUICK_QUESTIONS = [
  "How do I apply for Baby Bonus?",
  "How do I renew my passport?",
  "How do I claim CDC vouchers?",
  "How do I apply for HDB BTO?",
  "How do I use my SkillsFuture credit?",
  "How do I check my CPF balance?",
];

function getLocalAnswer(query: string): { content: string; links: { name: string; url: string; icon: string }[] } {
  const q = query.toLowerCase();
  const matchedServices: typeof SERVICES = [];

  // Simple keyword matching
  const keywords: Record<string, string[]> = {
    "baby bonus": ["babybonus", "kkh", "cpf", "ecda"],
    "passport": ["passport-renewal", "ica"],
    "cdc voucher": ["cdc-vouchers"],
    "hdb": ["hdb", "hdb-resale", "mewr", "iras-stamp"],
    "skillsfuture": ["skillsfuture", "sst"],
    "cpf": ["cpf", "cpf-retirement"],
    "tax": ["iras-etax", "iras"],
    "job": ["mycareersfuture", "wsg", "skillsfuture"],
    "singpass": ["singpass"],
    "hospital": ["healthbooking", "sgh", "nuh", "ttsh"],
    "chas": ["chas"],
    "retire": ["cpf-retirement", "silver-support", "aic"],
    "business": ["gobusiness", "acra", "sme-grants", "enterprisesg"],
    "comcare": ["comcare", "cck-fund"],
    "ns": ["ns-portal"],
    "car": ["onemotoring", "lta", "coe-bidding"],
    "income tax": ["iras-etax"],
    "school": ["moe", "sch-finder", "parents-gateway"],
    "electricity": ["sp-group"],
    "water": ["puc"],
  };

  for (const [kw, ids] of Object.entries(keywords)) {
    if (q.includes(kw)) {
      for (const id of ids) {
        const svc = SERVICES.find((s) => s.id === id);
        if (svc && !matchedServices.find((m) => m.id === id)) matchedServices.push(svc);
      }
    }
  }

  // Fallback: fuzzy search on name/description/tags
  if (matchedServices.length === 0) {
    const words = q.split(/\s+/).filter((w) => w.length > 2);
    for (const svc of SERVICES) {
      const haystack = `${svc.name} ${svc.description} ${svc.tags.join(" ")}`.toLowerCase();
      if (words.some((w) => haystack.includes(w))) matchedServices.push(svc);
      if (matchedServices.length >= 4) break;
    }
  }

  const links = matchedServices.slice(0, 4).map((s) => ({
    name: s.name,
    url: s.url,
    icon: s.icon,
  }));

  const ANSWERS: Record<string, string> = {
    "baby bonus":
      "To apply for Baby Bonus, log in to the Baby Bonus Online portal at babybonus.msf.gov.sg using SingPass within 60 days of your child's birth. The Baby Bonus Cash Gift is S$11,000 for your first and second child, and S$13,000 from the third child onwards. You'll also receive a Child Development Account (CDA) First Step Grant of S$5,000. Your chosen bank (OCBC, POSB, UOB) will set up the CDA automatically.",
    "passport":
      "To renew your Singapore Passport, visit eservices.ica.gov.sg and log in with SingPass. Select 'Renew Passport', fill in your details, upload a photo, and pay the fee online (S$80 for 35-page, S$100 for 65-page). The passport is usually ready in 3–5 working days at an ICA collection point. You can also check your application status on the same portal.",
    "cdc voucher":
      "To claim CDC Vouchers, go to vouchers.cdc.gov.sg and log in with SingPass. Each Singaporean household receives vouchers (amount varies by year). You'll see digital vouchers you can redeem at participating heartland merchants, hawkers and supermarkets by showing a QR code on your phone.",
    "hdb":
      "To apply for an HDB BTO flat: 1) Check your eligibility on the HDB website (hdb.gov.sg). 2) During a BTO launch (usually quarterly), apply online using SingPass. 3) If balloted successfully, attend a booking appointment. 4) Pay the option fee and sign the Agreement for Lease. 5) Wait for construction (typically 3–5 years). You may be eligible for CPF Housing Grants (EHG) of up to S$80,000 for first-timers.",
    "skillsfuture":
      "To use your SkillsFuture Credit: 1) Visit skillsfuture.gov.sg and log in with SingPass. 2) Browse courses from approved training providers. 3) Enrol in a course and select 'SkillsFuture Credit' as payment. 4) Your credit (S$500 base + SkillsFuture Level-Up Programme top-ups) is applied automatically. You can top up with cash if the course costs more.",
    "cpf":
      "To check your CPF balance: 1) Visit cpf.gov.sg/member or the CPF Mobile app. 2) Log in with SingPass. 3) Under 'My Account', you'll see your Ordinary Account (OA), Special Account (SA), MediSave Account (MA), and Retirement Account (RA) balances. You can also view your contribution history and projected retirement payouts.",
  };

  let content = "";
  for (const [kw, answer] of Object.entries(ANSWERS)) {
    if (q.includes(kw)) {
      content = answer;
      break;
    }
  }

  if (!content) {
    if (links.length > 0) {
      content = `Here are the most relevant Singapore government services I found for your query. Click on any link below to go directly to the official portal.`;
    } else {
      content = `I couldn't find an exact match for your query. Try searching for specific services like "Baby Bonus", "passport renewal", "CPF", "HDB", or "CDC vouchers". You can also browse the categories below.`;
    }
  }

  return { content, links };
}

interface AIConciergeProps {
  initialQuery?: string;
  onClose: () => void;
}

export function AIConcierge({ initialQuery, onClose }: AIConciergeProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm your SGHub AI Concierge 👋 I can help you find the right Singapore government service quickly. Ask me anything like \"How do I apply for Baby Bonus?\" or \"Where do I renew my passport?\"",
    },
  ]);
  const [input, setInput] = useState(initialQuery ?? "");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (initialQuery && initialQuery.length > 2) {
      handleSend(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSend = async (text?: string) => {
    const q = (text ?? input).trim();
    if (!q) return;

    setMessages((prev) => [...prev, { role: "user", content: q }]);
    setInput("");
    setLoading(true);

    await new Promise((r) => setTimeout(r, 500));

    const { content, links } = getLocalAnswer(q);
    setMessages((prev) => [...prev, { role: "assistant", content, links }]);
    setLoading(false);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">AI Concierge</p>
            <p className="text-xs text-slate-500">SGHub Assistant</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 min-h-0">
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex gap-2.5", msg.role === "user" && "flex-row-reverse")}>
            <div
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs",
                msg.role === "assistant"
                  ? "bg-gradient-to-br from-blue-600 to-violet-600 text-white"
                  : "bg-slate-200 dark:bg-slate-700"
              )}
            >
              {msg.role === "assistant" ? <Bot className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5 text-slate-600 dark:text-slate-300" />}
            </div>
            <div className={cn("max-w-[85%] space-y-2", msg.role === "user" && "items-end flex flex-col")}>
              <div
                className={cn(
                  "rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                  msg.role === "assistant"
                    ? "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 rounded-tl-sm"
                    : "bg-blue-600 text-white rounded-tr-sm"
                )}
              >
                {msg.content}
              </div>
              {msg.links && msg.links.length > 0 && (
                <div className="space-y-1.5 w-full">
                  {msg.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-600 dark:hover:text-blue-400 transition-all group"
                    >
                      <span className="text-base">{link.icon}</span>
                      <span className="flex-1 truncate">{link.name}</span>
                      <ExternalLink className="h-3 w-3 text-slate-300 group-hover:text-blue-500 shrink-0" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600">
              <Bot className="h-3.5 w-3.5 text-white" />
            </div>
            <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-slate-100 dark:bg-slate-800 px-4 py-3">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick questions */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2">
          <p className="text-xs font-medium text-slate-400 mb-2">Quick questions</p>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-blue-700 dark:hover:text-blue-400 transition-all"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-slate-200 dark:border-slate-800 px-4 py-3">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder="Ask about any Singapore service…"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-blue-950/50 transition-all"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white transition-all hover:bg-blue-700 disabled:opacity-40 active:scale-95"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

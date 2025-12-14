"use client";
import { useState } from "react";
import { Globe, Radar, Zap, ListChecks, Bell, Database, Network, Server } from "lucide-react";
type Item = {
  title: string;
  content: string;
  iconName?: "Globe" | "Radar" | "Zap" | "ListChecks" | "Bell" | "Database" | "Network" | "Server";
};

export default function Accordion({ items }: { items: Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const iconMap = { Globe, Radar, Zap, ListChecks, Bell, Database, Network, Server } as const;
        const Icon = item.iconName ? iconMap[item.iconName] : undefined;
        return (
          <details key={i} open={openIndex === i} className="group bg-white border border-gray-200 rounded-xl p-4 open:shadow-sm">
            <summary
              onClick={(e) => {
                e.preventDefault();
                setOpenIndex(openIndex === i ? null : i);
              }}
              className="flex items-center justify-between cursor-pointer list-none"
            >
              <div className="flex items-center">
                {Icon && (
                  <span className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center mr-3">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </span>
                )}
                <span className="text-sm md:text-base font-bold text-gray-900">{item.title}</span>
              </div>
              <span className="ml-4 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 text-blue-600 transition-transform group-open:rotate-180">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
              </span>
            </summary>
            <div className="mt-3 text-sm text-gray-700">
              {item.content}
            </div>
          </details>
        );
      })}
    </div>
  );
}

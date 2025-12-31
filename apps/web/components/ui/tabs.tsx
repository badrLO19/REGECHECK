import { cn } from "../../lib/utils";
import React from "react";

type TabsProps = {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
};

export function Tabs({ tabs, active, onChange }: TabsProps) {
  return (
    <div className="flex gap-2 border-b border-slate-200">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            "px-4 py-2 text-sm font-semibold",
            active === tab.id
              ? "border-b-2 border-brand text-brand"
              : "text-slate-500"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}


"use client";

import Link from "next/link";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

const highlights = [
  "Searchable regulatory obligations",
  "Practical controls and evidence templates",
  "Explainable rules engine for traceability",
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-16 md:flex-row md:items-center md:py-24">
        <div className="flex-1 space-y-6">
          <Badge>Occupational Health, Safety & Environment</Badge>
          <h1 className="text-5xl font-bold text-slate-900">
            REGECHECK keeps your sites aligned with regulations.
          </h1>
          <p className="text-lg text-slate-600">
            Choose your activity and context, then get applicable obligations,
            controls, and ready-to-use evidence templates. Built for French OHS
            today, ready for global roll-out.
          </p>
          <div className="flex gap-4">
            <Link href="/check">
              <Button size="lg">Check my obligations</Button>
            </Link>
            <Link href="/admin">
              <Button variant="ghost" size="lg">
                Manage items
              </Button>
            </Link>
          </div>
          <div className="flex gap-3">
            {highlights.map((item) => (
              <Badge key={item} className="bg-white shadow-sm">
                {item}
              </Badge>
            ))}
          </div>
        </div>
        <div className="flex-1 space-y-4">
          <Card className="bg-white/90">
            <h2 className="text-xl font-semibold">How it works</h2>
            <ol className="mt-3 space-y-3 text-slate-700">
              <li>1. Select country, domain, activity, and risks.</li>
              <li>
                2. REGECHECK matches regulations, obligations, and evidence.
              </li>
              <li>3. Export CSV and share the reasoning.</li>
            </ol>
          </Card>
          <Card className="bg-white/90">
            <h2 className="text-xl font-semibold">Built for teams</h2>
            <p className="text-slate-700">
              Designed for HSE/QSE leaders, site managers, and environmental
              managers who need traceability and auditable decisions.
            </p>
          </Card>
        </div>
      </header>
    </div>
  );
}


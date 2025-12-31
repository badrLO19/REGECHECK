"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { UserContextSchema, CheckResult } from "@regecheck/shared";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Label } from "../../components/ui/label";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Tabs } from "../../components/ui/tabs";
import {
  activityOptions,
  companyOptions,
  domainOptions,
  riskOptions,
  roleOptions,
} from "../../lib/options";
import { runCheck } from "../../lib/api";
import { cn } from "../../lib/utils";

type FormValues = z.infer<typeof UserContextSchema>;

const steps = ["Activity & risks", "Roles", "Context"];

export default function CheckPage() {
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [activeTab, setActiveTab] = useState("regulations");
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(UserContextSchema),
    defaultValues: {
      country: "France",
      domain: "construction",
      activityTypes: ["welding"],
      siteContext: [],
      riskCategories: ["fire"],
      roles: ["Employer"],
      companySize: "SME",
      certifications: [],
    },
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    try {
      const res = await runCheck(data);
      setResult(res);
      setActiveTab("regulations");
      setStep(2);
    } finally {
      setLoading(false);
    }
  };

  const exportCsv = () => {
    if (!result) return;
    const rows: string[] = [];
    rows.push(
      "item_id,title,domain,activity_tags,risk_tags,obligation,responsible,frequency"
    );
    result.items.forEach((item) => {
      item.obligations.forEach((ob) => {
        rows.push(
          [
            item.id,
            `"${item.title.replace(/"/g, '""')}"`,
            item.domain,
            `"${item.activityTags.join(";")}"`,
            `"${item.riskTags.join(";")}"`,
            `"${ob.title.replace(/"/g, '""')}"`,
            ob.responsibleRole,
            ob.frequency,
          ].join(",")
        );
      });
    });
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "regecheck-results.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label>Country/Region</Label>
              <Input {...register("country")} placeholder="France" />
            </div>
            <div>
              <Label>Industry domain</Label>
              <div className="flex flex-wrap gap-2">
                {domainOptions.map((option) => (
                  <label
                    key={option.value}
                    className={cn(
                      "cursor-pointer rounded-lg border px-3 py-2 text-sm",
                      watch("domain") === option.value
                        ? "border-brand bg-brand/5 text-brand"
                        : "border-slate-200"
                    )}
                  >
                    <input
                      type="radio"
                      value={option.value}
                      {...register("domain")}
                      className="mr-2"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <Label>Activity types</Label>
              <div className="flex flex-wrap gap-2">
                {activityOptions.map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <input
                      type="checkbox"
                      value={option.value}
                      {...register("activityTypes")}
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <Label>Risk categories</Label>
              <div className="flex flex-wrap gap-2">
                {riskOptions.map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <input
                      type="checkbox"
                      value={option.value}
                      {...register("riskCategories")}
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label>Actors / roles</Label>
              <div className="flex flex-wrap gap-2">
                {roleOptions.map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <input type="checkbox" value={option.value} {...register("roles")} />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <Label>Company size</Label>
              <div className="flex flex-wrap gap-2">
                {companyOptions.map((option) => (
                  <label
                    key={option.value}
                    className={cn(
                      "cursor-pointer rounded-lg border px-3 py-2 text-sm",
                      watch("companySize") === option.value
                        ? "border-brand bg-brand/5 text-brand"
                        : "border-slate-200"
                    )}
                  >
                    <input
                      type="radio"
                      value={option.value}
                      {...register("companySize")}
                      className="mr-2"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label>Site context</Label>
              <Input
                placeholder="indoor, public_access, hazardous_substances"
                {...register("siteContext", {
                  setValueAs: (v) =>
                    typeof v === "string"
                      ? v
                          .split(",")
                          .map((s: string) => s.trim())
                          .filter(Boolean)
                      : [],
                })}
              />
            </div>
            <div>
              <Label>Certifications</Label>
              <Input
                placeholder="ISO45001, ISO14001"
                {...register("certifications", {
                  setValueAs: (v) =>
                    typeof v === "string"
                      ? v
                          .split(",")
                          .map((s: string) => s.trim())
                          .filter(Boolean)
                      : [],
                })}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Check my obligations</h1>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          {steps.map((label, idx) => (
            <span
              key={label}
              className={cn(
                "rounded-full px-3 py-1",
                idx === step ? "bg-brand/10 text-brand" : "bg-white border"
              )}
            >
              {idx + 1}. {label}
            </span>
          ))}
        </div>
      </div>
      <Card className="mt-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {renderStep()}
          <div className="flex justify-between">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
            >
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button type="button" onClick={() => setStep(Math.min(steps.length - 1, step + 1))}>
                Next
              </Button>
            ) : (
              <Button type="submit" disabled={loading}>
                {loading ? "Checking..." : "Run check"}
              </Button>
            )}
          </div>
          {errors && (
            <div className="text-sm text-red-600">
              {Object.keys(errors).length > 0 && "Please complete required fields."}
            </div>
          )}
        </form>
      </Card>

      {result && (
        <Card className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Results</h2>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={exportCsv}>
                Export CSV
              </Button>
              <Tabs
                tabs={[
                  { id: "regulations", label: "Regulations" },
                  { id: "obligations", label: "Obligations" },
                  { id: "recommendations", label: "Recommendations" },
                  { id: "evidence", label: "Evidence" },
                  { id: "reasoning", label: "Why it applies" },
                ]}
                active={activeTab}
                onChange={setActiveTab}
              />
            </div>
          </div>
          <div className="mt-4 space-y-3">
            {activeTab === "regulations" &&
              result.items.map((item) => (
                <div key={item.id} className="rounded-lg border border-slate-200 p-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <Badge>{item.domain}</Badge>
                  </div>
                  <p className="text-slate-600">{item.summary}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-500">
                    {item.activityTags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                    {item.riskTags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            {activeTab === "obligations" &&
              result.items.flatMap((item) =>
                item.obligations.map((ob) => (
                  <div key={ob.id} className="rounded-lg border border-slate-200 p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{ob.title}</h3>
                        <p className="text-sm text-slate-600">{ob.description}</p>
                      </div>
                      <Badge>{ob.responsibleRole}</Badge>
                    </div>
                    <p className="text-xs text-slate-500">
                      Frequency: {ob.frequency} | Triggers: {ob.triggers.join(", ")}
                    </p>
                  </div>
                ))
              )}
            {activeTab === "recommendations" &&
              result.items.flatMap((item) =>
                item.recommendations.map((rec) => (
                  <div key={rec.id} className="rounded-lg border border-slate-200 p-3">
                    <h3 className="font-semibold">{rec.description}</h3>
                    <p className="text-xs text-slate-500">
                      Controls: {rec.controls.join(", ")}
                    </p>
                    <p className="text-xs text-slate-500">
                      Checklist: {rec.checklist.join(", ")}
                    </p>
                  </div>
                ))
              )}
            {activeTab === "evidence" &&
              result.items.flatMap((item) =>
                item.evidence.map((ev) => (
                  <div key={ev.id} className="rounded-lg border border-slate-200 p-3">
                    <h3 className="font-semibold">{ev.title}</h3>
                    <p className="text-sm text-slate-600">{ev.description}</p>
                    {ev.templateUrl && (
                      <a
                        href={ev.templateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-brand"
                      >
                        Source
                      </a>
                    )}
                  </div>
                ))
              )}
            {activeTab === "reasoning" &&
              result.reasoning.map((r) => (
                <div key={r.itemId} className="rounded-lg border border-slate-200 p-3">
                  <p className="text-sm">
                    Item <strong>{r.itemId}</strong>: {r.rationale}
                  </p>
                </div>
              ))}
          </div>
        </Card>
      )}
    </div>
  );
}

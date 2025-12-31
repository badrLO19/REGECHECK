"use client";

import { useEffect, useState } from "react";
import { listItems } from "../../lib/api";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";

export default function AdminPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listItems()
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Admin – Regulatory items</h1>
        <Button variant="ghost">Add item (API)</Button>
      </div>
      {loading && <p>Loading...</p>}
      {!loading && (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <Card key={item.id}>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <Badge>{item.domain}</Badge>
              </div>
              <p className="text-sm text-slate-600">{item.summary}</p>
              <div className="mt-2 text-xs text-slate-500">
                Obligations: {item.obligations.length} | Recommendations:{" "}
                {item.recommendations.length}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

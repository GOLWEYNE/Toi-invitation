"use client";
import { useState } from "react";
import type { Wish } from "@/lib/types";

export default function HostWishes({ slug, token, initial }: { slug: string; token: string; initial: Wish[] }) {
  const [wishes, setWishes] = useState(initial);
  const [busy, setBusy] = useState<string | null>(null);

  async function remove(id: string) {
    if (!confirm("Бұл тілекті өшіру керек пе? / Удалить пожелание?")) return;
    setBusy(id);
    const r = await fetch("/api/wishes", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug, token, id }) });
    setBusy(null);
    if (r.ok) setWishes((w) => w.filter((x) => x.id !== id));
    else alert("Қате / Ошибка");
  }

  if (!wishes.length) return <p className="text-stone-500">Тілек жоқ.</p>;
  return (
    <ul className="space-y-2" data-testid="host-wishes">
      {wishes.map((w) => (
        <li key={w.id} className="flex items-start justify-between gap-3 rounded-xl bg-white p-3 shadow-sm">
          <div className="min-w-0">
            <div className="font-medium">{w.name}</div>
            <p className="whitespace-pre-line break-words text-sm text-stone-600">{w.message}</p>
          </div>
          <button onClick={() => remove(w.id)} disabled={busy === w.id}
            className="shrink-0 rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-700 active:bg-red-50 disabled:opacity-50">
            Өшіру
          </button>
        </li>
      ))}
    </ul>
  );
}

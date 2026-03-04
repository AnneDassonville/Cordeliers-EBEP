'use client';

import { useEffect, useState } from 'react';
import { disciplines, needs, supportLevels, taskTypes } from '@/lib/types';

type Adaptation = {
  id: number;
  discipline: string;
  taskType: string;
  need: string;
  level: string;
  content: string;
};

const emptyForm = {
  discipline: disciplines[0],
  taskType: taskTypes[0],
  need: needs[0],
  level: supportLevels[0],
  content: ''
};

export default function LibraryPage() {
  const [items, setItems] = useState<Adaptation[]>([]);
  const [filters, setFilters] = useState({ discipline: '', taskType: '', need: '', level: '' });
  const [form, setForm] = useState(emptyForm);

  async function load() {
    const params = new URLSearchParams(filters);
    const res = await fetch(`/api/adaptations?${params.toString()}`);
    setItems(await res.json());
  }

  useEffect(() => { load(); }, []);

  async function save() {
    await fetch('/api/adaptations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setForm(emptyForm);
    load();
  }

  async function remove(id: number) {
    await fetch(`/api/adaptations/${id}`, { method: 'DELETE' });
    load();
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Banque d’adaptations</h1>
      <div className="card grid gap-3 md:grid-cols-4">
        {[['discipline', disciplines], ['taskType', taskTypes], ['need', needs], ['level', supportLevels]].map(([key, values]) => (
          <label className="label" key={key}>{key}
            <select className="select" value={(filters as Record<string, string>)[key]} onChange={(e) => setFilters({ ...filters, [key]: e.target.value })}>
              <option value="">Tous</option>
              {(values as string[]).map((v) => <option key={v}>{v}</option>)}
            </select>
          </label>
        ))}
        <button className="btn-primary md:col-span-4" onClick={load}>Rechercher</button>
      </div>

      <div className="card space-y-3">
        <h2 className="text-xl font-semibold">Ajouter / Modifier</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <label className="label">Discipline<select className="select" value={form.discipline} onChange={(e) => setForm({ ...form, discipline: e.target.value as (typeof disciplines)[number] })}>{disciplines.map((v) => <option key={v}>{v}</option>)}</select></label>
          <label className="label">Tâche<select className="select" value={form.taskType} onChange={(e) => setForm({ ...form, taskType: e.target.value as (typeof taskTypes)[number] })}>{taskTypes.map((v) => <option key={v}>{v}</option>)}</select></label>
          <label className="label">Besoin<select className="select" value={form.need} onChange={(e) => setForm({ ...form, need: e.target.value as (typeof needs)[number] })}>{needs.map((v) => <option key={v}>{v}</option>)}</select></label>
          <label className="label">Niveau<select className="select" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value as (typeof supportLevels)[number] })}>{supportLevels.map((v) => <option key={v}>{v}</option>)}</select></label>
        </div>
        <textarea className="textarea min-h-40" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        <button className="btn-primary" onClick={save}>Enregistrer</button>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <article key={item.id} className="card space-y-2">
            <p className="font-semibold">{item.discipline} · {item.taskType} · {item.need} · {item.level}</p>
            <pre className="whitespace-pre-wrap text-sm">{item.content}</pre>
            <button className="btn-danger" onClick={() => remove(item.id)}>Supprimer</button>
          </article>
        ))}
      </div>
    </section>
  );
}

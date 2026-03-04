'use client';

import { useEffect, useMemo, useState } from 'react';
import { disciplines, needs, supportLevels, taskTypes } from '@/lib/types';

type Resource = { id: number; title: string; category: string };

export default function GeneratePage() {
  const [form, setForm] = useState({
    discipline: disciplines[0],
    taskType: taskTypes[0],
    need: needs[0],
    level: supportLevels[1],
    pronoteMode: true
  });
  const [resourceIds, setResourceIds] = useState<number[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [output, setOutput] = useState('');

  const queryLink = useMemo(() => {
    const params = new URLSearchParams({ ...form, resourceIds: resourceIds.join(',') });
    return `/generate?${params.toString()}`;
  }, [form, resourceIds]);

  useEffect(() => {
    fetch('/api/resources').then((r) => r.json()).then(setResources);

    const params = new URLSearchParams(window.location.search);
    const resourceParam = params.get('resourceIds');
    if (resourceParam) setResourceIds(resourceParam.split(',').map(Number).filter(Boolean));
  }, []);

  async function generate() {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, resourceIds })
    });
    const data = await res.json();
    setOutput(data.content);
  }

  async function exportPDF() {
    const response = await fetch('/api/export/pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: output })
    });
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'adaptation-ebep.pdf';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Générateur</h1>
      <div className="card grid gap-4 md:grid-cols-2">
        <label className="label">Discipline
          <select className="select" value={form.discipline} onChange={(e) => setForm({ ...form, discipline: e.target.value as (typeof disciplines)[number] })}>{disciplines.map((d) => <option key={d}>{d}</option>)}</select>
        </label>
        <label className="label">Type de tâche
          <select className="select" value={form.taskType} onChange={(e) => setForm({ ...form, taskType: e.target.value as (typeof taskTypes)[number] })}>{taskTypes.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        <label className="label">Besoin principal
          <select className="select" value={form.need} onChange={(e) => setForm({ ...form, need: e.target.value as (typeof needs)[number] })}>{needs.map((n) => <option key={n}>{n}</option>)}</select>
        </label>
        <label className="label">Niveau d’aide
          <select className="select" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value as (typeof supportLevels)[number] })}>{supportLevels.map((l) => <option key={l}>{l}</option>)}</select>
        </label>
        <label className="label md:col-span-2 flex items-center gap-2 pt-2"><input type="checkbox" checked={form.pronoteMode} onChange={(e) => setForm({ ...form, pronoteMode: e.target.checked })} /> Mode Copie Pronote (puces simples, sans emoji)</label>
        <fieldset className="md:col-span-2">
          <legend className="label">Ressources à insérer</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {resources.map((r) => (
              <label key={r.id} className="rounded border px-3 py-2 text-sm">
                <input
                  type="checkbox"
                  checked={resourceIds.includes(r.id)}
                  onChange={(e) => setResourceIds(e.target.checked ? [...resourceIds, r.id] : resourceIds.filter((id) => id !== r.id))}
                  className="mr-2"
                />
                {r.title}
              </label>
            ))}
          </div>
        </fieldset>
        <button className="btn-primary" onClick={generate}>Générer</button>
      </div>

      <div className="card space-y-3">
        <h2 className="text-xl font-semibold">Bloc généré</h2>
        <textarea className="textarea min-h-56" value={output} onChange={(e) => setOutput(e.target.value)} placeholder="Le bloc s'affiche ici..." />
        <div className="flex flex-wrap gap-2">
          <button className="btn-primary" onClick={() => navigator.clipboard.writeText(output)}>Copier</button>
          <button className="btn-secondary" onClick={exportPDF} disabled={!output}>Télécharger en PDF</button>
          <button className="btn-secondary" onClick={() => navigator.clipboard.writeText(`${window.location.origin}${queryLink}`)}>Partager un lien</button>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useState } from 'react';

type Resource = { id: number; title: string; category: string; content: string };

export default function ResourcesPage() {
  const [items, setItems] = useState<Resource[]>([]);
  const [form, setForm] = useState({ title: '', category: 'check-list', content: '' });

  async function load() {
    const res = await fetch('/api/resources');
    setItems(await res.json());
  }

  useEffect(() => { load(); }, []);

  async function save() {
    await fetch('/api/resources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setForm({ title: '', category: 'check-list', content: '' });
    load();
  }

  async function remove(id: number) {
    await fetch(`/api/resources/${id}`, { method: 'DELETE' });
    load();
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Ressources</h1>
      <div className="card space-y-3">
        <input className="input" placeholder="Titre" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input className="input" placeholder="Catégorie" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <textarea className="textarea" placeholder="Contenu" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        <button className="btn-primary" onClick={save}>Ajouter la ressource</button>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <article key={item.id} className="card">
            <p className="font-semibold">{item.title} <span className="text-sm text-slate-500">({item.category})</span></p>
            <pre className="whitespace-pre-wrap text-sm">{item.content}</pre>
            <button className="btn-danger mt-2" onClick={() => remove(item.id)}>Supprimer</button>
          </article>
        ))}
      </div>
    </section>
  );
}

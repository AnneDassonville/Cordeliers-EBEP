'use client';

import { useEffect, useState } from 'react';

type LogEntry = { id: number; action: string; createdAt: string };

export default function LogsPage() {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  async function load() {
    const res = await fetch('/api/logs');
    setLogs(await res.json());
  }

  useEffect(() => { load(); }, []);

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Journal d’actions anonymes</h1>
      <a className="btn-primary" href="/api/export/logs">Exporter CSV</a>
      <div className="card">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2">Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-b">
                <td className="py-2">{new Date(log.createdAt).toLocaleString('fr-FR')}</td>
                <td>{log.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

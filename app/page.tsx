import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="card space-y-4">
      <h1 className="text-2xl font-bold">Générateur d’adaptations EBEP/ULIS</h1>
      <p>Application interne pour produire rapidement des blocs d’adaptations prêts à copier-coller dans Pronote.</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>Pas de données de santé, pas de diagnostic, pas de noms d’élèves.</li>
        <li>Banque éditable, ressources réutilisables, journal anonymisé exportable.</li>
      </ul>
      <div className="flex flex-wrap gap-3">
        <Link href="/generate" className="btn-primary">Ouvrir le générateur</Link>
        <Link href="/library" className="btn-secondary">Gérer la banque</Link>
      </div>
    </section>
  );
}

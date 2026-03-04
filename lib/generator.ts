import { Adaptation, Resource } from '@prisma/client';
import { AdaptationInput } from './types';

function sanitizeLine(line: string, pronoteMode = false) {
  const clean = line.replace(/[•▪️]/g, '-').replace(/\s+/g, ' ').trim();
  return pronoteMode ? clean : `• ${clean.replace(/^-\s*/, '')}`;
}

export function ensureRules(lines: string[], input: AdaptationInput): string[] {
  const normalized = [...lines];
  const hasConsigne = normalized.some((l) => /consigne/i.test(l));
  const hasTemps = normalized.some((l) => /(temps|quantité|volume)/i.test(l));
  const hasOutil = normalized.some((l) => /(lexique|schéma|check-list|outil|trame)/i.test(l));

  if (!hasConsigne) normalized.push('Consigne reformulée en une phrase courte avec verbes d’action.');
  if (!hasTemps) normalized.push('Quantité réduite ou temps majoré selon l’objectif prioritaire.');
  if (!hasOutil) normalized.push('Appui sur un outil: lexique, schéma, check-list ou trame guidée.');
  if (input.taskType === 'évaluation' && !normalized.some((l) => /(barème|démarche|évalu)/i.test(l))) {
    normalized.push('Évaluation adaptée: barème valorisant la démarche et critères explicites.');
  }

  return normalized.slice(0, 12);
}

export function buildAdaptationText(
  adaptation: Adaptation | null,
  input: AdaptationInput,
  resources: Resource[] = []
): string {
  const baseLines = adaptation?.content
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean) || [
    `Consigne explicite et fractionnée pour la tâche de ${input.taskType}.`,
    'Temps aménagé avec étapes identifiées et visibles.',
    'Support structurant fourni pour sécuriser l’autonomie.'
  ];

  const resourceLines = resources.map((r) => `Ressource intégrée: ${r.title}.`);
  const validated = ensureRules([...baseLines, ...resourceLines], input).map((line) => sanitizeLine(line, input.pronoteMode));
  return validated.slice(0, 12).join('\n');
}

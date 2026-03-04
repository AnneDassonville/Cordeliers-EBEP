export const disciplines = ['Français', 'Maths', 'Histoire-Géo', 'SVT', 'Anglais'] as const;
export const taskTypes = ['lecture', 'rédaction', 'questions', 'problème multi-étapes', 'activité', 'évaluation'] as const;
export const needs = ['consignes', 'lecture', 'mémoire', 'attention', 'écriture', 'organisation'] as const;
export const supportLevels = ['léger', 'moyen', 'fort'] as const;

export type Discipline = (typeof disciplines)[number];
export type TaskType = (typeof taskTypes)[number];
export type Need = (typeof needs)[number];
export type SupportLevel = (typeof supportLevels)[number];

export type AdaptationInput = {
  discipline: Discipline;
  taskType: TaskType;
  need: Need;
  level: SupportLevel;
  resourceIds?: number[];
  pronoteMode?: boolean;
};

export type AdaptationPayload = AdaptationInput & {
  content: string;
};

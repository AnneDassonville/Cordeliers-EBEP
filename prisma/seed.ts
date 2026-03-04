import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const disciplines = ['Français', 'Maths'];
const taskTypes = ['lecture', 'rédaction', 'questions', 'problème multi-étapes', 'activité'];
const needs = ['consignes', 'lecture', 'mémoire', 'attention', 'écriture', 'organisation'];
const levels = ['moyen', 'fort'];

function block(task: string, need: string, level: string, discipline: string) {
  const intensity = level === 'fort' ? 'accompagnement étroit' : 'guidage modéré';
  return [
    `Consigne: reformuler la tâche (${task}) en 2 étapes numérotées avec exemple modèle.`,
    `Temps/quantité: prévoir ${level === 'fort' ? '50%' : '30%'} de temps en plus et réduire le volume non essentiel.`,
    `Outil: fournir ${discipline === 'Français' ? 'lexique de mots-clés' : 'schéma de méthode'} + check-list de vérification.`,
    `Repères visuels pour le besoin "${need}" et ${intensity} sur le lancement.`,
    `Validation intermédiaire à mi-parcours avec feedback concret orienté action.`,
    `Trace attendue clarifiée: format de réponse simple et stable.`
  ].join('\n');
}

async function main() {
  await prisma.actionLog.deleteMany();
  await prisma.adaptation.deleteMany();
  await prisma.resource.deleteMany();

  for (const discipline of disciplines) {
    for (const taskType of taskTypes) {
      for (const need of needs) {
        for (const level of levels) {
          await prisma.adaptation.create({
            data: {
              discipline,
              taskType,
              need,
              level,
              content: block(taskType, need, level, discipline)
            }
          });
        }
        await prisma.adaptation.create({
          data: {
            discipline,
            taskType,
            need,
            level: 'léger',
            content: [
              `Consigne: version courte sur une ligne pour ${taskType}.`,
              'Temps/quantité: objectif essentiel ciblé, allègement ponctuel.',
              'Outil: mini check-list et repère visuel.',
              `Ajustement léger focalisé sur ${need}.`
            ].join('\n')
          }
        });
      }
    }
  }

  await prisma.resource.createMany({
    data: [
      { title: 'Check-list relecture', category: 'check-list', content: '1. Je lis la consigne\n2. Je surligne les verbes\n3. Je vérifie le format attendu' },
      { title: 'Trame de réponse courte', category: 'trame', content: 'Je réponds en 3 phrases: idée / justification / exemple.' },
      { title: 'Lexique mathématique essentiel', category: 'lexique', content: 'Somme, différence, produit, quotient, multiple, périmètre.' }
    ]
  });

  console.log('Seed terminé');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

export type ProblemArea = 'screen' | 'battery' | 'camera' | 'charging' | 'other'
export type Symptom = { id: string; label: string; guidance: string; safety?: boolean }
export type Problem = { id: ProblemArea; label: string; title: string; symptoms: Symptom[] }

const batterySafety = 'Arrêtez d’utiliser et de charger le téléphone. Ne l’ouvrez pas et n’appuyez pas sur la batterie. Demandez l’aide d’un professionnel avant toute réutilisation.'

export const problems: Problem[] = [
  {
    id: 'screen', label: 'Écran', title: 'Que se passe-t-il à l’écran ?',
    symptoms: [
      { id: 'cracked', label: 'L’écran est fissuré', guidance: 'La vitre ou l’afficheur peut être endommagé. Évitez de toucher les éclats de verre et faites vérifier l’écran en atelier.' },
      { id: 'black', label: 'L’écran reste noir', guidance: 'Un écran noir peut être lié à l’affichage, à l’alimentation ou au logiciel. Une vérification en atelier permettra d’en préciser la cause.' },
      { id: 'touch', label: 'Le tactile répond mal', guidance: 'Le problème peut être lié à la surface tactile, à une protection ou au logiciel. Un contrôle permettra de vérifier le fonctionnement de l’écran.' },
      { id: 'lines', label: 'Des lignes ou des couleurs inhabituelles', guidance: 'Ces signes peuvent être liés à l’afficheur ou à sa connexion. Faites examiner le téléphone pour identifier l’origine du défaut.' },
    ],
  },
  {
    id: 'battery', label: 'Batterie', title: 'Quel souci avec la batterie ?',
    symptoms: [
      { id: 'drain', label: 'La batterie se décharge vite', guidance: 'Une autonomie réduite peut être liée à l’usure de la batterie, aux applications ou aux réglages. Un contrôle permettra d’évaluer la batterie avant d’envisager une intervention.' },
      { id: 'heat', label: 'Le téléphone chauffe anormalement', guidance: 'Une chaleur inhabituelle peut être liée à la batterie, à la charge ou à une autre panne. Si le téléphone chauffe fortement, arrêtez de l’utiliser et de le charger, puis demandez l’aide d’un professionnel.', safety: true },
      { id: 'shutdown', label: 'Il s’éteint sans prévenir', guidance: 'Des arrêts inattendus peuvent être liés à la batterie, au logiciel ou à l’alimentation. Une vérification permettra de distinguer ces causes possibles.' },
      { id: 'swollen', label: 'La batterie semble gonflée', guidance: batterySafety, safety: true },
    ],
  },
  {
    id: 'camera', label: 'Caméra', title: 'Quel problème avec la caméra ?',
    symptoms: [
      { id: 'blur', label: 'Les photos sont floues', guidance: 'Le flou peut être lié à une lentille sale, à une protection ou au module photo. Un contrôle permettra de vérifier l’état de la caméra.' },
      { id: 'preview', label: 'L’aperçu de la caméra reste noir', guidance: 'Un aperçu noir peut être lié à l’application, au logiciel ou à la caméra. Une vérification en atelier permettra de préciser la cause.' },
      { id: 'focus', label: 'La mise au point ne se fait pas', guidance: 'Le problème peut venir de l’application ou du mécanisme de mise au point. Faites vérifier la caméra avant d’envisager son remplacement.' },
    ],
  },
  {
    id: 'charging', label: 'Charge', title: 'Que se passe-t-il à la charge ?',
    symptoms: [
      { id: 'none', label: 'Le téléphone ne charge plus', guidance: 'Le câble, le chargeur, la batterie ou le connecteur peuvent être en cause. Faites vérifier l’appareil et, si possible, apportez votre câble et votre chargeur.' },
      { id: 'slow', label: 'La charge est lente', guidance: 'La charge lente peut être liée au câble, au chargeur, à la température ou à la batterie. Une vérification de l’ensemble permettra de mieux comprendre le problème.' },
      { id: 'loose', label: 'Le câble tient mal ou la charge se coupe', guidance: 'Le problème peut venir du câble ou du connecteur de charge. N’insérez aucun outil dans le port. Une vérification en atelier permettra d’identifier la cause.' },
    ],
  },
  { id: 'other', label: 'Autre problème', title: 'Dites-nous ce que vous remarquez.', symptoms: [] },
]

// Only brands represented in the existing catalog. Other brands can be entered freely.
export const deviceBrands = ['Apple']
export const deviceModels = ['iPhone 16 Pro', 'iPhone 16', 'iPhone 15', 'iPhone 14', 'iPhone 13', 'iPhone SE']

export type TroubleshootingAnswers = {
  area: ProblemArea | null
  symptomId: string
  description: string
  brand: string
  model: string
  unknownBrand: boolean
  unknownModel: boolean
}

export const initialAnswers: TroubleshootingAnswers = {
  area: null, symptomId: '', description: '', brand: '', model: '', unknownBrand: false, unknownModel: false,
}

export function getTroubleshootingResult(answers: TroubleshootingAnswers) {
  const problem = problems.find(item => item.id === answers.area)
  const symptom = problem?.symptoms.find(item => item.id === answers.symptomId)
  const brand = answers.unknownBrand ? '' : answers.brand.trim()
  const model = answers.unknownModel ? '' : answers.model.trim()
  const device = [brand, model].filter(Boolean).join(' ') || 'Téléphone (marque et modèle à préciser)'
  const detail = answers.area === 'other'
    ? answers.description.trim() || 'Autre problème à préciser en atelier'
    : symptom?.label || 'Problème à préciser en atelier'
  return {
    device,
    detail,
    safety: symptom?.safety ?? false,
    guidance: symptom?.guidance || 'Plusieurs causes sont possibles. Décrivez le problème au magasin pour préparer une vérification en atelier.',
    message: `Bonjour Electro Smartphone,\nMon appareil : ${device}.\nProblème : ${detail}.\nEst-ce possible de faire vérifier le téléphone en magasin ?`,
  }
}

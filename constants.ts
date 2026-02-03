
import { PlanningItem, NewsItem, LearningModule } from './types';

export const MOCK_PLANNING: PlanningItem[] = [
  { id: '1', time: '14:00', activity: 'Séance Code : Thème Sécurité', instructor: 'Marc', status: 'live' },
  { id: '2', time: '15:00', activity: 'Correction Test Blanc', instructor: 'Marc', status: 'upcoming' },
  { id: '3', time: '16:00', activity: 'Atelier Constat Amiable', instructor: 'Sarah', status: 'upcoming' },
  { id: '4', time: '17:30', activity: 'Cours Théorique Soir', instructor: 'Sarah', status: 'upcoming' },
];

export const MOCK_NEWS: NewsItem[] = [
  { 
    id: '1', 
    category: 'CODE', 
    title: 'Réforme 2026 : Nouveaux panneaux de signalisation', 
    date: 'Hier',
    image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3dab?q=80&w=1000&auto=format&fit=crop'
  },
  { 
    id: '2', 
    category: 'INFO', 
    title: 'Conduite accompagnée : Ce qui change pour les parents', 
    date: '2 Oct',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000&auto=format&fit=crop'
  },
  { 
    id: '3', 
    category: 'CODE', 
    title: 'Les questions pièges sur l\'écoconduite', 
    date: '28 Sept',
    image: null
  },
  { 
    id: '4', 
    category: 'INFO', 
    title: 'Permis probatoire : Rappel des limitations de vitesse', 
    date: '25 Sept',
    image: null
  }
];

export const MOCK_LEARNING_MODULES: LearningModule[] = [
  { id: '1', title: "Freinage d'urgence autonome", duration: "3 min", link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
  { id: '2', title: "Maintien de voie actif", duration: "4 min", link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
  { id: '3', title: "Régulateur Adaptatif Intelligent", duration: "5 min", link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
  { id: '4', title: "Détecteur d'angle mort", duration: "2 min", link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
  { id: '5', title: "Aide au stationnement assisté", duration: "6 min", link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" }
];

export const LEGAL_TEXT = `
TARIFS 2025-2026
Forfait B (20h) : 1190€ TTC
Heure supplémentaire : 45€ TTC
Frais d'accompagnement examen : 45€ TTC

MÉDIATION
En cas de litige, vous pouvez saisir le médiateur de la consommation...

ACCESSIBILITÉ
Nos locaux sont conformes aux normes ERP pour l'accueil des PMR.
`;

export const MOCK_STUDENT = {
  name: "Alice Dupont",
  skills: [
    { name: "Maîtrise mécanique", progress: 85 },
    { name: "Règles de circulation", progress: 92 },
    { name: "Sécurité routière", progress: 75 },
    { name: "Pratique conduite", progress: 60 },
  ]
};

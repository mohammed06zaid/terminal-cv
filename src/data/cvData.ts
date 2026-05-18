export const profile = {
  name: 'Mohamed Faraj Zaid',
  title: 'Informatikstudent | Systems Engineering',
  summary:
    'Informatikstudent im 4. Semester mit Schwerpunkt Systems Engineering an der Ostfalia Hochschule. ' +
    'Fundierte Kenntnisse in Java und Python sowie praktische Erfahrung in Softwareentwicklung durch ' +
    'Studienprojekte und Labore. Aktuell auf der Suche nach einer Werkstudentenstelle im Informatik-Bereich.',
};

export const education = [
  {
    period: 'seit 2024',
    degree: 'B.Sc. Informatik',
    institution: 'Ostfalia Hochschule für angewandte Wissenschaften, Wolfenbüttel',
    focus: 'Schwerpunkt: Systems Engineering',
  },
  {
    period: '2023 – 2024',
    degree: 'Studienkolleg – T-Kurs (Technische Studiengänge)',
    institution: 'Studienkolleg Coburg, Deutschland',
    focus: '',
  },
  {
    period: '2016 – 2019',
    degree: 'Allgemeine Hochschulreife (Abitur)',
    institution: 'Alasmaa Gymnasium, Tripolis, Libyen',
    focus: 'Abschlussnote: 1,5',
  },
];

export const projects = [
  {
    title: 'Algorithmen & Datenstrukturen',
    context: 'Studienprojekt / Labor',
    technologies: ['Java'],
    description:
      'Implementierung und Laufzeitanalyse klassischer Sortier- und Suchalgorithmen ' +
      '(QuickSort, MergeSort, HeapSort); empirischer Vergleich der Zeitkomplexität (Big-O) mit Java-Standardbibliotheken.',
  },
  {
    title: 'Softwareentwicklung – OOP & Datenstrukturen',
    context: 'Studienprojekt / Labor',
    technologies: ['Java'],
    description:
      'Objektorientierte Modellierung; Einsatz von Datenstrukturen (Listen, Stacks, Queues, Trees).',
  },
  {
    title: 'GenAI-Automatisierungsworkflow mit n8n',
    context: 'Eigenes Projekt',
    technologies: ['Raspberry Pi', 'Linux', 'JavaScript', 'n8n', 'Webhooks', 'GenAI API', 'Telegram Bot'],
    description:
      'Aufsetzen eines lokalen Linux-Servers inkl. Netzwerkkonfiguration; n8n-Workflow zur ' +
      'Mahlzeitenerkennung via GenAI-API mit automatischer Kohlenhydratberechnung; Ausgabe über ' +
      'Telegram-Bot (Webhook); aktiv zur Insulindosisberechnung genutzt.',
  },
  {
    title: 'Fullstack-Applikation zur Finanzverwaltung',
    context: 'Eigenes Projekt',
    technologies: ['Python', 'Flask', 'SQLite', 'REST APIs', 'Gemini API'],
    description:
      'Lokale Webanwendung mit Datenbankmodellierung, REST-Routen, CRUD-Operationen, ' +
      'Session-Management und Ausgabenfilterung; Integration eines KI-Chatbots über die Google Gemini API ' +
      'zur Beantwortung von Nutzerfragen und kontextbezogener Auswertung der gespeicherten Finanzdaten ' +
      '(Prompt-Engineering, JSON-Handling, sichere API-Key-Verwaltung).',
  },
];

export const skills = {
  languages: ['Java', 'Python'],
  web: ['Flask', 'REST-APIs', 'SQLite'],
  ai: ['n8n', 'Webhook-Integration', 'GenAI-API-Anbindung (Google Gemini)', 'Prompt-Engineering'],
  systems: ['Linux (Raspberry Pi)', 'Git'],
  fundamentals: [
    'Algorithmen',
    'Datenstrukturen',
    'OOP',
    'Lineare Algebra',
    'Analysis',
    'Theoretische Informatik',
    'Technische Informatik',
    'Entwurfsmuster',
  ],
  soft: [
    { name: 'Teamfähigkeit',    description: 'Durch Teamprojekte im Studium, Sport (Fußball)'                     },
    { name: 'Kommunikation',    description: 'Klarer Austausch mit Kollegen, Vorgesetzten und Stakeholdern'        },
    { name: 'Analytisch',       description: 'Analytisches Denken & Problemlösungskompetenz'                       },
  ],
};

export const languages = [
  { name: 'Arabisch', level: 'Muttersprache'   },
  { name: 'Deutsch',  level: 'C1'              },
  { name: 'Englisch', level: 'Gute Kenntnisse' },
];

export const contact = {
  name:      'Mohamed Faraj Zaid',
  address:   'Am Exer 12, 38302 Wolfenbüttel',
  location:  'Wolfenbüttel, Deutschland',
  email:     'mohammed06zayed@gmail.com',
  phone:     '+49 176 84917544',
  birthdate: '03.07.2001',
  linkedin:  'M.Zayed',
  github:    'mohammed06zaid',
};

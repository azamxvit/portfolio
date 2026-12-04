export const profile = {
  name: 'Azamat Omirtay',
  handle: 'azamxvit_',
  role: 'Software Engineer / Creative Thinker',
  linkedIn: 'https://www.linkedin.com/in/azamat-omirtay/',
};

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  cover: 'pixel' | 'identity';
  summary: string;
  introduction: string;
  paragraphs: string[];
  disciplines: string[];
  images: { src: string; alt: string; caption: string }[];
  liveUrl?: string;
}

// Add a case here, place its assets in public/images, and give it a cover treatment.
// Keep personal studies labeled as studies; only add claims you can demonstrate.
export const projects: Project[] = [
  {
    id: 'pixel-forge-ai',
    title: 'Pixel Forge AI',
    category: 'Web application / AI',
    year: '2026',
    cover: 'pixel',
    summary: 'From an idea in words to an interface you can explore.',
    introduction: 'A place where a prompt becomes a starting point.',
    paragraphs: [
      'Pixel Forge AI is a web tool for prototyping user interfaces with AI. A text description starts the process; a model selector lets you choose how to approach it.',
      'The project brings together interface generation, a conversation and a preview workflow. It is also the subject of my diploma project: an opportunity to work through how design, code and cloud services connect.',
      'These images show the actual deployed application. Open the live project to explore its current version.',
    ],
    disciplines: ['Software engineering', 'Interface prototyping', 'AI integration'],
    liveUrl: 'https://pixel-forge-ai-xvrs.vercel.app/',
    images: [
      {
        src: '/images/pixel-forge-home.jpg',
        alt: 'Pixel Forge AI home screen with a prompt field and example tasks',
        caption: 'The starting point: describe an interface.',
      },
      {
        src: '/images/pixel-forge-models.jpg',
        alt: 'Pixel Forge AI model selection menu',
        caption: 'One workspace, a choice of models.',
      },
    ],
  },
  {
    id: 'personal-identity',
    title: 'A mark of my own',
    category: 'Personal identity / Visual study',
    year: '2026',
    cover: 'identity',
    summary: 'One letter. A little spark. A personal point of view.',
    introduction: 'An identity at the intersection of code and design.',
    paragraphs: [
      'X_ comes from my handle, azamxvit_. A rounded X contains a four-point star cut out of its centre. The pink underscore gives the mark a small, unmistakable accent.',
      'The identity pairs electric blue with pink, a quiet off-white and deep navy. Syne introduces the name; a compact monospace line connects the visual language back to code.',
      'The first application is my LinkedIn banner. This portfolio continues the same visual language in a more expressive, editorial direction.',
    ],
    disciplines: ['Personal branding', 'Typography', 'Visual exploration'],
    images: [
      {
        src: '/images/linkedin-banner.png',
        alt: 'Azamat Omirtay LinkedIn banner with a blue and pink gradient and X underscore mark',
        caption: 'Building with code. Thinking in design.',
      },
      {
        src: '/images/identity-study.png',
        alt: 'The X underscore personal mark presented on different backgrounds',
        caption: 'A transparent star. A recognisable silhouette.',
      },
    ],
  },
];

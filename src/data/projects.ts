export const projectCategories = [
  { id: 'apps-and-tools', title: 'Apps & tools', description: 'Useful things for everyday life and my own workflow.' },
  { id: 'games-and-books', title: 'Games & books', description: 'Things to play, read, and spend a little time with.' },
  { id: 'websites-and-writing', title: 'Websites & writing', description: 'My places on the web, for work and for myself.' },
] as const;

export interface Project {
  category: typeof projectCategories[number]['id'];
  title: string;
  href: string;
  repo?: string;
  /** Other places the same work lives, such as a store page. The project's own `href` stays its canonical home. */
  alsoOn?: { name: string; href: string }[];
  body: string;
  stack: string;
  /** A game's own logo. On a featured tile it stands in for the title. */
  logo?: { src: string; width: number; height: number; pixelated?: boolean };
  /** A still from the work itself, for a featured tile with no logo. Decoration: the title sits under it. */
  still?: { src: string; width: number; height: number };
  /**
   * The games, the apps, and the picture books lead Projects as big tiles, and Home shows the same ones as small tiles.
   * `art` is the logo, a still from the work, or one of the books' CSS illustrations; `line` is one short fact under the text;
   * `action` labels the tile's one button, which opens `href`. `lead` makes it the wide tile that opens Projects (one project only).
   */
  featured?: { id: string; art: 'logo' | 'still' | 'sky' | 'line'; line: string; action: string; lead?: boolean };
}

/**
 * My own things that I still run. Lifesworn leads, then Uplift, the one people play most; the rest go newest first within each displayed category.
 * Work I built and handed over to others is in workForOthers.
 */
export const projects: Project[] = [
  {
    title: 'Lifesworn',
    category: 'games-and-books',
    href: 'https://lifesworn.com',
    body: "A 3D action RPG, and the game I've been dreaming about for years. You make your own champion and live their life. There's no studio: I make every call, and AI agents write the code, in Godot. It's coming to Steam for Windows, Mac, and Linux, with a demo, when it's ready. Next up: the first region, playable from start to finish.",
    stack: 'Godot, GDScript',
    logo: { src: '/projects/lifesworn-logo.svg', width: 170, height: 54 },
    featured: { id: 'lifesworn', art: 'logo', line: 'Coming to Steam, demo too', action: 'Visit lifesworn.com', lead: true },
  },
  {
    title: 'Uplift',
    category: 'games-and-books',
    href: 'https://uplifttowergame.com',
    body: "My take on SimTower, and the game people play most: build a tower floor by floor and keep its people moving. No money to run out of and no penalties. Free while I test it, in nine languages, and players' notes shape it.",
    stack: 'TypeScript, PixiJS, SolidJS',
    logo: { src: '/projects/uplift-logo.png', width: 100, height: 88, pixelated: true },
    featured: { id: 'uplift', art: 'logo', line: 'Free to play in your browser', action: 'Play Uplift' },
  },
  {
    title: 'Cute Dragons X',
    category: 'games-and-books',
    href: 'https://cute-dragons-x.vercel.app',
    body: 'A cozy 3D dragon game for kids, made with my family. Make your own little dragon, then fly, hug, race, and build a home with friends. No fighting and no losing.',
    stack: 'Godot, GDScript',
    still: { src: '/projects/cute-dragons-x.webp', width: 960, height: 540 },
    featured: { id: 'cute-dragons-x', art: 'still', line: 'Coming to the App Store, Steam, and itch.io', action: 'Meet the Dragons' },
  },
  {
    title: 'Rescue Copter X',
    category: 'games-and-books',
    href: 'https://www.stronghandssoftheart.com/games#rescue-copter-x',
    body: 'An arcade helicopter rescue game. Winch people off roofs, hilltops, and rafts, put out fires, and spend your pay on a better copter. Lives saved is the score, and the crew never carries weapons.',
    stack: 'Godot, GDScript',
    still: { src: '/projects/rescue-copter-x.webp', width: 960, height: 540 },
    featured: { id: 'rescue-copter-x', art: 'still', line: 'Coming to the App Store, Steam, and itch.io', action: 'See Rescue Copter X' },
  },
  {
    title: 'Fermata',
    category: 'apps-and-tools',
    href: 'https://www.stronghandssoftheart.com/tools#fermata',
    body: 'A Mac app for practising songs on piano or guitar. It reads my own song library, shows my part as falling notes, notation, or tab, and waits until I play the right notes. The songs never leave the Mac.',
    stack: 'Swift, SwiftUI',
    still: { src: '/projects/fermata.webp', width: 960, height: 515 },
    featured: { id: 'fermata', art: 'still', line: 'Coming to the Mac', action: 'See Fermata' },
  },
  {
    title: 'Sky First Oil Painting',
    category: 'apps-and-tools',
    href: 'https://wet-on-wet-studio.vercel.app',
    repo: 'https://github.com/antoniwan/wet-on-wet-studio',
    body: 'An oil painting simulator for practising wet-on-wet landscapes. Mix paint on a palette, load a brush, and follow a guided painting step by step, or paint freely, with a mouse, a touchpad, or a finger.',
    stack: 'TypeScript, React, Vite',
    still: { src: '/projects/sky-first.webp', width: 640, height: 480 },
    featured: { id: 'sky-first', art: 'still', line: 'Free in your browser', action: 'Open Sky First' },
  },
  {
    title: 'Jam Buddy X',
    category: 'apps-and-tools',
    href: 'https://www.stronghandssoftheart.com/tools#jam-buddy-x',
    body: 'A jamming buddy for when I play guitar or piano. For now it is a drummer that follows along: pick a song form, a beat, and a kit, and it plays the parts and fills into the next one. Not out yet; there are screenshots and a short video.',
    stack: 'In progress',
  },
  {
    title: 'Peak Hold',
    category: 'apps-and-tools',
    href: 'https://github.com/antoniwan/peak-hold',
    repo: 'https://github.com/antoniwan/peak-hold',
    body: 'A desktop decibel meter for Windows and Mac. It listens to the microphone, holds the loudest level it has heard until I reset it, and lives in the tray or the menu bar. Build it from source.',
    stack: 'Rust, Tauri',
  },
  {
    title: 'Keys Wizard',
    category: 'apps-and-tools',
    href: 'https://keys.antoniwan.online',
    repo: 'https://github.com/antoniwan/keys-wizard',
    body: 'A page that teaches me songs on my MIDI keyboard. I open a MIDI, Guitar Pro, or tab file, the notes fall onto the keys, and the song waits until I play the right one. A staff above the notes helps me learn to read music. Fermata will replace it; until then it stays online and gets fixes.',
    stack: 'TypeScript, Vite, Web MIDI',
    still: { src: '/projects/keys-wizard.webp', width: 960, height: 720 },
    featured: { id: 'keys-wizard', art: 'still', line: 'Free in your browser', action: 'Open Keys Wizard' },
  },
  {
    title: 'Unblinking',
    category: 'apps-and-tools',
    href: 'https://github.com/antoniwan/unblinking-desktop',
    repo: 'https://github.com/antoniwan/unblinking-desktop',
    body: 'A small magical eye for your desktop. It watches you through your webcam: it locks on when you sit down, looks for you when you leave, and flinches at a bang. It never goes online.',
    stack: 'Rust, wgpu, on-device face tracking',
    still: { src: '/projects/unblinking.webp', width: 320, height: 320 },
    featured: { id: 'unblinking', art: 'still', line: 'Open source · Windows', action: 'Get it on GitHub' },
  },
  {
    title: 'The Object',
    category: 'games-and-books',
    href: 'https://the-object.antoniwan.online',
    repo: 'https://github.com/antoniwan/the-object',
    alsoOn: [{ name: 'itch.io', href: 'https://antoniwan.itch.io/the-object' }],
    body: "An art piece about first contact: a liquid thing in your browser that you can touch. It never says what it is. Stay a while and it learns how you touch it.",
    stack: 'Rust, WebAssembly, WebGL2',
    still: { src: '/projects/the-object.webp', width: 640, height: 420 },
    featured: { id: 'the-object', art: 'still', line: 'Free in your browser', action: 'Touch the Object' },
  },
  {
    title: 'Cookbook',
    category: 'apps-and-tools',
    href: 'https://cookbook.antoniwan.online',
    repo: 'https://github.com/antoniwan/cookbook',
    body: 'Our family recipes, in English and Spanish. A practical kitchen notebook with adjustable quantities, ingredient checklists, a kitchen mode, printing, and a garlic bulb and strawberry keeping watch.',
    stack: 'Astro, TypeScript',
  },
  {
    title: 'antoniwan.online',
    category: 'websites-and-writing',
    href: '/',
    repo: 'https://github.com/antoniwan/antoniwan.online',
    body: 'This site, since October 7, 2026. Before it came arod.us in 2022, builds.software in 2025, and a link page on this domain: many names and ideas. This is the one I enjoy, and it keeps changing.',
    stack: 'Astro, plain CSS',
  },
  {
    title: 'Strong Hands, Soft Heart',
    category: 'websites-and-writing',
    href: 'https://www.stronghandssoftheart.com',
    repo: 'https://github.com/Strong-Hands-Soft-Heart/stronghandssoftheart.com',
    body: "My company's site. The company publishes my games, picture books, and free tools, takes consulting work, and plans to sell soap in early 2027. Rebuilt from scratch in December 2026 around the games.",
    stack: 'Astro, WebGL',
  },
  {
    title: 'Panda and Wolf',
    category: 'apps-and-tools',
    href: 'https://notes.antoniwan.online/p/panda-and-wolf',
    body: 'Two private Obsidian vaults, kept in order by agent skills I design. One rule sits under both: honesty. The essay explains the system.',
    stack: 'Markdown, agent skills',
  },
  {
    title: 'The Bent One',
    category: 'games-and-books',
    href: 'https://the-bent-one-book.stronghandssoftheart.com',
    repo: 'https://github.com/Strong-Hands-Soft-Heart/the-bent-one',
    body: 'A bilingual picture book with animated spreads. Published by Strong Hands, Soft Heart.',
    stack: 'Vite',
    featured: { id: 'the-bent-one', art: 'line', line: 'English and Spanish · Read it online', action: 'Read it online' },
  },
  {
    title: 'Notes',
    category: 'websites-and-writing',
    href: 'https://notes.antoniwan.online',
    repo: 'https://github.com/antoniwan/notes',
    body: 'My public notebook. Essays in English and Spanish, and the devlogs for Uplift and Lifesworn, with a markdown copy of every post for people and agents. It also charts my own writing: how often I post and what about.',
    stack: 'Astro, TypeScript',
  },
  {
    title: 'Mia, the Sun, and the Moon',
    category: 'games-and-books',
    href: 'https://mia-the-sun-and-the-moon-web-book.stronghandssoftheart.com',
    repo: 'https://github.com/Strong-Hands-Soft-Heart/book-sun-and-moon',
    body: 'A bilingual picture book as a web app, written for my daughter and my nephew. Published by Strong Hands, Soft Heart.',
    stack: 'React, Vite',
    featured: { id: 'mia-the-sun-and-the-moon', art: 'sky', line: 'English and Spanish · Free to read', action: 'Read it free' },
  },
];

export interface WorkPart {
  /** Left out for side projects, which are described, never named. */
  name?: string;
  text: string;
  /** Set for a name in Spanish, so screen readers pronounce it right. */
  lang?: 'es';
  unfinished?: boolean;
}

export interface WorkEntry {
  title: string;
  /** Years, then the main tool, when known. */
  when?: string;
  body: string;
  parts?: WorkPart[];
}

export interface WorkGroup {
  name: string;
  description: string;
  entries: WorkEntry[];
}

/**
 * Work I built for other people and handed over, then my own side projects ("Nerd projects", described, never named).
 * Text only, no links, at a high level. Never name a client, a friend or their business without their permission.
 */
export const workForOthers: WorkGroup[] = [
  {
    name: 'Jobs',
    description: 'Stanley Black & Decker, agencies, startups, and university work.',
    entries: [
      {
        title: 'Stanley Black & Decker',
        when: '2021 to now',
        body: "I've been part of the brands' web platform from the original PHP sites to today's Next.js platform and the services every brand shares, like product search and registration. I also support our AI innovation group as its product owner, and our product design group as one of its technical people.",
      },
      {
        title: 'Agencies and startups',
        when: '2008 to 2021',
        body: "I co-founded a web shop in college, Kolapse Interactive. Nobox, a South Florida marketing agency, bought it to bring our team on board, and we all moved to Miami and lived together for months; it was so much fun. I became a partner there, then director of technology at M8, then CTO of a startup, CarBuckets. The agencies bought ads at scale and we built the tech around them, including apps used by millions for Sony, PlayStation, Mozilla, Marriott, and Copa Airlines. I pitched, sold add-ons, taught our sales team the tech, went to F8, Facebook's developer conference, and worked on the technology side of both agencies when they were sold. At M8, moving to static sites cut operating costs by about 80%.",
      },
      {
        title: 'University of Puerto Rico, Río Piedras',
        when: '2004 to 2010',
        body: 'I was a work-study student in DTAA, the campus IT division, while I was still figuring out how to be a college student.',
        parts: [
          { name: 'The campus website', text: 'A WordPress site that others built. I mostly added to it.' },
          { name: 'MiUPI', text: "The original version of the campus's online portal." },
          { name: 'Consulta al Estudiante', lang: 'es', text: 'The online student consultation from the big strike.' },
          {
            name: 'Transcript checker',
            text: 'It would read your transcript and recommend a path to finish your degree. I was building it when I left DTAA and never finished it; it was hard.',
            unfinished: true,
          },
        ],
      },
    ],
  },
  {
    name: 'Freelance',
    description: 'Websites, applications, and networks, for people who bring a problem.',
    entries: [
      {
        title: 'Selling my brain',
        when: 'On the side',
        body: "Freelance work, by the project. I call it selling my brain: you bring the problem, I bring the thinking and the hands. I've built websites (WordPress among them) and applications, ran the Cat5e cable and set up the routers for a wired network, and delivered a digital signage project. I take work that pays and teaches me something. New freelance work goes through my company.",
      },
    ],
  },
  {
    name: 'Friends, family and neighbors',
    description: 'Small sites, front ends, and help for people I know.',
    entries: [
      {
        title: 'Favors',
        when: 'Over the years',
        body: 'Small sites, front ends, and SEO help for friends, family, neighbors, and their small businesses, for fun or to help out. One site was for the first hire at my first agency, a designer and real estate developer.',
      },
    ],
  },
  {
    name: 'Nerd projects',
    description: 'Experiments, prototypes, and things I built to learn.',
    entries: [
      {
        title: 'Experiments and demos',
        when: '2022 to now',
        body: 'Built for fun or to learn. Most I stopped, or replaced with the next one.',
        parts: [
          { text: 'An agent that files my day into my notes every night.' },
          { text: 'A start page and music tools that run on my own Mac (Python).' },
          { text: 'A private app for my daughter and me to share messages and drawings (React Native).' },
          { text: 'A skincare routine app, Spanish first, until ChatGPT did the job (Next.js).' },
          { text: 'A network of absurd niche sites on shared code (Astro).' },
          { text: 'A library of AI prompts, replaced by agent skills.' },
          { text: 'A lab for custom React hooks.' },
          { text: 'A tool that turned my ChatGPT history into a searchable database (Go).' },
          { text: 'A countdown to the end of the workday.' },
          { text: 'A self-hosted archive for my guitar riffs and beats (Python).' },
          { text: 'A Bluesky tool that follows top accounts by topic (Go).' },
          { text: 'A family messaging app (Next.js).' },
          { text: 'Profile pages you could export as Markdown or HTML.' },
          { text: 'A basketball site.' },
          { text: 'An index of tattoos and what they mean.' },
          { text: 'A starter template for new apps (Next.js, KeystoneJS).' },
          { text: 'An earlier personal site (Gatsby).' },
          { text: 'An app for organizing online protests, concept only.' },
          { text: 'And many quick prototypes to test ideas.' },
        ],
      },
    ],
  },
];


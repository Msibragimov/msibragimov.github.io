export type Lang = 'en' | 'ru' | 'ja';

export interface Quest {
  id: string;
  tier: 'main' | 'side' | 'archive';
  title: string;
  badge: string;
  stack: string[];
  hook: string;
  role?: string;
  highlights?: string[];
  media: string;
  mediaAlt: string;
  repoUrl?: string;
  playUrl?: string;
  note?: string;
}

export interface SiteData {
  lang: Lang;
  htmlLang: string;
  title: string;
  description: string;
  nav: {
    start: string;
    quests: string;
    play: string;
    character: string;
    armory: string;
    contact: string;
    sfxOn: string;
    sfxOff: string;
    crtOn: string;
    crtOff: string;
  };
  hero: {
    pressStart: string;
    handle: string;
    realName: string;
    classTitle: string;
    dialogueSpeaker: string;
    dialogueLines: string[];
    skipHint: string;
    menuHint: string;
    menuItems: { label: string; href: string; badge?: string }[];
  };
  questsSection: {
    heading: string;
    subtitle: string;
    mainHeading: string;
    sideHeading: string;
    archiveHeading: string;
    playBtn: string;
    codeBtn: string;
    privateBadge: string;
  };
  quests: Quest[];
  characterSection: {
    heading: string;
    subtitle: string;
    classLabel: string;
    classValue: string;
    subclassLabel: string;
    subclassValue: string;
    eduLabel: string;
    eduValue: string;
    locLabel: string;
    locValue: string;
    passiveTitle: string;
    passiveText: string;
    statsTitle: string;
    stats: { name: string; level: number; detail: string }[];
    langTitle: string;
    languages: { name: string; level: string; note: string }[];
    guildTitle: string;
    guilds: { period: string; org: string; role: string; summary: string }[];
  };
  armorySection: {
    heading: string;
    subtitle: string;
    spritesTitle: string;
    spritesNote: string;
    sprites: { name: string; src: string; caption: string }[];
    lightingTitle: string;
    lightingNote: string;
    lightingToggleDiffuse: string;
    lightingToggleNormal: string;
    lightingHint: string;
    lightingPairs: { name: string; diffuse: string; normal: string; desc: string }[];
  };
  contactSection: {
    heading: string;
    subtitle: string;
    emailLabel: string;
    telegramLabel: string;
    githubLabel: string;
    copyBtn: string;
    copiedBtn: string;
    footerNote: string;
  };
  playPage: {
    pageTitle: string;
    heading: string;
    subtitle: string;
    launchBtn: string;
    loadingNote: string;
    fullscreenBtn: string;
    reloadBtn: string;
    backBtn: string;
    repoBtn: string;
    controlsTitle: string;
    controls: { keys: string; action: string }[];
    designTitle: string;
    designText: string;
  };
}

export const en: SiteData = {
  lang: 'en',
  htmlLang: 'en',
  title: 'Onigiri (Muhammadsaid Ibragimov) — Game Developer · Godot 4',
  description: 'Pixel-art portfolio of Muhammadsaid Ibragimov (Onigiri): Godot 4 game developer, full-stack engineer, Economics student at Niigata Sangyo University (EN/RU/JA).',
  nav: {
    start: 'START',
    quests: 'QUESTS',
    play: 'PLAY LORN',
    character: 'STATS',
    armory: 'ARMORY',
    contact: 'CONTACT',
    sfxOn: 'SFX: ON',
    sfxOff: 'SFX: OFF',
    crtOn: 'CRT: ON',
    crtOff: 'CRT: OFF',
  },
  hero: {
    pressStart: 'PRESS START · SELECT A QUEST',
    handle: 'ONIGIRI',
    realName: 'Muhammadsaid Ibragimov',
    classTitle: 'Game Developer (Godot 4) · Full-Stack · Economics & 日本語',
    dialogueSpeaker: 'KNIGHT PRIME',
    dialogueLines: [
      'I build dark-fantasy & precision action games in Godot 4 — pairing gameplay systems with Aseprite pipelines, full-stack tooling, and an economics degree at Niigata Sangyo University (Japan).',
      'Four languages (UZ / RU / EN / 日本語). Use ↑↓ + Enter or click any quest below to inspect builds or play Lorn live in your browser.'
    ],
    skipHint: '[CLICK TO SKIP]',
    menuHint: '↑↓ / WASD + ENTER · OR CLICK',
    menuItems: [
      { label: 'PLAY LORN (BROWSER DEMO)', href: '/play/lorn/', badge: 'LIVE' },
      { label: 'QUEST LOG (PROJECTS)', href: '#quests' },
      { label: 'CHARACTER SHEET (BIO & STATS)', href: '#character' },
      { label: 'PIXEL ARMORY (ART & NORMAL MAPS)', href: '#gallery' },
      { label: 'SEND RAVEN (CONTACT)', href: '#contact' },
    ],
  },
  questsSection: {
    heading: 'QUEST LOG',
    subtitle: 'Shipped prototypes, level-design studies, and full-stack systems.',
    mainHeading: 'MAIN QUESTS — GAME DEVELOPMENT',
    sideHeading: 'SIDE QUESTS — FULL-STACK & PRODUCT',
    archiveHeading: 'QUEST ARCHIVE — EARLY BUILDS',
    playBtn: '▶ PLAY IN BROWSER',
    codeBtn: 'VIEW CODE',
    privateBadge: 'PRIVATE REPO · TEAM DISCUSSION PENDING',
  },
  quests: [
    {
      id: 'project-snow',
      tier: 'main',
      title: 'Project Snow',
      badge: 'FLAGSHIP · GODOT 4.7',
      stack: ['Godot 4.7', 'GDScript', 'Aseprite CLI + Lua', '2D Normal Maps'],
      hook: 'Northern dark-fantasy 2D isometric Souls-like Action-RPG with Sekiro parry/counter combat and a custom Aseprite asset pipeline.',
      highlights: [
        'Scene-First 2:1 isometric world (480×270 / 320×180 live F2 toggle) with 16 inspector-editable @tool prefabs.',
        'Every sprite ships with a generated *_n.png normal map for dynamic PointLight2D relief.',
        'Perfect Dodge & 160 ms Parry open a 0.65 s zero-stamina dash counter; 2× HP Core & Focus Core resource economy.',
        'Automated Python + Aseprite CLI + Lua pipeline exports sheets, hand sockets JSON, and normal maps.'
      ],
      media: '/media/project-snow-gameplay.gif',
      mediaAlt: 'Project Snow isometric souls-like gameplay GIF',
      repoUrl: 'https://github.com/Msibragimov/project-snow',
    },
    {
      id: 'lorn',
      tier: 'main',
      title: 'Lorn',
      badge: 'PLAYABLE IN BROWSER · GODOT 4.6',
      stack: ['Godot 4.6', 'GDScript', 'Level Design', 'WebAssembly'],
      hook: '2D precision platformer crafted around a two-tier challenge curve: fair to clear, unforgiving to 100% (all 11 coins).',
      highlights: [
        'Two-tier risk-reward routing: casual players can finish the stage, while collecting all 11 coins demands tight jump arcs and nerve.',
        'Slime patrols (4× RayCast2D ledge/wall sensors) and moving platforms punish micro-mistakes and autopilot movement.',
        'Diegetic in-world pixel prompts ("Wait...", "<--leap of faith") create a "one-more-try" flow validated in friend playtests.',
        'Learning foundation from Brackeys\' Godot beginner tutorial; level architecture, coin routing, and difficulty tuning are original.'
      ],
      media: '/media/lorn-gameplay.gif',
      mediaAlt: 'Lorn 2D platformer gameplay GIF',
      repoUrl: 'https://github.com/Msibragimov/lorn',
      playUrl: '/play/lorn/',
    },
    {
      id: 'lorn-2',
      tier: 'main',
      title: 'Lorn 2 (Team Project)',
      badge: 'LEAD / GAME DIRECTOR · GODOT 4.6',
      stack: ['Godot 4.6', '3D-Pixel Shader', 'GDD (19 Docs)', 'Team Leadership'],
      hook: '3D-pixel dark-fantasy Souls-like featuring discrete 90° orthographic camera rotation and a 19-document modular production bible.',
      role: 'Lead / Game Director & Technical Architect (with co-author Muzaffar Husanov and a ~10-person student team).',
      highlights: [
        'Authored the 19-doc GDD & production suite: Combat State Machine, Posture/Parry spec, MVP Scope Lock, Risk Register, and 6-month roadmap.',
        'Designed the Core + Rings team structure so ~10 web-background contributors could ship isolated Godot subsystems safely.',
        'Built 3D-pixel edge-detection shader, player state machine, melee combo/dodge root motion, and enemy base architecture.'
      ],
      media: '/sprites/knight-prime-v2.png',
      mediaAlt: 'Knight Prime dark fantasy pixel artwork',
      note: 'Source repository is currently private pending team publication agreement.',
    },
    {
      id: 'sgm',
      tier: 'side',
      title: 'Social Gaming Messenger',
      badge: 'SOLO MVP · PRESIDENT TECH AWARD TRACK',
      stack: ['Expo React Native', 'NestJS', 'Socket.IO', 'Prisma', 'HTML5'],
      hook: 'Mobile messenger with party mini-games built directly inside the room: Play → Lobby → Chat → Game → Play Again.',
      highlights: [
        'Bridges game dev and full-stack: serves standalone HTML5 games (RPS, Snake Together, Drawing) inside React Native WebView.',
        'Real-time presence, lobby invites, and relayed in-game events over a JWT-authenticated Socket.IO NestJS gateway.',
        'Shared @sgm/shared npm workspace contract synchronizing catalog & types across API and mobile.'
      ],
      media: '/media/banner-sgm.png',
      mediaAlt: 'Social Gaming Messenger pixel banner',
      repoUrl: 'https://github.com/Msibragimov/social-gaming-messenger',
    },
    {
      id: 'amanat',
      tier: 'side',
      title: 'Amanat / SafeTrade',
      badge: 'PM & PRODUCT OWNER · 5-PERSON SCRUM',
      stack: ['FastAPI', 'React + TS', 'PostgreSQL', 'Redis', 'Docker'],
      hook: 'P2P escrow service fighting Instagram & Telegram social-commerce fraud across Central Asia.',
      role: 'Project Manager & Product Owner (+ code contributions) leading a 5-person cross-functional Agile team.',
      highlights: [
        'Designed double-entry escrow hold ledger & dynamic Trust-Tier warranty holds to prevent delayed account-recovery scams.',
        'Authored Project Charter, payout-hold specification, risk register, and sprint backlog on GitHub Projects.',
        'Real-time WebSocket deal room with evidence uploads, Telegram notifications, and arbiter dispute console.'
      ],
      media: '/media/banner-amanat.png',
      mediaAlt: 'Amanat P2P Escrow pixel banner',
      repoUrl: 'https://github.com/Msibragimov/amanat',
    },
    {
      id: 'parkingspaces',
      tier: 'archive',
      title: 'ParkingSpaces',
      badge: 'ARCHIVE · 2023',
      stack: ['Python', 'OpenCV', 'cvzone'],
      hook: 'Non-neural CCTV parking occupancy counter using adaptive thresholding, morphological dilation, and an interactive ROI picker.',
      media: '/media/parkingspaces.gif',
      mediaAlt: 'ParkingSpaces OpenCV adaptive threshold demo GIF',
      repoUrl: 'https://github.com/Msibragimov/ParkingSpaces',
    },
    {
      id: 'ecommerce',
      tier: 'archive',
      title: 'Django E-Commerce Store',
      badge: 'ARCHIVE · 2022',
      stack: ['Python', 'Django', 'PostgreSQL'],
      hook: 'Multi-app store with recursive product categories, AJAX cart, digital vs. physical shipping logic, and auth.',
      media: '/sprites/onigiri-64.png',
      mediaAlt: 'Django E-Commerce Store pixel icon',
      repoUrl: 'https://github.com/Msibragimov/ecommerce',
    },
  ],
  characterSection: {
    heading: 'CHARACTER SHEET',
    subtitle: 'Engineering craft grounded in economics, business communication, and four languages.',
    classLabel: 'CLASS',
    classValue: 'Game Developer (Godot 4)',
    subclassLabel: 'SUBCLASS',
    subclassValue: 'Full-Stack & Product Thinker',
    eduLabel: 'ACADEMY',
    eduValue: 'Niigata Sangyo University (Japan) · Economics & Management (2023–2027)',
    locLabel: 'BASE',
    locValue: 'Tashkent, Uzbekistan',
    passiveTitle: 'UNIQUE PASSIVE: CODE × ECONOMICS × JAPANESE',
    passiveText: 'Combining Godot gameplay engineering and Python/TypeScript backends with an economics degree from a Japanese university — translating business constraints, retention loops, and player psychology directly into clean architecture.',
    statsTitle: 'SKILL ATTRIBUTES',
    stats: [
      { name: 'Godot 4 / GDScript / Level Design', level: 90, detail: '2D Isometric, 3D-Pixel, @tool prefabs, combat state machines' },
      { name: 'Pixel Art & Tech Pipelines', level: 84, detail: 'Aseprite CLI + Lua, 2D normal maps, custom shaders' },
      { name: 'Backend & Full-Stack', level: 82, detail: 'Python (FastAPI, Django), TypeScript (NestJS, React, Expo), PostgreSQL' },
      { name: 'Product, Agile & GDD', level: 88, detail: 'Modular GDDs, Scrum PM/PO, risk registers, KPIs & client retention' },
    ],
    langTitle: 'LANGUAGES EQUIPPED',
    languages: [
      { name: 'Uzbek', level: 'Native (L1)', note: 'Official & local business' },
      { name: 'Russian', level: 'C2 (Mastery)', note: 'GDDs, pitches & negotiation' },
      { name: 'English', level: 'B2 (Upper-Int.)', note: 'Code, docs & international teams' },
      { name: 'Japanese · 日本語', level: 'B1 (Intermediate)', note: 'Niigata Sangyo Univ. & JP partners' },
    ],
    guildTitle: 'GUILD HISTORY (EXPERIENCE)',
    guilds: [
      {
        period: 'Aug 2024 — Jan 2025',
        org: 'MTS (Telecommunications & Digital Services)',
        role: 'Technical Support & Customer Communications Specialist',
        summary: 'Network/equipment triage to Level II engineering, escalated client retention negotiations, consistently exceeding QoS and FCR KPIs.'
      },
      {
        period: 'Apr 2023 — Oct 2023',
        org: 'Fun&Sun International',
        role: 'Information Systems & Client Relations Specialist',
        summary: 'Enterprise CRM data validation, partner onboarding negotiations, and formal client communication.'
      },
      {
        period: 'May 2021 — Jul 2021',
        org: 'Bobir Akilkhanov Tech Academy',
        role: 'Junior Software Engineer (Intern)',
        summary: 'Relational DB schema design, REST API integrations, refactoring, and stability monitoring.'
      },
    ],
  },
  armorySection: {
    heading: 'PIXEL ARMORY',
    subtitle: 'Original dark-fantasy character sprites and Project Snow\'s diffuse-to-normal lighting pipeline.',
    spritesTitle: 'ORIGINAL CHARACTER SPRITES',
    spritesNote: 'Hand-crafted pixel knights exploring silhouette, metallic shading, and dark-fantasy proportions.',
    sprites: [
      { name: 'Knight Prime v2', src: '/sprites/knight-prime-v2.png', caption: '128×128 · Site mascot & dark-fantasy lead' },
      { name: 'Knight Prime v1', src: '/sprites/knight-prime-v1.png', caption: '128×128 · Earlier armor silhouette pass' },
      { name: 'Silver Crest Knight', src: '/sprites/knight-silver.png', caption: '128×128 · High-contrast plate study' },
      { name: 'Armored Knight (Side)', src: '/sprites/knight-side.png', caption: '64×64 · Platformer scale test' },
    ],
    lightingTitle: 'PROJECT SNOW · DIFFUSE VS. 2D NORMAL MAP',
    lightingNote: 'Generated via tools/aseprite_pipeline.py so Godot PointLight2D illuminates armor edges and stone reliefs dynamically.',
    lightingToggleDiffuse: 'DIFFUSE',
    lightingToggleNormal: 'NORMAL MAP (*_n)',
    lightingHint: 'Click any sprite card or toggle above to inspect normal maps.',
    lightingPairs: [
      { name: 'Hero Warrior (48×48)', diffuse: '/sprites/snow-hero.png', normal: '/sprites/snow-hero_n.png', desc: 'Isometric player rig with hand-socket metadata' },
      { name: 'Ash Knight (64×64)', diffuse: '/sprites/snow-ash-knight.png', normal: '/sprites/snow-ash-knight_n.png', desc: 'Boss/elite enemy sprite + relief normals' },
      { name: 'Ash Brazier (48×36)', diffuse: '/sprites/snow-brazier.png', normal: '/sprites/snow-brazier_n.png', desc: 'Bonfire/checkpoint prop lit by PointLight2D' },
    ],
  },
  contactSection: {
    heading: 'SEND A RAVEN',
    subtitle: 'Open to Game Developer (Godot), Gameplay Engineer, and Junior Full-Stack / Product roles — remote or relocation (Japan-friendly).',
    emailLabel: 'EMAIL',
    telegramLabel: 'TELEGRAM',
    githubLabel: 'GITHUB',
    copyBtn: 'COPY',
    copiedBtn: 'COPIED!',
    footerNote: '© 2026 Muhammadsaid Ibragimov (Onigiri) · Built with Astro + TypeScript · Zero tracking, pure pixels.',
  },
  playPage: {
    pageTitle: 'Play Lorn — Browser Demo · Onigiri',
    heading: 'LORN — BROWSER ARCADE',
    subtitle: 'Godot 4.6 WebAssembly build · Moderate to finish, brutal to collect all 11 coins.',
    launchBtn: '▶ LAUNCH LORN IN BROWSER',
    loadingNote: 'Loads ~40 MB WebAssembly game only when you click Launch.',
    fullscreenBtn: 'FULLSCREEN',
    reloadBtn: 'RESTART',
    backBtn: '← BACK TO PORTFOLIO',
    repoBtn: 'GITHUB REPO',
    controlsTitle: 'CONTROLS',
    controls: [
      { keys: 'A / D  or  ← / →', action: 'Move left / right' },
      { keys: 'SPACE / W / ↑', action: 'Jump' },
      { keys: 'GOAL', action: 'Reach the end — or test your focus for 11/11 coins!' },
    ],
    designTitle: 'LEVEL DESIGN NOTE',
    designText: 'Every slime patrol and moving platform is tuned around likely micro-mistakes. Reaching the finish is approachable, but grabbing all 11 coins pushes you into leap-of-faith drops and narrow timings.',
  },
};

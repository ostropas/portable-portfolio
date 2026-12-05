// All site copy lives here so it can be edited without touching layout code.
// Facts come from the previous portfolio and CV. Keep it that way: no number
// goes on the site unless it is real.

import type { ImageMetadata } from "astro";

import twdCover from "../assets/projects/twd-aftermath.jpg";
import twd1 from "../assets/projects/twd-screen-1.jpg";
import twd2 from "../assets/projects/twd-screen-2.jpg";
import hvhCover from "../assets/projects/hvh.jpg";
import hvh1 from "../assets/projects/hvh-screen-1.jpg";
import hvh2 from "../assets/projects/hvh-screen-2.jpg";
import tmCover from "../assets/projects/tm.png";
import tm1 from "../assets/projects/tm-screen-1.jpg";
import tm2 from "../assets/projects/tm-screen-2.jpg";
import ssCover from "../assets/projects/ss.png";
import ss1 from "../assets/projects/ss-screen-1.jpg";
import ss2 from "../assets/projects/ss-screen-2.jpg";
import ttpCover from "../assets/projects/tiny-tea-paradise.jpg";
import ttp1 from "../assets/projects/ttp-screen-1.jpg";
import ttp2 from "../assets/projects/ttp-screen-2.jpg";

export const profile = {
  name: "Pavel Ostroukhov",
  role: "Senior Unity Developer",
  email: "pavel.ostroukhov@gmail.com",
  linkedin: "https://www.linkedin.com/in/pavel-ostroukhov-32722b190/",
  github: "https://github.com/ostropas",
  cv: "/Pavel_Ostroukhov_CV.pdf",
  description:
    "Pavel Ostroukhov, senior Unity developer. Eight years and 10+ shipped mobile games, from hyper-casual to a 10M-install action RPG. Architecture, live-ops and performance on Unity 6 and URP.",
};

export const hero = {
  kicker: ["Senior Unity Developer", "Unity 6 LTS · URP", "iOS & Android"],
  headline: ["Half the", "frame time.", "Same game."],
  intro:
    "I'm Pavel. I've spent eight years shipping mobile games, from hyper-casual to a ten-million-install action RPG. Most recently I cut frame time in half on The Walking Dead: Aftermath.",
};

export const readouts = [
  { value: "10M+", unit: "installs", note: "Heroes vs. Hordes, Google Play" },
  { value: "−50%", unit: "frame time", note: "TWD: Aftermath, iOS & Android", tone: "good" },
  { value: "−30%", unit: "crashes", note: "TWD: Aftermath" },
  { value: "−80%", unit: "load time", note: "Addressables resource system", tone: "good" },
  { value: "10+", unit: "games shipped", note: "since 2018" },
] as const;

export type Media = { src: ImageMetadata; alt: string; position?: string };

export type Game = {
  slug: string;
  title: string;
  studio: string;
  genre: string;
  engine: string;
  platforms: string;
  installs?: string;
  role: string;
  body: string[];
  media: Media[];
  video?: string;
  stores?: { label: string; href: string }[];
  caseStudy?: { label: string; href: string };
};

export const games: Game[] = [
  {
    slug: "twd-aftermath",
    title: "The Walking Dead: Aftermath",
    studio: "Swift Games GmbH",
    genre: "Top-down action roguelite RPG",
    engine: "Unity 6 LTS · URP",
    platforms: "iOS & Android",
    installs: "1M+",
    role: "Senior Unity Developer",
    body: [
      "I helped take this game from an internal template to a production codebase: multi-context Zenject DI, async Addressables, and data-driven weapons, enemy AI and skills.",
      "Then I worked on performance. Device tiering, spatial grids in place of physics colliders, custom vertex-lit shaders and allocation-free hot paths cut frame time in half on iOS and Android. Stability work brought crashes down by 30%.",
    ],
    media: [
      { src: twdCover, alt: "The Walking Dead: Aftermath key art", position: "62% 40%" },
      { src: twd1, alt: "The Walking Dead: Aftermath gameplay screenshot" },
      { src: twd2, alt: "The Walking Dead: Aftermath gameplay screenshot" },
    ],
    video: "https://www.youtube.com/watch?v=zynpuWKCGic&t=1430s",
    stores: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.ares.twd" },
      { label: "App Store", href: "https://apps.apple.com/us/app/the-walking-dead-aftermath/id6751237805" },
    ],
    caseStudy: { label: "Case study: halving frame time", href: "/work/twd-frame-time/" },
  },
  {
    slug: "heroes-vs-hordes",
    title: "Heroes vs. Hordes: Survival RPG",
    studio: "Swift Games GmbH",
    genre: "Roguelite survival action RPG",
    engine: "Unity",
    platforms: "iOS & Android",
    installs: "10M+",
    role: "Senior Unity Developer",
    body: [
      "A live roguelite with more than ten million installs on Google Play. I work on the top-down combat and the meta layer around it: gear sets, auto-equip and power score, built on Zenject and UniRx.",
      "I also look after the production integrations (Firebase Auth, Firestore, Realtime Database and Remote Config, IAP and ad SDKs, I2 Localization), the unit tests and the CodeMagic release pipeline.",
    ],
    media: [
      { src: hvhCover, alt: "Heroes vs. Hordes key art" },
      { src: hvh1, alt: "Heroes vs. Hordes gameplay screenshot" },
      { src: hvh2, alt: "Heroes vs. Hordes gameplay screenshot" },
    ],
    video: "https://www.youtube.com/watch?v=BhpuIwWfWyU",
    stores: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.swiftgames.survival" },
      { label: "App Store", href: "https://apps.apple.com/us/app/heroes-vs-hordes-roguelike-rpg/id1608898173" },
    ],
  },
  {
    slug: "tropicmania",
    title: "Tropicmania: Match-3 Adventure",
    studio: "Puzzle Point Ltd",
    genre: "Live-ops match-3",
    engine: "Unity",
    platforms: "iOS & Android",
    installs: "1M+",
    role: "Senior Unity Developer",
    body: [
      "A live-ops match-3 with Choice-3 meta progression, seasonal events and social features. I built the in-game events with uGUI, UniTask and DoTween, and they lifted retention by 2–4%.",
      "I also wrote the Addressables-based resource system that cut loading time by 80%, set up GitLab CI/CD so QA always had a fresh build, and integrated IronSource, Helpshift and Firebase.",
    ],
    media: [
      { src: tmCover, alt: "Tropicmania key art" },
      { src: tm1, alt: "Tropicmania gameplay screenshot" },
      { src: tm2, alt: "Tropicmania gameplay screenshot" },
    ],
    video: "https://www.youtube.com/watch?v=r7G95Bu1Kiw",
    stores: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.PuzzlePoint.Tropicmania" },
      { label: "App Store", href: "https://apps.apple.com/us/app/tropicmania-match-decorate/id1617254104" },
    ],
  },
  {
    slug: "sunset-secrets",
    title: "Sunset Secrets",
    studio: "Puzzle Point Ltd",
    genre: "Match-3 with isometric meta",
    engine: "Unity",
    platforms: "Mobile",
    role: "Senior Unity Developer",
    body: [
      "A story-driven match-3 with an isometric meta world. I built the meta and location progression with DoTween, Zenject and Spine.",
      "Then I built the workflow around it and trained the tech designers, so new locations went from code tasks to designer tasks and shipped three times faster. It runs on the same Addressables resource system as Tropicmania.",
    ],
    media: [
      { src: ssCover, alt: "Sunset Secrets key art" },
      { src: ss1, alt: "Sunset Secrets screenshot" },
      { src: ss2, alt: "Sunset Secrets screenshot" },
    ],
    video: "https://www.youtube.com/watch?v=HceBiBUA_e0",
  },
  {
    slug: "tiny-tea-paradise",
    title: "Tiny Tea Paradise",
    studio: "Morkwa",
    genre: "Isometric farm with social play",
    engine: "Unity",
    platforms: "Mobile",
    role: "Unity Developer",
    body: [
      "An isometric farm game with a story, collection mechanics and social play, built from scratch to release.",
      "I wrote the co-op network system that let players work together, which raised retention by 10%, and gave game designers JSON and Unity Editor tooling so they could configure game data without a programmer.",
    ],
    media: [
      { src: ttpCover, alt: "Tiny Tea Paradise key art" },
      { src: ttp1, alt: "Tiny Tea Paradise screenshot" },
      { src: ttp2, alt: "Tiny Tea Paradise screenshot" },
    ],
    video: "https://www.youtube.com/watch?v=aJM4qq_IxiI",
  },
];

export const about = [
  "I've shipped hyper-casual games for Azur Games and Voodoo, farm and match-3 games with live events, and now mid-core action RPGs.",
  "What I care about is the part players never see: a codebase a team can keep growing, systems designers can configure without waiting for me, and frame times that hold up across the whole device range. I'm looking for a strong mobile studio where I can own that side of the game.",
];

export const stack = [
  {
    track: "Architecture",
    items: ["Unity 6 LTS", "C#", "MVP", "Zenject", "UniRx", "UniTask", "Odin Inspector", "Unit testing"],
  },
  {
    track: "Rendering & performance",
    items: ["URP", "Custom shaders", "GPU batching", "Device tiering", "Object pooling", "Addressables"],
  },
  {
    track: "Gameplay & UI",
    items: ["uGUI", "DoTween", "Spine", "Cinemachine", "I2 Localization"],
  },
  {
    track: "Live-ops & SDKs",
    items: ["Firebase", "AppLovin MAX", "Unity IAP", "Adjust", "IronSource", "Helpshift"],
  },
  {
    track: "Delivery",
    items: ["Codemagic", "GitLab CI/CD", "Git", "iOS & Android"],
  },
];

export const history = [
  {
    company: "Swift Games GmbH",
    role: "Senior Unity Developer",
    from: "Jan 2025",
    to: "now",
    points: [
      "I joined to help scale two live top-down action games, The Walking Dead: Aftermath and Heroes vs. Hordes, on Unity 6 LTS and URP with a modular MVP architecture.",
      "Moved the codebase from an internal template to production: refactored legacy modules and moved UI panels and view factories to async Addressables loading inside multi-context Zenject DI.",
      "Built data-driven weapons, projectiles, status effects, enemy AI and character skills. Crashes went down by 30%.",
      "Cut frame time by 50% on iOS and Android with three-tier GPU and RAM device scaling and dynamic render scale, spatial grids instead of physics colliders, batched meshes and vertex-lit shaders instead of heavy URP shadows and terrain, and no GC allocations on hot paths.",
      "Maintain the meta systems (gear-set bonuses, auto-equip, power score) and the Firebase, IAP, ad, attribution and localization integrations.",
      "Wrote unit tests for combat, status effects and meta, and sped up the CodeMagic release pipeline, including the move to a Mac mini M4 and faster build gating.",
    ],
  },
  {
    company: "Puzzle Point Ltd",
    role: "Senior Unity Developer",
    from: "Nov 2020",
    to: "Dec 2024",
    points: [
      "Wrote a resource system on Addressables that cut loading time by 80%.",
      "Set up GitLab CI/CD so the QA team got builds automatically.",
      "Built in-game events with uGUI, UniTask and DoTween, lifting retention by 2–4%.",
      "Built meta progression with DoTween, Zenject and Spine, and trained tech designers to build new locations themselves, three times faster.",
      "Integrated IronSource, Helpshift and Firebase.",
    ],
  },
  {
    company: "Morkwa",
    role: "Unity Developer",
    from: "Nov 2018",
    to: "Nov 2020",
    points: [
      "Made hyper-casual games with publishers including Azur Games and Voodoo, and took four projects from scratch to release.",
      "Built a network system for a farm game that let players collaborate, raising retention by 10%.",
      "Trained game designers to configure games through JSON files and the Unity Editor.",
    ],
  },
];

export const sideProjects = [
  {
    title: "Graphics Engine",
    body: "A small graphics engine with lights and shadows in 3D space.",
    tech: "C++ · DirectX",
    href: "https://github.com/ostropas/GraphicsEngine",
  },
  {
    title: "Rushing Balls",
    body: "An Arkanoid-style hyper-casual game for mobile.",
    tech: "Unity · C#",
    href: "https://github.com/ostropas/RushingBalls",
  },
];

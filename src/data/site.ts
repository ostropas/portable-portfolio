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
    "Pavel Ostroukhov, senior Unity developer. Eight years and 10+ shipped mobile games: hyper-casual, farm, match-3 and mid-core action RPGs.",
};

export const hero = {
  statement:
    "I build mobile games. Eight years, more than ten shipped titles, from hyper-casual to a mid-core action RPG with over ten million installs.",
  facts: [
    { value: "10+", label: "games shipped" },
    { value: "4", label: "genres" },
    { value: "8", label: "years in Unity" },
    { value: "10M+", label: "installs on one title" },
  ],
};

/** Colours sampled from each game's key art. Used for its chapter and page. */
export type Theme = { bg: string; ink: string; accent: string };

export type Media = { src: ImageMetadata; alt: string; position?: string };

export type System = {
  title: string;
  body: string;
  metric?: { value: string; label: string };
};

export type Game = {
  slug: string;
  title: string;
  shortTitle: string;
  studio: string;
  genre: string;
  engine: string;
  platforms: string;
  installs?: string;
  role: string;
  pitch: string;
  systems: System[];
  theme: Theme;
  cover: Media;
  shots: Media[];
  video?: string;
  stores?: { label: string; href: string }[];
};

export const games: Game[] = [
  {
    slug: "twd-aftermath",
    title: "The Walking Dead: Aftermath",
    shortTitle: "TWD: Aftermath",
    studio: "Swift Games GmbH",
    genre: "Top-down action roguelite RPG",
    engine: "Unity 6 LTS · URP",
    platforms: "iOS & Android",
    installs: "1M+",
    role: "Senior Unity Developer",
    pitch:
      "A top-down action roguelite set in The Walking Dead universe. I joined in 2025 to help take it from an internal template to a live game.",
    systems: [
      {
        title: "Production architecture",
        body: "Took the codebase from an internal template to production: refactored legacy modules and moved UI panels and view factories to async Addressables loading inside multi-context Zenject DI.",
      },
      {
        title: "Combat systems",
        body: "Data-driven weapons, projectiles, status effects, enemy AI and character skills and ultimates, plus the stability work around them.",
        metric: { value: "−30%", label: "crashes" },
      },
      {
        title: "Performance",
        body: "Three device tiers by GPU and RAM with dynamic render scale, spatial grids instead of physics colliders, vertex-lit shaders and allocation-free hot paths.",
        metric: { value: "−50%", label: "frame time" },
      },
    ],
    theme: { bg: "#17110e", ink: "#f1e8de", accent: "#ec4a2d" },
    cover: { src: twdCover, alt: "The Walking Dead: Aftermath key art", position: "62% 40%" },
    shots: [
      { src: twd1, alt: "The Walking Dead: Aftermath gameplay" },
      { src: twd2, alt: "The Walking Dead: Aftermath gameplay" },
    ],
    video: "https://www.youtube.com/watch?v=zynpuWKCGic&t=1430s",
    stores: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.ares.twd" },
      { label: "App Store", href: "https://apps.apple.com/us/app/the-walking-dead-aftermath/id6751237805" },
    ],
  },
  {
    slug: "heroes-vs-hordes",
    title: "Heroes vs. Hordes: Survival RPG",
    shortTitle: "Heroes vs. Hordes",
    studio: "Swift Games GmbH",
    genre: "Roguelite survival action RPG",
    engine: "Unity",
    platforms: "iOS & Android",
    installs: "10M+",
    role: "Senior Unity Developer",
    pitch:
      "A roguelite survival RPG: a hero against waves of enemies, with a gear meta behind every run. More than ten million installs on Google Play.",
    systems: [
      {
        title: "Combat and meta",
        body: "Live top-down combat and the meta layer around it: gear-set bonuses, auto-equip logic and power score, built on Zenject and UniRx.",
      },
      {
        title: "Live-ops integrations",
        body: "Firebase Auth, Firestore, Realtime Database, Remote Config and Crashlytics, IAP, ad and attribution SDKs, and I2 Localization.",
      },
      {
        title: "Tests and releases",
        body: "Unit tests around combat, status effects and meta, and a faster CodeMagic release pipeline, including the move to a Mac mini M4 and faster build gating.",
      },
    ],
    theme: { bg: "#0d1730", ink: "#eaf0ff", accent: "#b38cff" },
    cover: { src: hvhCover, alt: "Heroes vs. Hordes key art" },
    shots: [
      { src: hvh1, alt: "Heroes vs. Hordes gameplay" },
      { src: hvh2, alt: "Heroes vs. Hordes gameplay" },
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
    shortTitle: "Tropicmania",
    studio: "Puzzle Point Ltd",
    genre: "Live-ops match-3",
    engine: "Unity",
    platforms: "iOS & Android",
    installs: "1M+",
    role: "Senior Unity Developer",
    pitch:
      "A live-ops match-3 set on tropical islands, with Choice-3 meta progression, seasonal events and social features.",
    systems: [
      {
        title: "Live events",
        body: "The in-game events that keep players coming back, built with uGUI, UniTask and DoTween. D30 retention doubled from 2% to 4%.",
        metric: { value: "2×", label: "D30 retention" },
      },
      {
        title: "Resource system",
        body: "An Addressables-based resource system that changed how the game loads its content.",
        metric: { value: "−80%", label: "loading time" },
      },
      {
        title: "Pipeline and SDKs",
        body: "GitLab CI/CD so QA always had a fresh build, plus the IronSource, Helpshift and Firebase integrations.",
      },
    ],
    theme: { bg: "#052f3a", ink: "#effaf8", accent: "#ffd23c" },
    cover: { src: tmCover, alt: "Tropicmania key art" },
    shots: [
      { src: tm1, alt: "Tropicmania gameplay" },
      { src: tm2, alt: "Tropicmania gameplay" },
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
    shortTitle: "Sunset Secrets",
    studio: "Puzzle Point Ltd",
    genre: "Match-3 with isometric meta",
    engine: "Unity",
    platforms: "Mobile",
    role: "Senior Unity Developer",
    pitch: "A match-3 with an isometric meta world, a deep story and strong narrative design.",
    systems: [
      {
        title: "Isometric meta",
        body: "The meta and location progression players move through between puzzles, built with DoTween, Zenject and Spine.",
      },
      {
        title: "Designer workflow",
        body: "I built the workflow and trained the tech designers so new locations became their job, not a programmer's.",
        metric: { value: "3×", label: "faster locations" },
      },
      {
        title: "Shared tech",
        body: "Runs on the same Addressables resource system and GitLab CI/CD pipeline as Tropicmania.",
      },
    ],
    theme: { bg: "#1c1130", ink: "#f6ecff", accent: "#ff7059" },
    cover: { src: ssCover, alt: "Sunset Secrets key art" },
    shots: [
      { src: ss1, alt: "Sunset Secrets screenshot" },
      { src: ss2, alt: "Sunset Secrets screenshot" },
    ],
    video: "https://www.youtube.com/watch?v=HceBiBUA_e0",
  },
  {
    slug: "tiny-tea-paradise",
    title: "Tiny Tea Paradise",
    shortTitle: "Tiny Tea Paradise",
    studio: "Morkwa",
    genre: "Isometric farm with social play",
    engine: "Unity",
    platforms: "Mobile",
    role: "Unity Developer",
    pitch: "An isometric farm game with a story, collection mechanics and social play. I built it from scratch to release.",
    systems: [
      {
        title: "From scratch",
        body: "Built the game in Unity from an empty project all the way to release.",
      },
      {
        title: "Co-op network",
        body: "A network system that let players collaborate with each other.",
        metric: { value: "+10 pp", label: "D1 retention" },
      },
      {
        title: "Designer tooling",
        body: "JSON and Unity Editor tooling so game designers could configure game data without a programmer.",
      },
    ],
    theme: { bg: "#0f2a1f", ink: "#eefbf1", accent: "#ffa53a" },
    cover: { src: ttpCover, alt: "Tiny Tea Paradise key art" },
    shots: [
      { src: ttp1, alt: "Tiny Tea Paradise screenshot" },
      { src: ttp2, alt: "Tiny Tea Paradise screenshot" },
    ],
    video: "https://www.youtube.com/watch?v=aJM4qq_IxiI",
  },
];

// TODO(pavel): add the names (and icons if you have them) of the hyper-casual
// games so this block can list them instead of describing them.
export const moreGames = {
  title: "Hyper-casual, 2018–2020",
  body: "Before Tiny Tea Paradise I made hyper-casual games at Morkwa with publishers including Azur Games and Voodoo, and took four projects from scratch to release.",
};

export const about = [
  "I like the whole range of mobile games: fast hyper-casual prototypes, cosy farm and match-3 games that live on events, and mid-core action RPGs with deep combat and meta.",
  "On every project my job is the same: build the systems the game needs, keep the codebase in a state a team can grow, give designers tools so they don't wait on me, and make sure it runs well on the phones players actually have. I'm looking for a strong mobile studio where I can own that side of a game.",
];

export const stack = [
  {
    track: "Architecture",
    items: ["Unity 6 LTS", "C#", "MVP", "Zenject", "UniRx", "UniTask", "Odin Inspector", "Unit testing"],
  },
  {
    track: "Gameplay & UI",
    items: ["uGUI", "DoTween", "Spine", "Cinemachine", "I2 Localization"],
  },
  {
    track: "Rendering & performance",
    items: ["URP", "Custom shaders", "GPU batching", "Device tiering", "Object pooling", "Addressables"],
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
    games: ["twd-aftermath", "heroes-vs-hordes"],
    points: [
      "Scaling two live top-down action games, The Walking Dead: Aftermath and Heroes vs. Hordes, on Unity 6 LTS and URP with a modular MVP architecture.",
      "Moved the codebase from an internal template to production, with UI panels and view factories on async Addressables loading inside multi-context Zenject DI.",
      "Built data-driven weapons, projectiles, status effects, enemy AI and character skills. Crashes went down by 30%.",
      "Cut frame time by 50% on iOS and Android with device tiering, spatial grids, batched meshes, vertex-lit shaders and allocation-free hot paths.",
      "Maintain the meta systems and the Firebase, IAP, ad, attribution and localization integrations, plus unit tests and the CodeMagic release pipeline.",
    ],
  },
  {
    company: "Puzzle Point Ltd",
    role: "Senior Unity Developer",
    from: "Nov 2020",
    to: "Dec 2024",
    games: ["tropicmania", "sunset-secrets"],
    points: [
      "Wrote a resource system on Addressables that cut loading time by 80%.",
      "Set up GitLab CI/CD so the QA team got builds automatically.",
      "Built in-game events with uGUI, UniTask and DoTween, doubling D30 retention from 2% to 4%.",
      "Built meta progression with DoTween, Zenject and Spine, and trained tech designers to build new locations themselves, three times faster.",
      "Integrated IronSource, Helpshift and Firebase.",
    ],
  },
  {
    company: "Morkwa",
    role: "Unity Developer",
    from: "Nov 2018",
    to: "Nov 2020",
    games: ["tiny-tea-paradise"],
    points: [
      "Made hyper-casual games with publishers including Azur Games and Voodoo, and took four projects from scratch to release.",
      "Built a co-op network system for Tiny Tea Paradise that let players collaborate, raising D1 retention by 10 percentage points.",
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

export const paper: Theme = { bg: "#f1ece2", ink: "#16130f", accent: "#d2412a" };
export const night: Theme = { bg: "#121110", ink: "#f1ece2", accent: "#ffb547" };

export const themeStyle = (t: Theme) => `--bg:${t.bg};--ink:${t.ink};--accent:${t.accent};`;

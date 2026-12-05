// In-browser CV. Text matches public/Pavel_Ostroukhov_CV.pdf; keep the two in sync.
// **double asterisks** mark highlighted words (rendered as <strong>).
// The phone number is deliberately left out of the HTML (it stays in the PDF)
// so scrapers can't harvest it from the page.

export const cv = {
  name: "Pavel Ostroukhov",
  title: "Senior Unity Developer",
  location: "Berlin, Germany",

  summary:
    "Senior Unity Developer with 8 years of experience shipping 10+ mobile games (worldwide releases and soft launches, including titles with **1M+** and **10M+ downloads**) across hyper-casual (with **Voodoo** and **Azur Games**), farm, match-3, and mid-core action genres. Strong expertise in **Unity 6 LTS**, **URP** (iOS & Android), modular **MVP** architecture (**Zenject**, **UniRx**), gameplay and meta systems, **game feel / UI / VFX polish**, and deep **runtime & memory performance optimization**. Experienced across the full production lifecycle, from prototypes to live-ops scaling, custom analytics/backend integrations, CI/CD automation, and **AI-assisted development workflows**.",

  experience: [
    {
      company: "Swift Games GmbH",
      place: "Berlin, Germany",
      role: "Senior Unity Developer",
      dates: "01/2025 – Present",
      intro:
        "Developing and scaling live mid-core top-down action-roguelite titles, **The Walking Dead: Aftermath** (1M+ downloads) and **Heroes vs. Hordes: Survival RPG** (10M+ downloads), built on **Unity 6 LTS** and **URP** (iOS & Android) using a modular **MVP** architecture with **Zenject (DI)** and **UniRx**.",
      points: [
        {
          lead: "Architecture & Bootstrap",
          text: "Transitioned the codebase from an internal template to production, refactoring legacy modules and migrating UI panels and view factories to async **Addressables** loading within multi-context **Zenject DI**.",
        },
        {
          lead: "Gameplay, Combat & Game Feel",
          text: "Engineered data-driven weapons, projectiles, status effects, enemy AI, and character skills/ultimates, delivering combat polish (camera shake, hit-stop/time-scale feedback, per-ultimate color grading, and capped/pooled particle VFX).",
        },
        {
          lead: "Rendering & Runtime Performance",
          text: "Cut frame time by **50%** across iOS and Android by implementing 3-tier GPU/RAM device scaling with dynamic render scale, replacing physics colliders and heavy URP shadows/terrain with spatial grids, batched meshes, and custom **HLSL** vertex-lit shaders, and eliminating hot-path GC allocations.",
        },
        {
          lead: "Memory, Stability & Load Optimization",
          text: "Reduced overall crash rate by **30%** through gameplay memory optimization, cut cold-boot and arena load times by **~20%** by disabling redundant local **Addressables** CRC checks, switched music to streaming (saving **6–18 MB RAM** per track), and added async prewarming for VFX and projectile pools.",
        },
        {
          lead: "Meta Progression & Live-Ops",
          text: "Built and maintained meta systems (gear-set bonuses, auto-equip logic, power-score calculations) alongside production integrations (**Firebase** Auth/Firestore/RTDB/Remote Config/Crashlytics, **IAP/Ad SDKs**, **I2 Localization**).",
        },
        {
          lead: "Testing, CI/CD & AI Workflows",
          text: "Expanded automated unit test coverage for combat and meta logic, optimized **CodeMagic CI/CD** release pipelines (Mac mini M4 migration and pre-clone build gating), and built **AI-assisted development pipelines** combining agent-driven code generation with human-in-the-loop and automated AI code review.",
        },
      ],
    },
    {
      company: "Puzzle Point Ltd",
      place: "Moscow, Russia",
      role: "Senior Unity Developer",
      dates: "11/2020 – 12/2024",
      intro:
        "Developed live-ops casual match-3 titles with rich meta-progression: **Tropicmania: Match-3 Adventure** (1M+ downloads) and **Sunset Secrets** (isometric narrative meta).",
      points: [
        {
          lead: "Architecture & DI Migration",
          text: "Led migration of the codebase to a Dependency Injection architecture using **Zenject**, improving modularity and long-term maintainability.",
        },
        {
          lead: "Live-Ops & Meta Progression",
          text: "Implemented live-ops game events and polished UI interactions using **uGUI**, **UniTask**, and **DOTween**, **doubling D30 retention from 2% to 4%**; developed isometric meta-progression with **Spine** and trained technical designers on location tooling, accelerating new location production by **3x**.",
        },
        {
          lead: "Resource Management",
          text: "Designed and built a new **Addressables**-based resource management system, improving loading times by **80%**.",
        },
        {
          lead: "Backend & Custom Analytics",
          text: "Contributed to backend features using **Java** and **PostgreSQL**, and helped build a custom analytics pipeline with on-device **SQLite** storage syncing to a **Java + ClickHouse** server.",
        },
        {
          lead: "CI/CD & SDK Integrations",
          text: "Set up **GitLab CI/CD** pipelines to automate build delivery to QA and integrated third-party SDKs (**ironSource**, **Helpshift**, **Firebase**).",
        },
      ],
    },
    {
      company: "Morkwa",
      place: "Volgograd, Russia",
      role: "Unity Developer",
      dates: "11/2018 – 11/2020",
      intro:
        "Developed hyper-casual mobile titles in collaboration with publishers including **Voodoo** and **Azur Games**, as well as the isometric social farm game **Tiny Tea Paradise**.",
      points: [
        {
          text: "Built and shipped **4** mobile projects from scratch to App Store and Google Play release (plus additional soft-launch titles).",
        },
        {
          text: "Engineered a networked co-op system for **Tiny Tea Paradise** using **WebSockets**, **Node.js**, and **PostgreSQL**, enabling player-to-player collaboration and **boosting D1 retention by +10 percentage points**.",
        },
        {
          text: "Enabled game designers to configure gameplay balance and content via JSON configs and custom Unity Editor tooling.",
        },
      ],
    },
  ] as { company: string; place: string; role: string; dates: string; intro: string; points: { lead?: string; text: string }[] }[],

  skills: [
    {
      group: "Core & Architecture",
      items: "Unity (Unity 6 LTS), C#, IL2CPP, MVP, Zenject (DI), UniRx, UniTask, Odin Inspector, Unit Testing",
    },
    {
      group: "Rendering, UI & Game Feel",
      items: "URP, HLSL Shaders, uGUI, DOTween, Spine, Cinemachine, Particle Systems / VFX Pooling, Camera & Hit Feedback",
    },
    {
      group: "Performance & Profiling",
      items: "Unity Profiler, Frame Debugger, CPU/GPU/Memory Optimization, GPU Batching, Object Pooling, Spatial Grids, Addressables",
    },
    {
      group: "Mobile, LiveOps & CI/CD",
      items: "iOS, Android, Firebase (Auth, Firestore, RTDB, Remote Config, Crashlytics), AppLovin MAX, ironSource, Unity IAP, Adjust, Helpshift, I2 Localization, Git, GitLab CI, CodeMagic, AI-Assisted Workflows & Custom Agents",
    },
    {
      group: "Backend & Data",
      items: "Java, Node.js, PostgreSQL, SQLite, ClickHouse, WebSockets",
    },
  ],

  education: [
    { school: "Volgograd State Technical University", degree: "Master's Degree, Computer Science", when: "08/2021" },
    { school: "Volgograd State Technical University", degree: "Bachelor's Degree, Computer Science", when: "08/2019" },
    { school: "Volgograd State Technical University", degree: "Bachelor's Degree, Management", when: "08/2019" },
  ],

  certifications: [
    { name: "IELTS 7.0", when: "05/2024" },
    { name: "Zertifikat Deutsch / telc Deutsch B1", when: "11/2026" },
  ],

  languages: [
    { name: "Russian", level: "Native" },
    { name: "English", level: "Advanced (C1)" },
    { name: "German", level: "Intermediate (B1)" },
  ],
};

/** Escape HTML, then turn **x** into <strong>x</strong>. */
export function rich(s: string): string {
  const esc = s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

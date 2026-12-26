import { assets } from "../assets/assets.js";

export const projects = [
  {
    name: "Multiplayer Backend Platform",
    description:
      "A backend for multiplayer games, split into six Go services. Handles accounts, friends, parties, chat, skill-based matchmaking and match results.",
    image: assets.multiplayer_backend,
    techStack: [
      "Go",
      "gRPC",
      "WebSocket",
      "PostgreSQL",
      "Valkey",
      "SQS",
      "Docker",
    ],
    github: "https://github.com/sahbadal/multiplayer-backend-platform",
  },
  {
    name: "OneNet Multiplayer SDK",
    description:
      "One multiplayer API for Unity. Write the game once and run it on Photon Fusion 2, Netcode for GameObjects or fully offline. Includes sessions, synced variables, events, voice and a UI kit.",
    image: assets.onenet,
    techStack: ["C#", "Unity", "Photon Fusion 2", "Photon Voice", "Netcode"],
    github: "https://github.com/sahbadal/onenet-multiplayer-sdk",
  },
  {
    name: "packmyrepo",
    description:
      "A command-line tool that packs a whole codebase into one file for AI chats and applies the answer back to your code. Hides secrets, shows every change first and can undo it.",
    image: assets.packmyrepo,
    techStack: ["Go", "CLI", "npm", "GitHub Actions"],
    github: "https://github.com/sahbadal/packmyrepo",
    demo: "https://www.npmjs.com/package/packmyrepo",
  },
  {
    name: "Meta VR Leaderboard Server",
    description:
      "Backend for Meta Quest games with Meta login, score submission and live rankings. Uses rotating refresh tokens and rate limits.",
    image: assets.leaderboard,
    techStack: ["Go", "Chi", "PostgreSQL", "Valkey", "PASETO", "Docker", "Nginx"],
    github: "https://github.com/sahbadal/meta-leaderboard-server",
  },
  {
    name: "Game Audio Generator",
    description:
      "A local studio for making game audio with open-source AI models. Generate sound effects and voice lines, listen to each take and approve the best one.",
    image: assets.audio_generator,
    techStack: ["Python", "Gradio", "Stable Audio Open", "Parler-TTS", "Chatterbox"],
    github: "https://github.com/sahbadal/game-audio-generator",
  },
  {
    name: "Quantum Arcadia Website",
    description:
      "The official website of Quantum Arcadia, with pages for games, news, careers and press.",
    image: assets.quantum_arcadia,
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    demo: "https://www.quantumarcadia.com",
  },
];

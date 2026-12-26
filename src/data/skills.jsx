import { FaServer } from "react-icons/fa";
import {
  SiDocker,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGo,
  SiJavascript,
  SiLinux,
  SiNextdotjs,
  SiNginx,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiUnity,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

export const skills = {
  languages: [
    { name: "Golang", icon: <SiGo color="#00ADD8" size={24} /> },
    { name: "C#", icon: <TbBrandCSharp color="#68217A" size={24} /> },
    { name: "TypeScript", icon: <SiTypescript color="#3178c6" size={24} /> },
    { name: "JavaScript", icon: <SiJavascript color="#f7df1e" size={24} /> },
  ],

  frameworks: [
    { name: "Go Chi", icon: <SiGo color="#00ADD8" size={24} /> },
    { name: "gRPC", icon: <FaServer color="#244c5a" size={24} /> },
    { name: "Unity", icon: <SiUnity color="#000000" size={24} /> },
    { name: "Photon Fusion", icon: <FaServer color="#004480" size={24} /> },
    { name: "Next.js", icon: <SiNextdotjs color="#000000" size={24} /> },
    { name: "React", icon: <SiReact color="#61dafb" size={24} /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss color="#38bdf8" size={24} /> },
  ],

  databases: [
    { name: "PostgreSQL", icon: <SiPostgresql color="#336791" size={24} /> },
    { name: "Redis / Valkey", icon: <SiRedis color="#DC382D" size={24} /> },
  ],

  tools: [
    { name: "Docker", icon: <SiDocker color="#0db7ed" size={24} /> },
    { name: "Git", icon: <SiGit color="#f05032" size={24} /> },
    { name: "GitHub", icon: <SiGithub color="#181717" size={24} /> },
    { name: "GitHub Actions", icon: <SiGithubactions color="#2088FF" size={24} /> },
    { name: "Linux", icon: <SiLinux color="#FCC624" size={24} /> },
    { name: "Nginx", icon: <SiNginx color="#009639" size={24} /> },
    { name: "Postman", icon: <SiPostman color="#FF6C37" size={24} /> },
  ],
};

import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: readonly SkillGroup[] = [
  {
    name: "Frontend",
    skills: ["React", "Next.js", "React Native", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  { name: "Backend", skills: ["Node.js", "Express", "REST APIs", "Flask", "FastAPI"] },
  {
    name: "AI / ML",
    skills: ["Python", "TensorFlow", "PyTorch", "YOLO", "ResNet", "Computer Vision"],
  },
  { name: "Data & cloud", skills: ["MongoDB", "MySQL", "AWS EC2", "AWS S3", "Cloudflare"] },
  { name: "Tools", skills: ["Git", "GitHub", "Docker", "Postman", "Android Studio", "VS Code"] },
];

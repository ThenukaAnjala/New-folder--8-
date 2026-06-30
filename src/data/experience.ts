import type { Experience } from "@/types/portfolio";

export const experiences: readonly Experience[] = [
  {
    company: "ZINLOFT (Pvt) Ltd",
    role: "Associate Software Engineer",
    period: "Oct 2025 — Apr 2026",
    description:
      "Developed and optimized a React Native e-commerce application while supporting its cloud delivery path.",
    highlights: [
      "Improved app rendering from 42 FPS to 60 FPS and reduced frozen frames from 4% to below 1%.",
      "Reduced home load time from 4.2s to 1.8s and product loading from 1.5s to 650ms.",
      "Improved search response from 1.2s to 450ms and crash-free sessions from 98.7% to 99.6%.",
      "Built reusable TypeScript components, hooks, and context; tested across physical devices.",
      "Supported AWS EC2, S3, and Cloudflare configuration for application delivery.",
    ],
  },
  {
    company: "Vfamily Global",
    role: "Software Engineer Intern",
    period: "Apr 2024 — Nov 2024",
    description:
      "Contributed to responsive web interfaces and backend services for a courier-management related system.",
    highlights: [
      "Implemented responsive web features with attention to practical, everyday workflows.",
      "Worked with Node.js and REST APIs to connect front-end experiences with application services.",
    ],
  },
];

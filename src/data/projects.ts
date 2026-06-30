import type { Project } from "@/types/portfolio";

export const projects: readonly Project[] = [
  {
    id: "slpece",
    title: "SLPECE",
    summary: "An AI-assisted learning platform designed for children aged 4–8.",
    role: "Mobile & AI application developer",
    technologies: ["React Native", "Node.js", "Flask", "ResNet-50", "TensorFlow"],
    challenge:
      "Make early learning feel playful while turning free-form input into useful feedback.",
    solution:
      "Connected a mobile experience to focused microservices for drawing, counting, stories, and animal recognition.",
    result: "Animal recognition reached approximately 83% model accuracy during evaluation.",
    visual: "learning",
    featured: true,
  },
  {
    id: "chiliguard",
    title: "CHILIGUARD",
    summary:
      "Leaf-disease detection that helps growers identify chilli plant conditions from a phone.",
    role: "React Native & ML integration developer",
    technologies: ["React Native", "Expo", "Python", "Flask", "TensorFlow"],
    challenge: "Bring a computer-vision workflow into a practical field-facing mobile experience.",
    solution:
      "Built a focused capture-and-result flow around a Flask-backed TensorFlow classifier.",
    result: "Classifies Bacterial Spot, Healthy, Leaf Curling, and Powdery Mildew conditions.",
    visual: "chili",
    featured: true,
  },
  {
    id: "elephant-alert",
    title: "Elephant Detection & Alert",
    summary: "A coordinated warning system that turns camera detections into timely alerts.",
    role: "Mobile and real-time application developer",
    technologies: ["React Native", "YOLOv8", "Flask", "Node.js", "Socket.IO"],
    challenge:
      "Connect detection, station operations, and drivers with low-friction real-time updates.",
    solution:
      "Designed dedicated camera, station, and driver applications around a socket-based alert path.",
    result: "Creates a clear handoff from visual detection to people who need to act.",
    visual: "elephant",
    featured: true,
  },
  {
    id: "tea-leaf",
    title: "Tea Leaf Detection",
    summary: "A computer-vision workflow for locating tea leaves in agricultural imagery.",
    role: "Computer vision developer",
    technologies: ["YOLOv8", "Python", "Roboflow", "Google Colab"],
    challenge: "Prepare a reproducible object-detection workflow from dataset to evaluation.",
    solution: "Used curated annotations and a YOLO training pipeline for rapid experimentation.",
    result: "Established a practical foundation for agricultural detection iteration.",
    visual: "tea",
  },
  {
    id: "rubber-factory",
    title: "Rubber Factory Management",
    summary: "A role-aware operations system for tracking core factory workflows.",
    role: "Full-stack developer",
    technologies: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    challenge: "Keep operational records accessible while protecting role-based workflows.",
    solution: "Built a MERN application with JWT authentication and focused operational screens.",
    result: "Centralized day-to-day information in a maintainable web application.",
    visual: "factory",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const secondaryProjects = projects.filter((project) => !project.featured);

export type ProjectVisual = "learning" | "chili" | "elephant" | "tea" | "factory";

export type Project = {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly role: string;
  readonly technologies: readonly string[];
  readonly challenge: string;
  readonly solution: string;
  readonly result: string;
  readonly visual: ProjectVisual;
  readonly featured?: boolean;
};

export type Experience = {
  readonly company: string;
  readonly role: string;
  readonly period: string;
  readonly description: string;
  readonly highlights: readonly string[];
};

export type SkillGroup = {
  readonly name: string;
  readonly skills: readonly string[];
};

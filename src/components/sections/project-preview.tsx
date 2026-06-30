import { Bot, Leaf, RadioTower, Sprout, Workflow } from "lucide-react";

import type { ProjectVisual } from "@/types/portfolio";

type ProjectPreviewProps = { readonly visual: ProjectVisual; readonly title: string };

const visualContent: Record<
  ProjectVisual,
  { readonly icon: typeof Bot; readonly label: string; readonly code: string; readonly metric: string }
> = {
  learning: { icon: Bot, label: "AI learning loop", code: "83% / recognition", metric: "model" },
  chili: { icon: Leaf, label: "Leaf classifier", code: "04 / conditions", metric: "vision" },
  elephant: { icon: RadioTower, label: "Alert network", code: "LIVE / signals", metric: "field" },
  tea: { icon: Sprout, label: "Object detection", code: "YOLO / workflow", metric: "detect" },
  factory: { icon: Workflow, label: "Operations flow", code: "JWT / access", metric: "ops" },
};

const consoleRows = ["Input stream", "Decision path", "User feedback"] as const;

export function ProjectPreview({ visual, title }: ProjectPreviewProps) {
  const content = visualContent[visual];
  const Icon = content.icon;
  return (
    <div
      aria-label={`${title} project visual`}
      className={`project-preview preview-${visual}`}
      role="img"
    >
      <div className="preview-grid" />
      <div className="preview-core" />
      <div className="preview-horizon" />
      <div className="relative flex h-full flex-col justify-between p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <span className="preview-label">{content.label}</span>
          <Icon aria-hidden="true" className="text-white/80" size={22} strokeWidth={1.5} />
        </div>
        <div aria-hidden="true" className="preview-card-strip">
          <span />
          <span />
          <span />
        </div>
        <div>
          <div className="preview-window">
            <span />
            <span />
            <span />
          </div>
          <div aria-hidden="true" className="preview-console">
            {consoleRows.map((row) => (
              <span key={row}>
                <i />
                {row}
              </span>
            ))}
          </div>
          <p className="mt-4 font-mono text-xs tracking-[0.16em] text-white/65">{content.code}</p>
          <p aria-hidden="true" className="preview-metric">
            {content.metric}
          </p>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import { ArrowUpRight, BookOpen, CalendarDays, Clock3, Sparkles } from "lucide-react";

const previewTopics = [
  { name: "Databases", priority: "High", time: "1 hr 30 min" },
  { name: "Data Science", priority: "Medium", time: "1 hr" },
  { name: "Interaction Design", priority: "Low", time: "30 min" },
];

export function HeroVisual() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-orbit hero-orbit-one" />
      <div className="hero-orbit hero-orbit-two" />
      <Image className="art-mark" src="/assets/priority-mark.png" width={96} height={96} alt="" unoptimized />
      <Sparkles className="hero-sparkle" size={34} strokeWidth={1.7} />
      <div className="planner-window">
        <div className="planner-toolbar">
          <div className="planner-brand"><Image src="/assets/priority-mark.png" alt="" width={17} height={17} unoptimized />ExamMate</div>
          <span><CalendarDays size={14} /> Exam week</span>
        </div>
        <div className="planner-content">
          <h2>My study plan</h2>
          <p>3 upcoming exams · 3 hours available</p>
          <div className="plan-callout"><Sparkles size={17} /><div><strong>Start with Databases</strong><span>It’s your next exam, with two topics to revisit.</span></div></div>
          <div className="planner-label">Priority order</div>
          <div className="planner-topics">
            {previewTopics.map(({ name, priority, time }) => (
              <div className="planner-topic" data-priority={priority.toLowerCase()} key={name}>
                <span className="planner-dot" />
                <strong>{name}</strong>
                <span className="priority-pill">{priority}</span>
                <span className="planner-topic-time">{time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="float-note priority-note"><BookOpen size={19} /><span><strong>Study first</strong><small>Databases</small></span><ArrowUpRight className="note-arrow" size={16} /></div>
      <div className="float-note time-note"><Clock3 size={21} /><span><strong>3 hours</strong><small>Planned study time</small></span></div>
    </div>
  );
}

export function PriorityPreview() {
  return (
    <div className="priority-preview" aria-hidden="true">
      {previewTopics.map(({ name, priority }, index) => (
        <div key={name} data-priority={priority.toLowerCase()}>
          <span className="preview-number">{index + 1}</span>
          <strong>{name}</strong>
          <span className="priority-pill">{priority}</span>
        </div>
      ))}
    </div>
  );
}

export function Phone({
  screen,
  alt,
  className = "",
}: {
  screen: "priority" | "detail" | "schedule";
  alt: string;
  className?: string;
}) {
  return (
    <div className={`phone ${className}`}>
      <Image
        src={`/assets/${screen}-screen.png`}
        alt={alt}
        width={390}
        height={844}
        sizes="(max-width: 600px) 180px, (max-width: 900px) 220px, 260px"
      />
    </div>
  );
}

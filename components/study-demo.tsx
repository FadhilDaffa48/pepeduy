"use client";

import { BookOpen, ChevronDown, Clock3, Info, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const priorities = ["High", "Medium", "Low"] as const;

const exams = [
  {
    name: "Databases",
    topics: [
      { name: "Normalisation", reason: "Needs more review", weight: 5 },
      { name: "SQL queries", reason: "Practise applying the syntax", weight: 3 },
      { name: "ER diagrams", reason: "Brief refresher", weight: 2 },
    ],
  },
  {
    name: "Human–Computer Interaction",
    topics: [
      { name: "Usability testing", reason: "Needs more review", weight: 6 },
      { name: "Design principles", reason: "Revisit the core concepts", weight: 3 },
      { name: "Prototyping", reason: "Brief refresher", weight: 1 },
    ],
  },
  {
    name: "Intro to Data Science",
    topics: [
      { name: "Classification", reason: "Needs more practice", weight: 4 },
      { name: "Model evaluation", reason: "Work through examples", weight: 4 },
      { name: "Data cleaning", reason: "Brief refresher", weight: 2 },
    ],
  },
];

function duration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return [hours && `${hours} hr`, remainder && `${remainder} min`].filter(Boolean).join(" ");
}

export function StudyDemo() {
  const [selectedExam, setSelectedExam] = useState(0);
  const [minutes, setMinutes] = useState(120);
  const reducedMotion = useReducedMotion();
  const exam = exams[selectedExam];
  const totalWeight = exam.topics.reduce((sum, topic) => sum + topic.weight, 0);
  const plan = exam.topics.map((topic, index) => {
    const precedingWeight = exam.topics.slice(0, index).reduce((sum, entry) => sum + entry.weight, 0);
    const previousTotal = Math.round(minutes * precedingWeight / totalWeight);
    return {
      ...topic,
      minutes: Math.round(minutes * (precedingWeight + topic.weight) / totalWeight) - previousTotal,
      priority: priorities[index],
    };
  });

  return (
    <div className="demo-grid">
      <div className="demo-controls">
        <div className="demo-panel-title"><BookOpen size={20} aria-hidden /><h3>Set up your study time</h3></div>
        <label htmlFor="sample-exam">Choose an exam</label>
        <div className="select-wrap">
          <select id="sample-exam" value={selectedExam} onChange={(event) => setSelectedExam(Number(event.target.value))}>
            {exams.map(({ name }, index) => <option key={name} value={index}>{name}</option>)}
          </select>
          <ChevronDown size={18} aria-hidden />
        </div>
        <div className="time-heading">
          <label htmlFor="study-time">Time available</label>
          <span className="time-value" aria-hidden="true"><Clock3 size={15} aria-hidden />{duration(minutes)}</span>
        </div>
        <input
          id="study-time"
          type="range"
          min={30}
          max={240}
          step={15}
          value={minutes}
          aria-valuetext={duration(minutes)}
          onChange={(event) => setMinutes(Number(event.target.value))}
        />
        <div className="range-labels" aria-hidden="true"><span>30 min</span><span>4 hr</span></div>
        <p className="demo-note"><Info size={16} aria-hidden />This demo uses sample topics and fixed weights. The prototype shows how a plan can account for your exam details and understanding.</p>
      </div>
      <div className="demo-results">
        <div className="demo-panel-title"><Sparkles size={20} aria-hidden /><h3>Your sample plan</h3></div>
        <p className="sr-only" role="status">Sample plan for {exam.name}. {plan.map((topic) => `${topic.name}, ${topic.priority.toLowerCase()} priority, ${duration(topic.minutes)}.`).join(" ")}</p>
        <ol className="result-list" aria-label={`Sample plan for ${exam.name}`}>
          {plan.map(({ name, reason, minutes: allocated, priority }) => (
            <li key={priority} data-priority={priority.toLowerCase()}>
              <div className="result-row">
                <div><strong>{name}</strong><span className="topic-reason">{reason}</span></div>
                <div className="result-amount"><span className="priority-pill">{priority}</span><strong>{duration(allocated)}</strong></div>
              </div>
              <div className="result-meter" aria-hidden="true">
                <motion.span initial={false} animate={{ scaleX: allocated / minutes }} transition={{ duration: reducedMotion ? 0 : 0.32, ease: "easeOut" }} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

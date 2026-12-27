import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { ACADEMY_LESSONS } from "../data/aviationData";
import type { AcademyLesson } from "../types";

const STORAGE_KEY = "foa_academy_completed";

export function AcademyModule() {
  const [selectedId, setSelectedId] = useState<string>(ACADEMY_LESSONS[0].id);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // ignore storage errors
    }
  }, [completed]);

  const lesson: AcademyLesson =
    ACADEMY_LESSONS.find((l) => l.id === selectedId) || ACADEMY_LESSONS[0];

  const handleSelectLesson = (id: string) => {
    setSelectedId(id);
    setSelectedAnswer(null);
  };

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    if (index === lesson.quiz.correctIndex && !completed.includes(lesson.id)) {
      setCompleted((prev) => [...prev, lesson.id]);
    }
  };

  const progressPct = Math.round((completed.length / ACADEMY_LESSONS.length) * 100);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#0284c7]">Pilot &amp; Aviation Training</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0b192c] mt-1">
            Aviation Academy
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Structured lessons across flight theory, aircraft systems, navigation, ICAO aviation English, and safety management systems.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-5 py-3 min-w-[210px]">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-500">Course Progress</span>
            <span className="font-mono tabular-nums font-semibold text-[#0b192c]">
              {completed.length}/{ACADEMY_LESSONS.length} ({progressPct}%)
            </span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0284c7] rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Curriculum List */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
          {ACADEMY_LESSONS.map((item, idx) => {
            const isSelected = item.id === lesson.id;
            const isDone = completed.includes(item.id);
            return (
              <button
                key={item.id}
                onClick={() => handleSelectLesson(item.id)}
                className={`w-full text-left p-4 transition-colors ${
                  isSelected ? "bg-[#0b192c] text-white" : "hover:bg-slate-50 text-[#0b192c]"
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className={isSelected ? "text-sky-300" : "text-[#0284c7]"}>
                    0{idx + 1}. {item.track}
                  </span>
                  <span className="font-mono tabular-nums flex items-center gap-1">
                    {isDone && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${
                          isSelected ? "text-sky-300" : "text-emerald-600"
                        }`}
                      />
                    )}
                    {item.durationMin}m
                  </span>
                </div>
                <div className="text-sm font-semibold mt-1 leading-snug">{item.title}</div>
                <div
                  className={`text-xs mt-1 ${
                    isSelected ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {item.level}
                </div>
              </button>
            );
          })}
        </div>

        {/* Lesson Reader + Quiz */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="pb-5 border-b border-slate-200">
            <p className="text-xs font-medium text-[#0284c7]">
              {lesson.track} · {lesson.level} · {lesson.durationMin} min read
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#0b192c] mt-1">
              {lesson.title}
            </h2>
            <p className="text-sm text-slate-600 mt-2">{lesson.summary}</p>
          </div>

          <div className="space-y-4">
            {lesson.content.map((para, i) => (
              <p key={i} className="text-sm text-slate-700 leading-relaxed max-w-[70ch]">
                {para}
              </p>
            ))}
          </div>

          {/* Interactive Knowledge Check */}
          <div className="pt-6 border-t border-slate-200 space-y-4">
            <div>
              <p className="text-xs font-medium text-slate-500">Knowledge Check</p>
              <h3 className="text-base font-semibold text-[#0b192c] mt-1">
                {lesson.quiz.question}
              </h3>
            </div>

            <div className="space-y-2">
              {lesson.quiz.options.map((opt, idx) => {
                const chosen = selectedAnswer === idx;
                const isCorrect = idx === lesson.quiz.correctIndex;
                let style = "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100";
                if (selectedAnswer !== null) {
                  if (isCorrect) style = "bg-emerald-50 border-emerald-300 text-emerald-900";
                  else if (chosen) style = "bg-amber-50 border-amber-300 text-amber-900";
                }
                return (
                  <button
                    key={opt}
                    onClick={() => handleAnswer(idx)}
                    className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                <span className="font-semibold text-[#0b192c]">
                  {selectedAnswer === lesson.quiz.correctIndex
                    ? "Correct — lesson marked complete. "
                    : "Review needed — "}
                </span>
                {lesson.quiz.explanation}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Certification Roadmap */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h3 className="text-base font-semibold text-[#0b192c] mb-4">
          Professional Pilot Certification Pathway (Reference Guide)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 divide-y sm:divide-y-0 lg:divide-x divide-slate-200">
          {[
            { step: "Stage 1", title: "Student Pilot (SPL)", detail: "Medical class check, ground school theory & basic airmanship." },
            { step: "Stage 2", title: "Private Pilot (PPL)", detail: "Solo cross-country navigation, radio phraseology & safety checks." },
            { step: "Stage 3", title: "Commercial & IR (CPL/IR)", detail: "Instrument flying rules, night ratings & multi-engine transitions." },
            { step: "Stage 4", title: "Airline Transport (ATPL)", detail: "Type ratings, simulator checks, CRM & certified airline operations." },
          ].map((s, idx) => (
            <div key={s.step} className={idx > 0 ? "pt-4 sm:pt-0 lg:pl-5" : ""}>
              <div className="text-xs font-mono text-[#0284c7]">{s.step}</div>
              <div className="text-sm font-semibold text-[#0b192c] mt-1">{s.title}</div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import type React from "react";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  Check,
  CheckCircle2,
  ChevronDown,
  LockKeyhole,
  MessagesSquare,
  PanelLeft,
} from "lucide-react";
import type {
  Activity,
  ActivityQuestion,
  UserActivityProgress,
} from "@/data/activities";
import { cn } from "@/lib/utils";

type ActivityPlayerProps = {
  activity: Activity;
  questions: ActivityQuestion[];
  progress: UserActivityProgress;
};

type AnswerRecord = {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
  answeredAt: string;
};

export function ActivityPlayer({
  activity,
  questions,
  progress,
}: ActivityPlayerProps) {
  const [levelOpen, setLevelOpen] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(
    progress.unlockedLevels[0] ?? 1
  );
  const [currentOrder, setCurrentOrder] = useState(1);
  const [answers, setAnswers] = useState<Record<string, AnswerRecord>>({});

  const currentQuestions = useMemo(
    () => questions.filter((question) => question.level === currentLevel),
    [currentLevel, questions]
  );
  const currentQuestion =
    currentQuestions.find((question) => question.order === currentOrder) ??
    currentQuestions[0] ??
    questions[0];
  const promptLines = currentQuestion.prompt.split("\n");
  const selectedIndex = answers[currentQuestion.id]?.selectedIndex;
  const completedQuestionIds = new Set([
    ...progress.completedQuestionIds,
    ...Object.keys(answers),
  ]);

  function moveLevel(level: number) {
    if (!progress.unlockedLevels.includes(level)) return;
    setCurrentLevel(level);
    setCurrentOrder(1);
    setLevelOpen(false);
  }

  function selectAnswer(index: number) {
    setAnswers((current) => ({
      ...current,
      [currentQuestion.id]: {
        questionId: currentQuestion.id,
        selectedIndex: index,
        isCorrect: index === currentQuestion.answerIndex,
        answeredAt: new Date().toISOString(),
      },
    }));
  }

  function moveQuestion(direction: "prev" | "next") {
    setCurrentOrder((order) => {
      if (direction === "prev") return Math.max(1, order - 1);
      return Math.min(5, order + 1);
    });
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-8 lg:py-8">
      <div className="mb-5 flex items-center justify-between gap-4">
        <Link
          href="/home"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#514FFF] shadow-sm"
        >
          <ArrowLeft size={16} strokeWidth={2.4} />
          활동으로 돌아가기
        </Link>
        <span className="rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#A4A4B1]">
          LEVEL {currentLevel} PROGRESS{" "}
          <span style={{ color: activity.color }}>{currentOrder}</span>/5
        </span>
      </div>

      <div className="rounded-[24px] bg-white p-4 shadow-[0_22px_64px_rgba(35,35,55,0.08)] sm:p-6">
        <div className="rounded-[16px] border border-[#D7D7E0] bg-[#F7F7F9] p-4 lg:p-5">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <span className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#FF6B4A]" />
                <span className="h-3 w-3 rounded-full bg-[#FFD05C]" />
                <span className="h-3 w-3 rounded-full bg-[#35B662]" />
              </span>
              <h1 className="text-3xl font-black tracking-normal text-[#11111C]">
                {activity.title}
              </h1>
            </div>

            <Link
              href="/home"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1F1E2E] shadow-sm"
              aria-label="닫기"
            >
              ×
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-[180px_minmax(0,1fr)_390px] xl:grid-cols-[190px_minmax(0,1fr)_420px]">
            <aside className="rounded-[8px] bg-white p-4 shadow-[0_18px_50px_rgba(35,35,55,0.06)]">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLevelOpen((open) => !open)}
                  className="flex w-full items-center justify-between rounded-[8px] px-3 py-3 text-sm font-extrabold text-white"
                  style={{ backgroundColor: activity.color }}
                >
                  <span className="inline-flex items-center gap-2">
                    <PanelLeft size={15} strokeWidth={2.6} />
                    Level {currentLevel}
                  </span>
                  <ChevronDown
                    size={16}
                    strokeWidth={2.6}
                    className={cn("transition", levelOpen && "rotate-180")}
                  />
                </button>

                {progress.completedLevels.includes(currentLevel) && (
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#F0FFF4] px-3 py-1 text-xs font-extrabold text-[#3FA654]">
                    <Check size={13} strokeWidth={2.7} />
                    완료됨
                  </p>
                )}

                {levelOpen && (
                  <div className="absolute left-0 top-[calc(100%+0.5rem)] z-20 w-full rounded-[10px] border border-[#E6E6EE] bg-white p-2 shadow-[0_18px_48px_rgba(35,35,55,0.12)]">
                    {Array.from({ length: 10 }, (_, index) => {
                      const level = index + 1;
                      const active = currentLevel === level;
                      const unlocked = progress.unlockedLevels.includes(level);
                      const completed = progress.completedLevels.includes(level);

                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() => moveLevel(level)}
                          disabled={!unlocked}
                          className={cn(
                            "flex w-full items-center justify-between rounded-[6px] px-3 py-2 text-sm font-extrabold transition",
                            active && "text-white",
                            !active && unlocked && "text-[#514FFF] hover:bg-[#F0F0FF]",
                            !unlocked && "cursor-not-allowed text-[#A7A7B0]"
                          )}
                          style={active ? { backgroundColor: activity.color } : undefined}
                        >
                          <span className="inline-flex items-center gap-2">
                            {unlocked ? (
                              <PanelLeft size={14} strokeWidth={2.6} />
                            ) : (
                              <LockKeyhole size={13} strokeWidth={2.4} />
                            )}
                            Level {level}
                          </span>
                          {completed && <Check size={14} strokeWidth={2.8} />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </aside>

            <section className="rounded-[8px] bg-white p-5 shadow-[0_18px_50px_rgba(35,35,55,0.06)]">
              <PanelLabel
                icon={<BookOpenText size={15} strokeWidth={2.5} />}
                label={
                  currentQuestion.type === "dialogue"
                    ? "Dialogue"
                    : currentQuestion.type === "sentence"
                      ? "Sentence"
                      : "Word"
                }
                color={activity.color}
              />

              <div className="flex min-h-[330px] items-center justify-center py-8">
                {currentQuestion.type === "dialogue" ? (
                  <Dialogue lines={promptLines} color={activity.color} />
                ) : (
                  <div className="text-center">
                    <p
                      className="whitespace-pre-line text-4xl font-black leading-[1.45] tracking-normal sm:text-5xl"
                      style={{ color: activity.color }}
                    >
                      {currentQuestion.prompt}
                    </p>
                    <button className="mt-16 text-xs font-extrabold text-[#6F6E7B] underline underline-offset-4">
                      힌트 보기
                    </button>
                  </div>
                )}
              </div>
            </section>

            <aside className="rounded-[8px] bg-white p-5 shadow-[0_18px_50px_rgba(35,35,55,0.06)]">
              <div className="mb-5 flex items-center justify-between">
                <PanelLabel
                  icon={<MessagesSquare size={15} strokeWidth={2.5} />}
                  label="Question"
                  color={activity.color}
                />
                <span
                  className="rounded-full px-3 py-1 text-sm font-black"
                  style={{
                    backgroundColor: `${activity.color}22`,
                    color: activity.color,
                  }}
                >
                  {currentOrder}/5
                </span>
              </div>

              <div className="mb-5 grid grid-cols-5 gap-2">
                {currentQuestions.map((question) => {
                  const active = question.order === currentOrder;
                  const done = completedQuestionIds.has(question.id);

                  return (
                    <button
                      key={question.id}
                      type="button"
                      onClick={() => setCurrentOrder(question.order)}
                      className={cn(
                        "relative flex h-10 items-center justify-center rounded-full border text-sm font-black transition",
                        active
                          ? "text-white"
                          : done
                            ? "bg-[#F0FFF4] text-[#3FA654]"
                            : "border-transparent bg-[#F3F3F5] text-[#777586]"
                      )}
                      style={
                        active
                          ? { backgroundColor: activity.color, borderColor: activity.color }
                          : undefined
                        }
                      >
                      {question.order}
                      {done && !active && (
                        <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#3FA654] text-white">
                          <Check size={10} strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <h2 className="text-base font-extrabold leading-7 text-[#2D2C3D]">
                {currentQuestion.question}
              </h2>

              <div className="mt-7 space-y-3">
                {currentQuestion.options.map((option, index) => {
                  const selected = selectedIndex === index;

                  return (
                    <button
                      key={`${currentQuestion.id}-${option}`}
                      type="button"
                      onClick={() => selectAnswer(index)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-full border px-5 py-4 text-left text-sm font-bold transition hover:border-[#CFCFF8] hover:bg-white",
                        selected
                          ? "bg-white"
                          : "border-transparent bg-[#F3F3F5] text-[#5F5E6D]"
                      )}
                      style={
                        selected
                          ? {
                              borderColor: activity.color,
                              color: activity.color,
                              boxShadow: `0 0 0 3px ${activity.color}16`,
                            }
                          : undefined
                      }
                    >
                      <span>
                        {index + 1}. {option}
                      </span>
                      {selected && <CheckCircle2 size={17} strokeWidth={2.5} />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => moveQuestion("prev")}
                  disabled={currentOrder === 1}
                  className="rounded-full bg-[#A6A6A6] px-8 py-3 text-sm font-extrabold text-white disabled:opacity-40"
                >
                  이전
                </button>
                <button
                  type="button"
                  onClick={() => moveQuestion("next")}
                  disabled={currentOrder === 5}
                  className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-extrabold text-white shadow-[0_14px_32px_rgba(81,79,255,0.24)] disabled:opacity-40"
                  style={{ backgroundColor: activity.color }}
                >
                  다음
                  <ArrowRight size={15} strokeWidth={2.6} />
                </button>
              </div>

              <GuidePanel activity={activity} />
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

function PanelLabel({
  icon,
  label,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  color: string;
}) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-extrabold text-[#5D5C6C]">
      <span style={{ color }}>{icon}</span>
      {label}
    </p>
  );
}

function Dialogue({ lines, color }: { lines: string[]; color: string }) {
  return (
    <div className="w-full max-w-lg space-y-5">
      {lines.map((line, index) => {
        const isRight = index % 2 === 1;
        const [speaker, ...messageParts] = line.split(": ");
        const message = messageParts.join(": ") || speaker;

        return (
          <div
            key={`${line}-${index}`}
            className={cn("flex flex-col gap-1", isRight && "items-end")}
          >
            {messageParts.length > 0 && (
              <span className="text-xs font-extrabold text-[#6D6C7A]">
                {speaker}
              </span>
            )}
            <p
              className={cn(
                "max-w-[82%] rounded-[8px] px-4 py-3 text-sm font-semibold leading-6",
                isRight ? "text-[#514FFF]" : "bg-[#F3F3F5] text-[#4B4A59]"
              )}
              style={isRight ? { backgroundColor: `${color}18` } : undefined}
            >
              {message}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function GuidePanel({ activity }: { activity: Activity }) {
  return (
    <section
      className="mt-8 rounded-[8px] border p-5"
      style={{ borderColor: `${activity.color}80` }}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-black text-[#2D2C3D]">
          {activity.guide.title}
        </h3>
        <span
          className="rounded-full px-3 py-1 text-xs font-extrabold text-white"
          style={{ backgroundColor: activity.color }}
        >
          GUIDE
        </span>
      </div>
      <p className="mt-4 text-sm leading-7 text-[#5E5D6C]">
        {activity.guide.body}
      </p>
      <ul className="mt-4 space-y-2">
        {activity.guide.goals.map((goal) => (
          <li key={goal} className="flex gap-2 text-sm font-bold text-[#4D4C5A]">
            <span style={{ color: activity.color }}>•</span>
            {goal}
          </li>
        ))}
      </ul>
    </section>
  );
}

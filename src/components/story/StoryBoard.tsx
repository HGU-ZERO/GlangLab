"use client";

import { FormEvent, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import type {
  StoryContribution,
  StoryComic,
  WeeklyStoryTopic,
} from "@/data/stories";

type StoryBoardProps = {
  topic: WeeklyStoryTopic;
  initialContributions: StoryContribution[];
  archivedComics: Array<StoryComic & { topic?: WeeklyStoryTopic }>;
};

export function StoryBoard({
  topic,
  initialContributions,
  archivedComics,
}: StoryBoardProps) {
  const [contributions, setContributions] = useState(initialContributions);
  const [draft, setDraft] = useState("");
  const [archiveOpen, setArchiveOpen] = useState(false);

  function submitContribution(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();

    if (!text) return;

    setContributions((current) => [
      ...current,
      {
        id: `local-${Date.now()}`,
        topicId: topic.id,
        authorName: "나",
        role: "GLANG_WRITER",
        text,
        createdAt: new Date().toISOString(),
      },
    ]);
    setDraft("");
  }

  return (
    <>
      <div className="rounded-[24px] bg-white px-5 py-7 shadow-[0_24px_64px_rgba(35,35,55,0.08)] sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F0F0FF] px-4 py-2 text-sm font-extrabold text-[#514FFF]">
            <Sparkles size={15} strokeWidth={2.4} />
            현재 주제
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F7F7FA] px-4 py-2 text-xs font-extrabold text-[#888795]">
            <CalendarDays size={14} strokeWidth={2.4} />
            {topic.weekLabel} · {topic.startsAt} ~ {topic.endsAt}
          </span>
        </div>

        <div className="mt-5">
          <h1 className="text-4xl font-black tracking-normal text-[#151521] sm:text-5xl">
            {topic.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[#727180]">
            {topic.description}
          </p>

          <form
            onSubmit={submitContribution}
            className="mt-8 flex w-full flex-col gap-3 rounded-[18px] border border-[#D8D8E2] bg-white p-3 shadow-[0_20px_48px_rgba(81,79,255,0.1)] sm:flex-row sm:rounded-full sm:p-2"
          >
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm font-semibold outline-none placeholder:text-[#B6B6C2] sm:py-0"
              placeholder="당신의 한 줄을 추가해보세요"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#514FFF] px-5 py-3 text-sm font-extrabold text-white disabled:opacity-45"
              disabled={!draft.trim()}
            >
              기여하기
              <ArrowRight size={15} strokeWidth={2.6} />
            </button>
          </form>
        </div>

        <section className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,1fr)_290px]">
          <div>
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-[#151521]">
                  이어진 문장
                </h2>
                <p className="mt-2 text-sm font-semibold text-[#8C8B98]">
                  최신 참여가 아래에 바로 추가됩니다.
                </p>
              </div>
              <span className="rounded-full bg-[#F0F0FF] px-3 py-1 text-xs font-extrabold text-[#514FFF]">
                {contributions.length} lines
              </span>
            </div>

            <div className="space-y-3">
              {contributions.map((contribution, index) => (
                <article
                  key={contribution.id}
                  className="grid grid-cols-[44px_minmax(0,1fr)] gap-4 rounded-[10px] border border-[#ECECF3] bg-[#FAFAFC] p-4"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-black text-[#514FFF] shadow-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-black text-[#2D2C3D]">
                        {contribution.authorName}
                      </p>
                      <span className="rounded-full bg-[#EDEDFF] px-2.5 py-1 text-[10px] font-extrabold tracking-[0.08em] text-[#514FFF]">
                        {contribution.role}
                      </span>
                    </div>
                    <p className="mt-2 text-base font-bold leading-8 text-[#474655]">
                      {contribution.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="rounded-[14px] bg-[#F6F6FA] p-5">
            <BookOpen className="text-[#514FFF]" size={24} strokeWidth={2.4} />
            <h3 className="mt-4 text-lg font-black text-[#151521]">
              주간 주제 운영
            </h3>
            <p className="mt-3 text-sm font-semibold leading-7 text-[#6E6D7B]">
              주제는 매주 데이터베이스의 활성 주제로 교체되고, 참여 문장은 해당 주제 ID에 묶여 저장되는 구조입니다.
            </p>
          </aside>
        </section>

        <button
          type="button"
          onClick={() => setArchiveOpen(true)}
          className="mx-auto mt-12 flex w-full max-w-3xl flex-col items-center rounded-[18px] bg-[#514FFF] px-8 py-8 text-center text-white transition hover:bg-[#4543E8]"
        >
          <MessageCircle size={28} strokeWidth={2.4} />
          <span className="mt-3 text-2xl font-black">지난 이야기 감상하기</span>
          <span className="mt-2 text-sm font-semibold text-white/72">
            종료된 주제는 참여 문장을 바탕으로 짧은 만화 에피소드가 제작됩니다.
          </span>
        </button>
      </div>

      {archiveOpen && (
        <div className="fixed inset-0 z-[80] bg-[#151521]/28 px-5 py-6 backdrop-blur-sm">
          <section className="mx-auto mt-16 max-w-3xl rounded-[18px] bg-white p-6 shadow-[0_28px_80px_rgba(35,35,55,0.18)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-[#151521]">
                  지난 이야기 만화
                </h2>
                <p className="mt-2 text-sm font-semibold text-[#777586]">
                  주제별 참여글을 바탕으로 제작된 만화 아카이브입니다.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setArchiveOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5FA] text-[#514FFF]"
                aria-label="닫기"
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {archivedComics.map((comic) => (
                <article
                  key={comic.id}
                  className="rounded-[10px] border border-[#E7E7EF] p-4"
                >
                  <div
                    className="flex aspect-[4/3] items-center justify-center rounded-[8px] text-center text-lg font-black text-[#514FFF]"
                    style={{ backgroundColor: comic.thumbnailTone }}
                  >
                    COMIC
                    <br />
                    {comic.episodeCount}컷
                  </div>
                  <p className="mt-4 text-xs font-extrabold text-[#8E8D9A]">
                    {comic.topic?.weekLabel}
                  </p>
                  <h3 className="mt-1 text-lg font-black text-[#2D2C3D]">
                    {comic.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#777586]">
                    {comic.status === "ready" ? "감상 가능" : "제작 중"}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  );
}

import Link from "next/link";
import { ArrowRight, BadgeCheck, Search } from "lucide-react";
import { ActivityFolderCard } from "@/components/activity/ActivityFolderCard";
import { AppHeader } from "@/components/layout/AppHeader";
import { activities } from "@/data/activities";

export default function HomePage() {
  const today = activities[0];

  return (
    <main className="min-h-screen bg-[#F4F4F7]">
      <AppHeader />

      <section className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-8 lg:py-8">
        <div className="rounded-[24px] bg-white px-5 py-7 shadow-[0_24px_64px_rgba(35,35,55,0.08)] sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_310px] lg:items-start">
            <div>
              <p className="inline-flex rounded-full bg-[#FFE4E8] px-3 py-1 text-[11px] font-extrabold text-[#FF6B7D]">
                NEW EXPERIMENT OPEN
              </p>

              <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-normal text-[#151521] sm:text-5xl lg:text-6xl">
                읽고 놀다 보면,
                <br />
                어느새 똑똑해질걸?
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-[#727180]">
                짧은 대화, 낯선 단어, 헷갈리는 문장을 놀이처럼 풀면서 문해력을 훈련하는 웹 실험실입니다.
              </p>
            </div>

            <aside className="rounded-[8px] bg-[#E7E7FD] p-5 shadow-[0_18px_42px_rgba(81,79,255,0.12)]">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-[#2D2C3D]">
                    오늘의 활동
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-[#696879]">
                    오늘 추천되는 문해력 실험을 바로 시작하세요.
                  </p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#514FFF]">
                  <Search size={17} strokeWidth={2.5} />
                </span>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#CACAFE] pt-4">
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#514FFF]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#514FFF]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#CACAFE]" />
                </div>
                <Link
                  href={`/activities/${today.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-extrabold text-[#514FFF]"
                >
                  시작
                  <ArrowRight size={14} strokeWidth={2.7} />
                </Link>
              </div>
            </aside>
          </div>

          <section className="mt-12">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-[#1F1E2E]">
                  활동 선택
                </h2>
                <p className="mt-2 text-sm text-[#777586]">
                  목적에 따라 맥락, 관계 언어, 트렌드 표현, 맞춤법을 나눠 훈련합니다.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F5F5FA] px-4 py-2 text-xs font-extrabold text-[#514FFF]">
                <BadgeCheck size={15} strokeWidth={2.4} />
                IA: 활동 선택 → 문제 풀이 → 결과 확인
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {activities.slice(0, 4).map((activity) => (
                <ActivityFolderCard key={activity.slug} activity={activity} />
              ))}
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {activities.slice(4).map((activity) => (
                <ActivityFolderCard key={activity.slug} activity={activity} />
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

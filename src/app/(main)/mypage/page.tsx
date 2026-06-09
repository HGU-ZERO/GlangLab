import { Award, Clock3, Flame, PencilLine, TrendingUp } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import {
  ProfileEditButton,
  RecordsViewButton,
} from "@/components/profile/ProfileActions";
import { activities } from "@/data/activities";

const stats = [
  { label: "완성 레벨", value: "2개", icon: TrendingUp },
  { label: "연속 학습", value: "12일", icon: Flame },
  { label: "평균 정답률", value: "86%", icon: Award },
  { label: "기록한 문장", value: "24개", icon: PencilLine },
];

export default function MyPage() {
  return (
    <main className="min-h-screen bg-[#F4F4F7]">
      <AppHeader />

      <section className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-8 lg:py-8">
        <div className="rounded-[24px] bg-white px-5 py-7 shadow-[0_24px_64px_rgba(35,35,55,0.08)] sm:px-8 lg:px-10">
          <section className="rounded-[24px] bg-[#F7F7F9] p-6 lg:p-8">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-6">
                <div className="grid h-28 w-28 place-items-center rounded-full border-4 border-[#514FFF] bg-[#FFF3BE] text-5xl shadow-[0_18px_46px_rgba(81,79,255,0.16)]">
                  글
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#514FFF]">
                    GLANG EXPLORER
                  </p>
                  <h1 className="mt-2 text-3xl font-black text-[#151521]">
                    글랑글랑
                  </h1>
                </div>
              </div>

              <ProfileEditButton />
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <article
                    key={stat.label}
                    className="flex items-center gap-4 rounded-[8px] bg-[#EDEDFF] px-5 py-4"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#514FFF]">
                      <Icon size={18} strokeWidth={2.4} />
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-[#9A99A8]">
                        {stat.label}
                      </p>
                      <p className="mt-1 text-xl font-black text-[#514FFF]">
                        {stat.value}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="mt-10 rounded-[18px] border border-[#E2E2EA] p-6 lg:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-black text-[#151521]">활동 기록</h2>
              <RecordsViewButton />
            </div>

            <div className="space-y-4">
              {activities.slice(0, 4).map((activity, index) => (
                <article
                  key={activity.slug}
                  className="flex items-center justify-between rounded-full bg-[#F4F4F6] px-5 py-4"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white"
                      style={{ color: activity.color }}
                    >
                      <Clock3 size={17} strokeWidth={2.4} />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-[#2D2C3D]">
                        {activity.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#92919E]">
                        {index === 0 ? "2시간 전 완료" : `${index + 1}일 전 완료`}
                      </p>
                    </div>
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-extrabold"
                    style={{
                      backgroundColor: `${activity.color}18`,
                      color: activity.color,
                    }}
                  >
                    우수
                  </span>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

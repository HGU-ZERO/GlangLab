"use client";

import { useState } from "react";
import { X } from "lucide-react";

type ActivePanel = "profile" | "records" | null;

export function ProfileEditButton() {
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => setActivePanel("profile")}
        className="w-fit rounded-full bg-[#514FFF] px-8 py-3 text-sm font-extrabold text-white shadow-[0_14px_32px_rgba(81,79,255,0.24)]"
      >
        프로필 수정
      </button>
      <ProfilePanel activePanel={activePanel} onClose={() => setActivePanel(null)} />
    </>
  );
}

export function RecordsViewButton() {
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => setActivePanel("records")}
        className="text-sm font-extrabold text-[#514FFF]"
      >
        전체 보기
      </button>
      <ProfilePanel activePanel={activePanel} onClose={() => setActivePanel(null)} />
    </>
  );
}

function ProfilePanel({
  activePanel,
  onClose,
}: {
  activePanel: ActivePanel;
  onClose: () => void;
}) {
  if (!activePanel) return null;

  const isProfile = activePanel === "profile";

  return (
    <div className="fixed inset-0 z-[70] bg-[#151521]/24 px-5 py-6 backdrop-blur-sm">
      <section className="mx-auto mt-20 max-w-lg rounded-[18px] bg-white p-6 shadow-[0_28px_80px_rgba(35,35,55,0.18)]">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-[#151521]">
            {isProfile ? "프로필 수정" : "전체 활동 기록"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5FA] text-[#514FFF]"
            aria-label="닫기"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {isProfile ? (
          <div className="mt-6 space-y-4">
            <label className="block text-sm font-extrabold text-[#5D5C6C]">
              닉네임
              <input
                defaultValue="글랑글랑"
                className="mt-2 w-full rounded-full border border-[#DFDFE8] px-5 py-3 text-sm outline-none focus:border-[#514FFF]"
              />
            </label>
            <label className="block text-sm font-extrabold text-[#5D5C6C]">
              이메일
              <input
                defaultValue="hello@glanglab.test"
                className="mt-2 w-full rounded-full border border-[#DFDFE8] px-5 py-3 text-sm outline-none focus:border-[#514FFF]"
              />
            </label>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-full bg-[#514FFF] px-5 py-3 text-sm font-extrabold text-white"
            >
              저장
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-3 text-sm font-bold text-[#5D5C6C]">
            {["맥락탐정 Level 1 완료", "맞춤법 탐지기 Level 1 완료", "신조어 퀴즈 3문항 풀이", "연애어 해석기 복습"].map(
              (record) => (
                <p key={record} className="rounded-[8px] bg-[#F5F5FA] px-4 py-3">
                  {record}
                </p>
              )
            )}
          </div>
        )}
      </section>
    </div>
  );
}

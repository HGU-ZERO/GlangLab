"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FlaskConical, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/home", label: "HOME" },
  { href: "/story", label: "STORY" },
  { href: "/mypage", label: "MYPAGE" },
];

type AppHeaderProps = {
  title?: string;
  compact?: boolean;
};

export function AppHeader({ title = "GLANG Lab", compact = false }: AppHeaderProps) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E6E6EE] bg-white/88 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pt-4 sm:px-8">
        <div className="flex min-h-14 items-center justify-between gap-5">
          <Link href="/home" className="flex min-w-max items-center gap-3" aria-label="GLANG Lab 홈">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F0F0FF] text-[#514FFF]">
              <FlaskConical size={21} strokeWidth={2.4} />
            </span>
            <span>
              <span className="block text-xl font-extrabold tracking-tight text-[#514FFF]">
                {title}
              </span>
              <span className="hidden text-xs font-bold text-[#A1A0AD] sm:block">
                An Ethereal Playground for Literacy.
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5FA] text-[#514FFF] transition hover:bg-[#E7E7FD]"
            aria-label="검색"
          >
            <Search size={18} strokeWidth={2.4} />
          </button>
        </div>

        <nav
          className={cn(
            "mt-3 hidden min-w-0 items-end gap-2 self-start sm:flex",
            compact && "lg:pl-0"
          )}
          aria-label="주요 메뉴"
        >
          {navItems.map((item, index) => {
            const isActive =
              pathname === item.href ||
              (item.href === "/home" && pathname.startsWith("/activities"));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex h-11 min-w-32 items-center justify-center rounded-t-[8px] border border-b-0 px-7 text-xs font-extrabold transition",
                  index > 0 && "-ml-1",
                  isActive
                    ? "z-10 border-[#E4E4EF] bg-white text-[#514FFF]"
                    : "border-[#D9DAE2] bg-[#D9DAE2] text-[#8F8E9C] hover:bg-[#E8E8F2] hover:text-[#514FFF]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <nav className="flex border-t border-[#EFEFF6] bg-white sm:hidden" aria-label="모바일 메뉴">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href === "/home" && pathname.startsWith("/activities"));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-1 items-center justify-center py-3 text-xs font-extrabold",
                isActive ? "text-[#514FFF]" : "text-[#A5A5B2]"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-[#151521]/24 px-5 py-5 backdrop-blur-sm">
          <section className="mx-auto mt-20 max-w-2xl rounded-[18px] bg-white p-5 shadow-[0_28px_80px_rgba(35,35,55,0.18)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-black text-[#151521]">검색</h2>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5FA] text-[#514FFF]"
                aria-label="검색 닫기"
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-[#E0E0EA] px-5 py-3">
              <Search size={18} className="text-[#8D8C99]" strokeWidth={2.4} />
              <input
                autoFocus
                className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-none placeholder:text-[#B7B6C3]"
                placeholder="활동, 스토리, 학습 기록을 검색하세요"
              />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {["맥락탐정", "신조어 퀴즈", "연애어 해석기", "활동 기록"].map(
                (keyword) => (
                  <button
                    key={keyword}
                    type="button"
                    className="rounded-full bg-[#F0F0FF] px-4 py-2 text-xs font-extrabold text-[#514FFF]"
                  >
                    {keyword}
                  </button>
                )
              )}
            </div>
          </section>
        </div>
      )}
    </header>
  );
}

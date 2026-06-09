import Link from "next/link";
import {
  ArrowRight,
  Languages,
  LockKeyhole,
  MessagesSquare,
  Plus,
  Search,
  Zap,
} from "lucide-react";
import type { Activity } from "@/data/activities";
import { cn } from "@/lib/utils";

type ActivityFolderCardProps = {
  activity: Activity;
  featured?: boolean;
};

const iconMap = {
  Search,
  MessagesSquare,
  Zap,
  Languages,
  Plus,
};

export function ActivityFolderCard({
  activity,
  featured = false,
}: ActivityFolderCardProps) {
  const Icon = iconMap[activity.icon as keyof typeof iconMap] ?? Search;
  const href = activity.isComingSoon
    ? "/home"
    : `/activities/${activity.slug}`;

  return (
    <Link
      href={href}
      className={cn(
        "group relative block min-h-44 pt-5 transition hover:-translate-y-1",
        activity.isComingSoon && "pointer-events-none opacity-55",
        featured && "min-h-56"
      )}
      aria-disabled={activity.isComingSoon}
    >
      <div
        className="folder-tab absolute left-4 top-0 h-8 w-36 rounded-t-md"
        style={{ backgroundColor: activity.tint }}
      />

      <article
        className={cn(
          "relative flex h-full flex-col justify-between rounded-[8px] rounded-tl-[2px] border border-black/5 p-5 shadow-[0_18px_50px_rgba(35,35,55,0.06)]",
          featured ? "gap-10" : "gap-7"
        )}
        style={{ backgroundColor: activity.tint }}
      >
        <div className="flex items-start justify-between gap-5">
          <div>
            <span
              className="inline-flex rounded-full bg-white/65 px-3 py-1 text-[10px] font-extrabold tracking-[0.08em]"
              style={{ color: activity.color }}
            >
              {activity.tag}
            </span>
            <h3 className="mt-4 text-xl font-extrabold text-[#2D2C3D]">
              {activity.title}
            </h3>
            <p className="mt-2 max-w-64 whitespace-pre-line text-sm leading-6 text-[#5D5C6C]">
              {activity.description}
            </p>
          </div>

          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/76"
            style={{ color: activity.color }}
          >
            {activity.isComingSoon ? (
              <LockKeyhole size={18} strokeWidth={2.4} />
            ) : (
              <Icon size={18} strokeWidth={2.4} />
            )}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            {[0, 1, 2].map((item) => (
              <span
                key={item}
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor:
                    item < (activity.difficulty === "Easy" ? 1 : activity.difficulty === "Normal" ? 2 : 3)
                      ? activity.color
                      : "rgba(45,44,61,0.12)",
                }}
              />
            ))}
          </div>

          <span
            className="inline-flex items-center gap-2 text-xs font-extrabold"
            style={{ color: activity.color }}
          >
            {activity.isComingSoon ? "FILE_LOCKED" : "시작하기"}
            {!activity.isComingSoon && (
              <ArrowRight
                size={15}
                strokeWidth={2.6}
                className="transition group-hover:translate-x-1"
              />
            )}
          </span>
        </div>
      </article>
    </Link>
  );
}

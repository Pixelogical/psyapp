"use client";

export default function NotifBadge({count}) {
  return (
    <div class="px-2 py-1 rounded-sm bg-primary text-xs text-neutral font-bold text-center">
      {count}
    </div>
  );
}

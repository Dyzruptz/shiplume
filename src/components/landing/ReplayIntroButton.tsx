"use client";

import { RotateCcw } from "lucide-react";
import { REPLAY_EVENT } from "./IntroStory";

export function ReplayIntroButton() {
  return (
    <button
      onClick={() => window.dispatchEvent(new Event(REPLAY_EVENT))}
      className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted hover:text-foreground"
    >
      <RotateCcw size={14} /> Replay intro
    </button>
  );
}

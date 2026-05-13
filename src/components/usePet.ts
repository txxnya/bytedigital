"use client";
import { useState, useEffect, useCallback } from "react";

export const LEVELS = [
  { name: "Egg",      xp: 0,    speech: ["Waiting for your first commit... 🥚", "Log a session to hatch me!"] },
  { name: "Hatchling",xp: 50,   speech: ["I hatched! Keep coding! 🐣", "Every commit makes me stronger.", "Don't break the streak — I believe in you!"] },
  { name: "Sprout",   xp: 150,  speech: ["Growing fast! 🌿", "Your streak is real. Keep it going.", "I can feel the code flowing through me."] },
  { name: "Coder",    xp: 350,  speech: ["Now we're talking 🧑‍💻", "That commit history is beautiful.", "Ship it. I'll be here."] },
  { name: "Hacker",   xp: 700,  speech: ["⚡ Elite mode unlocked.", "You can't stop now. Neither can I.", "I dream in merge conflicts."] },
  { name: "Archmage", xp: 1200, speech: ["✨ Fully evolved. You're a legend.", "No deploy left behind.", "The terminal is my home. So is this."] },
];

export const EVOL_ICONS = ["🥚","🐣","🌿","🧑‍💻","⚡","✨"];

export interface Session {
  hours: number;
  commits: number;
  lang: string;
  date: string;
  xpGained: number;
}

export interface PetState {
  xp: number;
  streak: number;
  totalHours: number;
  totalCommits: number;
  sessions: Session[];
  lastDate: string | null;
}

const DEFAULT_STATE: PetState = {
  xp: 0, streak: 0, totalHours: 0, totalCommits: 0, sessions: [], lastDate: null,
};

function getPrevDate() {
  const d = new Date(); d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function calcLevel(xp: number) {
  let lv = 0;
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].xp) { lv = i; break; }
  }
  return lv;
}

export function usePet() {
  const [state, setState] = useState<PetState>(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("byte_pet_state");
      if (raw) setState(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);

  const save = useCallback((s: PetState) => {
    setState(s);
    try { localStorage.setItem("byte_pet_state", JSON.stringify(s)); } catch {}
  }, []);

  const logSession = useCallback((hours: number, commits: number, lang: string) => {
    setState(prev => {
      const today = new Date().toISOString().slice(0, 10);
      let newStreak = prev.streak;
      if (prev.lastDate !== today) {
        newStreak = prev.lastDate === getPrevDate() ? prev.streak + 1 : 1;
      }
      const xpGained = Math.round(hours * 12 + commits * 8 + newStreak * 3);
      const next: PetState = {
        xp: prev.xp + xpGained,
        streak: newStreak,
        totalHours: Math.round((prev.totalHours + hours) * 10) / 10,
        totalCommits: prev.totalCommits + commits,
        lastDate: today,
        sessions: [...prev.sessions, { hours, commits, lang, date: today, xpGained }],
      };
      try { localStorage.setItem("byte_pet_state", JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const importGitHub = useCallback((totalCommits: number, streak: number) => {
    setState(prev => {
      const xpFromGithub = Math.round(totalCommits * 6 + streak * 10);
      const next: PetState = {
        ...prev,
        xp: Math.max(prev.xp, xpFromGithub),
        streak: Math.max(prev.streak, streak),
        totalCommits: Math.max(prev.totalCommits, totalCommits),
      };
      try { localStorage.setItem("byte_pet_state", JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  return { state, loaded, logSession, importGitHub };
}

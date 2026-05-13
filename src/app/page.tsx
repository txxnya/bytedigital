"use client";
import { useState, useEffect, useRef } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import { PetDisplay } from "@/components/PetDisplay";
import { usePet, calcLevel, LEVELS, EVOL_ICONS } from "@/components/usePet";

export default function Home() {
  const { data: session } = useSession();
  const { state, loaded, logSession, importGitHub } = usePet();
  const [hours, setHours] = useState("1");
  const [commits, setCommits] = useState("3");
  const [lang, setLang] = useState("");
  const [speech, setSpeech] = useState("");
  const [levelUpMsg, setLevelUpMsg] = useState("");
  const [githubLoading, setGithubLoading] = useState(false);
  const [githubData, setGithubData] = useState<any>(null);
  const petRef = useRef<HTMLDivElement>(null);

  const level = calcLevel(state.xp);
  const lvDef = LEVELS[level];
  const nextDef = LEVELS[level + 1];

  useEffect(() => {
    if (!loaded) return;
    const s = lvDef.speech;
    setSpeech(s[Math.floor(Math.random() * s.length)]);
  }, [loaded, level]);

  const handleLog = () => {
    const h = parseFloat(hours) || 0;
    const c = parseInt(commits) || 0;
    if (h <= 0 && c <= 0) return;
    const prevLevel = calcLevel(state.xp);
    logSession(h, c, lang || "Code");
    setLang("");
    setTimeout(() => {
      const newLevel = calcLevel(state.xp + Math.round(h * 12 + c * 8 + state.streak * 3));
      if (newLevel > prevLevel) {
        setLevelUpMsg(`🎉 Evolved into ${LEVELS[newLevel].name}!`);
        petRef.current?.classList.add("pet-levelup");
        setTimeout(() => {
          petRef.current?.classList.remove("pet-levelup");
          setLevelUpMsg("");
        }, 2000);
      }
    }, 50);
  };

  const handleGitHub = async () => {
    if (!session) { signIn("github"); return; }
    setGithubLoading(true);
    try {
      const res = await fetch("/api/github");
      const data = await res.json();
      setGithubData(data);
      importGitHub(data.totalCommits, data.streak);
    } catch {}
    setGithubLoading(false);
  };

  const xpInLevel = state.xp - lvDef.xp;
  const xpNeeded = nextDef ? nextDef.xp - lvDef.xp : 1;
  const xpPct = nextDef ? Math.min(100, Math.round((xpInLevel / xpNeeded) * 100)) : 100;

  if (!loaded) return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: 1 }}>
      <p style={{ fontFamily: "var(--mono)", color: "var(--pet-text-muted)", fontSize: 13 }}>loading byte...</p>
    </main>
  );

  return (
    <main style={{ minHeight: "100vh", position: "relative", zIndex: 1, padding: "2rem 1rem" }}>
      <div style={{ maxWidth: 440, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <div>
            <h1 style={{ fontFamily: "var(--mono)", fontSize: 22, fontWeight: 700, color: "var(--pet-text)", letterSpacing: "-0.5px" }}>Byte</h1>
            <p style={{ fontSize: 12, color: "var(--pet-text-muted)", fontFamily: "var(--mono)" }}>your coding companion</p>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {session ? (
              <>
                <img src={(session.user as any)?.image} alt="" style={{ width: 28, height: 28, borderRadius: "50%", border: "1px solid var(--pet-border)" }} />
                <button className="btn-ghost" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => signOut()}>sign out</button>
              </>
            ) : (
              <button className="btn-ghost" style={{ padding: "6px 14px", fontSize: 12 }} onClick={() => signIn("github")}>
                sign in with GitHub
              </button>
            )}
          </div>
        </div>

        {/* Pet card */}
        <div className="card" style={{ padding: "2rem", marginBottom: "1rem", textAlign: "center" }}>
          <div ref={petRef} className="pet-float" style={{ display: "inline-block", marginBottom: "1rem" }}>
            <PetDisplay level={level} size={180} />
          </div>

          {levelUpMsg ? (
            <p style={{ fontFamily: "var(--mono)", fontSize: 14, color: "#FAC775", marginBottom: "0.75rem", fontWeight: 700 }}>{levelUpMsg}</p>
          ) : (
            <p style={{ fontSize: 13, color: "var(--pet-text-muted)", marginBottom: "0.75rem", fontStyle: "italic" }}>&ldquo;{speech}&rdquo;</p>
          )}

          <p style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--pet-purple)", marginBottom: "0.5rem", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>
            {lvDef.name} · Lv {level}
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--pet-text-muted)", minWidth: 60 }}>
              {state.xp} xp
            </span>
            <div className="xp-bar-track" style={{ flex: 1 }}>
              <div className="xp-bar-fill" style={{ width: xpPct + "%" }} />
            </div>
            <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--pet-text-muted)", minWidth: 60, textAlign: "right" }}>
              {nextDef ? nextDef.xp + " xp" : "max"}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: "1rem" }}>
          {[
            { label: "streak", val: state.streak + "d", pct: Math.min(100, state.streak * 5), color: "#D85A30" },
            { label: "hours", val: state.totalHours.toFixed(1) + "h", pct: Math.min(100, Math.round(state.totalHours * 3)), color: "#1D9E75" },
            { label: "commits", val: state.totalCommits.toString(), pct: Math.min(100, Math.round(state.totalCommits * 2)), color: "#7F77DD" },
          ].map(s => (
            <div key={s.label} className="card-inner" style={{ padding: "14px" }}>
              <p style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--pet-text-muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</p>
              <p style={{ fontFamily: "var(--mono)", fontSize: 20, fontWeight: 700, color: "var(--pet-text)", marginBottom: 8 }}>{s.val}</p>
              <div style={{ height: 3, background: "rgba(255,255,255,0.05)", borderRadius: 99, overflow: "hidden" }}>
                <div style={{ height: "100%", width: s.pct + "%", background: s.color, borderRadius: 99, transition: "width 0.5s" }} />
              </div>
            </div>
          ))}
        </div>

        {/* Log session */}
        <div className="card" style={{ padding: "1.25rem", marginBottom: "1rem" }}>
          <p style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--pet-text-muted)", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: 1 }}>log session</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
            <div>
              <label style={{ fontSize: 11, color: "var(--pet-text-muted)", display: "block", marginBottom: 4, fontFamily: "var(--mono)" }}>hours</label>
              <input type="number" min="0" max="24" step="0.5" value={hours} onChange={e => setHours(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 11, color: "var(--pet-text-muted)", display: "block", marginBottom: 4, fontFamily: "var(--mono)" }}>commits</label>
              <input type="number" min="0" max="200" value={commits} onChange={e => setCommits(e.target.value)} />
            </div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 11, color: "var(--pet-text-muted)", display: "block", marginBottom: 4, fontFamily: "var(--mono)" }}>language</label>
            <input type="text" placeholder="e.g. TypeScript" value={lang} onChange={e => setLang(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLog()} />
          </div>
          <button className="btn-primary" style={{ width: "100%" }} onClick={handleLog}>feed Byte XP</button>
        </div>

        {/* GitHub sync */}
        <div className="card" style={{ padding: "1.25rem", marginBottom: "1rem" }}>
          <p style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--pet-text-muted)", marginBottom: "0.75rem", textTransform: "uppercase", letterSpacing: 1 }}>github sync</p>
          {githubData ? (
            <div style={{ marginBottom: 12 }}>
              <p style={{ fontSize: 13, color: "var(--pet-text-muted)", marginBottom: 4 }}>
                Synced <strong style={{ color: "var(--pet-text)" }}>@{githubData.login}</strong>
              </p>
              <p style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--pet-text-muted)" }}>
                {githubData.totalCommits} commits · {githubData.streak}d streak · {githubData.activeDays} active days (30d)
              </p>
            </div>
          ) : (
            <p style={{ fontSize: 13, color: "var(--pet-text-muted)", marginBottom: 12 }}>
              Connect GitHub to auto-import your real commits and streak.
            </p>
          )}
          <button className="btn-ghost" style={{ width: "100%", fontFamily: "var(--mono)", fontSize: 12 }} onClick={handleGitHub} disabled={githubLoading}>
            {githubLoading ? "syncing..." : session ? "sync GitHub now" : "connect GitHub"}
          </button>
        </div>

        {/* Evolution path */}
        <div className="card" style={{ padding: "1.25rem", marginBottom: "1rem" }}>
          <p style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--pet-text-muted)", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: 1 }}>evolution path</p>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            {LEVELS.map((l, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flex: 1 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
                  background: i < level ? "rgba(127,119,221,0.2)" : i === level ? "rgba(127,119,221,0.3)" : "var(--pet-surface2)",
                  border: i === level ? "2px solid var(--pet-purple)" : "1px solid var(--pet-border)",
                  outline: i === level ? "2px solid rgba(127,119,221,0.3)" : "none",
                  outlineOffset: 2,
                }}>
                  {EVOL_ICONS[i]}
                </div>
                <p style={{ fontFamily: "var(--mono)", fontSize: 9, color: i <= level ? "var(--pet-purple)" : "var(--pet-text-muted)", textAlign: "center", letterSpacing: 0.5 }}>
                  {l.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent sessions */}
        {state.sessions.length > 0 && (
          <div className="card" style={{ padding: "1.25rem" }}>
            <p style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--pet-text-muted)", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: 1 }}>recent sessions</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {state.sessions.slice().reverse().slice(0, 5).map((s, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontSize: 13, color: "var(--pet-text)", fontWeight: 500 }}>{s.lang}</span>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--pet-text-muted)" }}>{s.hours}h · {s.commits} commits</span>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--pet-purple)" }}>+{s.xpGained} xp</span>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--pet-text-muted)" }}>{s.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <p style={{ textAlign: "center", fontSize: 11, color: "var(--pet-text-muted)", fontFamily: "var(--mono)", marginTop: "2rem", opacity: 0.5 }}>
          byte saves locally in your browser
        </p>
      </div>
    </main>
  );
}

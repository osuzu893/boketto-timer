import { useState, useEffect, useRef } from "react";

const PRESETS = [
  {
    key: "breathe",
    label: "深呼吸",
    sub: "ゆっくり、息をととのえる",
    doneMsg: "すこし、楽になった？",
    minutes: 1,
    icon: "😮‍💨",
    color: "#7a9e8e",
  },
  {
    key: "boke",
    label: "ぼけーっとする",
    sub: "なにも考えなくていい時間",
    doneMsg: "ゆっくりできた？",
    minutes: 5,
    icon: "🌿",
    color: "#7c9b7a",
  },
];

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function App() {
  const [selected, setSelected] = useState(1);
  const [totalSec, setTotalSec] = useState(5 * 60);
  const [remaining, setRemaining] = useState(5 * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  const timerRef = useRef(null);

  const preset = PRESETS[selected];
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const progress = 1 - remaining / totalSec;
  const R = 88;
  const circ = 2 * Math.PI * R;

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setRemaining(r => {
          if (r <= 1) {
            clearInterval(timerRef.current);
            setRunning(false);
            setDone(true);
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [running]);

  function selectPreset(i) {
    const p = PRESETS[i];
    setSelected(i);
    setTotalSec(p.minutes * 60);
    setRemaining(p.minutes * 60);
    setRunning(false);
    setDone(false);
  }

  function toggleTimer() {
    if (done) return;
    setRunning(r => !r);
  }

  function reset() {
    clearInterval(timerRef.current);
    setRunning(false);
    setDone(false);
    setRemaining(totalSec);
  }

  const leafDeco = [
    { char: "🌿", style: { top: "7%", left: "5%", fontSize: 30, opacity: 0.15, transform: "rotate(-20deg)" } },
    { char: "🍃", style: { top: "10%", right: "7%", fontSize: 22, opacity: 0.12, transform: "rotate(15deg)" } },
    { char: "🌱", style: { bottom: "12%", left: "4%", fontSize: 26, opacity: 0.11, transform: "rotate(25deg)" } },
    { char: "🍂", style: { bottom: "9%", right: "5%", fontSize: 20, opacity: 0.13, transform: "rotate(-10deg)" } },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(160deg,#f5ede3,#eee0d2 60%,#e6d8c8)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 16px", fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif", position: "relative", overflow: "hidden" }}>

      {leafDeco.map((l, i) => (
        <span key={i} style={{ position: "absolute", userSelect: "none", pointerEvents: "none", ...l.style }}>{l.char}</span>
      ))}

      <div style={{ background: "rgba(255,252,247,0.93)", borderRadius: 6, maxWidth: 360, width: "100%", padding: "28px 24px 20px", boxShadow: "0 8px 40px rgba(100,70,40,0.12),0 2px 8px rgba(100,70,40,0.06)", border: "1px solid #ddd0c0", position: "relative", zIndex: 1 }}>

        <div style={{ textAlign: "center", fontSize: 13, color: "#8a7060", letterSpacing: "0.12em", marginBottom: 20, minHeight: 20 }}>
          {done ? preset.doneMsg : preset.sub}
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
          {PRESETS.map((p, i) => (
            <button key={p.key} onClick={() => selectPreset(i)} style={{ flex: 1, padding: "12px 10px", border: `1px solid ${selected === i ? p.color : "#ddd0c0"}`, borderRadius: 4, background: selected === i ? p.color + "18" : "transparent", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontFamily: "inherit", transition: "all 0.2s" }}>
              <span style={{ fontSize: 20 }}>{p.icon}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: selected === i ? p.color : "#6b4f3a", letterSpacing: "0.05em" }}>{p.label}</div>
                <div style={{ fontSize: 11, color: "#b0a090", marginTop: 2 }}>{p.minutes}分</div>
              </div>
            </button>
          ))}
        </div>

        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
          <svg width="210" height="210" viewBox="0 0 210 210">
            <defs>
              <filter id="sg"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            <circle cx="105" cy="105" r="101" fill="none" stroke="#ddd0c0" strokeWidth="1" strokeDasharray="2 7"/>
            <circle cx="105" cy="105" r={R} fill="none" stroke="#ede5db" strokeWidth="9"/>
            <circle cx="105" cy="105" r={R} fill="none"
              stroke={done ? "#b5895a" : preset.color}
              strokeWidth="9" strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - progress)}
              transform="rotate(-90 105 105)"
              filter="url(#sg)"
              style={{ transition: "stroke-dashoffset 0.9s ease, stroke 0.5s" }}
            />
          </svg>
          <div style={{ position: "absolute", textAlign: "center" }}>
            {done ? (
              <div>
                <div style={{ fontSize: 26, marginBottom: 4 }}>✨</div>
                <div style={{ fontSize: 22, color: "#b5895a", letterSpacing: "0.15em", fontWeight: 500 }}>おかえり</div>
              </div>
            ) : (
              <>
                <div style={{ fontSize: 46, color: "#4a3528", letterSpacing: "0.04em", lineHeight: 1 }}>
                  {pad(mins)}<span style={{ opacity: 0.4, fontSize: 38 }}>:</span>{pad(secs)}
                </div>
                <div style={{ fontSize: 12, color: preset.color, marginTop: 8, letterSpacing: "0.1em" }}>{preset.label}</div>
              </>
            )}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button onClick={toggleTimer} disabled={done} style={{ width: "100%", padding: 15, background: done ? "#c4b4a8" : running ? "#9ab09a" : "#6b4f3a", color: "#f5ede3", borderRadius: 4, fontSize: 15, letterSpacing: "0.14em", fontFamily: "inherit", fontWeight: 500, border: "none", cursor: done ? "default" : "pointer", transition: "background 0.25s" }}>
            {done ? "おわり" : running ? "一時停止" : remaining === totalSec ? "はじめる" : "つづける"}
          </button>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button onClick={reset} style={{ fontSize: 12, color: "#a08870", letterSpacing: "0.08em", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: "2px 0" }}>リセット</button>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 18, paddingTop: 12, borderTop: "1px solid #e8ddd0", fontSize: 10, color: "#c0b0a0", letterSpacing: "0.2em" }}>
          ボケット喫茶室
        </div>
      </div>
    </div>
  );
}


import { useState, useEffect, useRef } from "react";

const COLORS = {
  forest: "#0a1f0e",
  moss: "#1a3a1e",
  fern: "#2d5a34",
  leaf: "#4a8c56",
  glow: "#6fcf7a",
  bright: "#a8e6b0",
  gold: "#f5c842",
  amber: "#e8943a",
  sky: "#4ecdc4",
  water: "#2980b9",
  danger: "#e74c3c",
  soft: "#d4f5d8",
};

const QUESTS = [
  { id: 1, title: "Carbon Footprint Detective", icon: "🔍", xp: 120, category: "Climate", difficulty: "Beginner", progress: 80, description: "Track your daily carbon emissions and find ways to reduce them by 20%." },
  { id: 2, title: "Ocean Guardian", icon: "🌊", xp: 200, category: "Marine", difficulty: "Intermediate", progress: 45, description: "Learn about ocean ecosystems and identify 10 marine species under threat." },
  { id: 3, title: "Urban Forester", icon: "🌳", xp: 150, category: "Biodiversity", difficulty: "Beginner", progress: 100, description: "Plant a virtual urban forest and calculate its CO₂ absorption over 10 years." },
  { id: 4, title: "Renewable Energy Architect", icon: "⚡", xp: 300, category: "Energy", difficulty: "Advanced", progress: 20, description: "Design a solar + wind micro-grid for your school campus." },
  { id: 5, title: "Water Cycle Wizard", icon: "💧", xp: 180, category: "Water", difficulty: "Intermediate", progress: 60, description: "Trace a water molecule through all 7 stages of the hydrological cycle." },
  { id: 6, title: "Soil Scientist", icon: "🪱", xp: 140, category: "Ecosystem", difficulty: "Beginner", progress: 0, description: "Discover the invisible world beneath your feet — 1 teaspoon holds 1 billion bacteria." },
];

const LEADERBOARD = [
  { rank: 1, name: "Arjun S.", school: "DPS Hyderabad", xp: 4820, badge: "🏆", streak: 21 },
  { rank: 2, name: "Priya M.", school: "BITS Pilani", xp: 4210, badge: "🥈", streak: 18 },
  { rank: 3, name: "Riya K.", school: "IIT Bombay", xp: 3990, badge: "🥉", streak: 15 },
  { rank: 4, name: "Dev C.", school: "NIT Warangal", xp: 3650, badge: "🌿", streak: 12 },
  { rank: 5, name: "Aisha N.", school: "St. Ann's College", xp: 3200, badge: "🌱", streak: 9 },
];

const BADGES = [
  { id: 1, name: "Seedling", icon: "🌱", earned: true, desc: "Complete your first quest" },
  { id: 2, name: "Eco Scout", icon: "🔭", earned: true, desc: "Explore 3 categories" },
  { id: 3, name: "Tree Hugger", icon: "🌳", earned: true, desc: "7-day streak" },
  { id: 4, name: "Climate Hero", icon: "🌍", earned: false, desc: "Score 90%+ on Climate quiz" },
  { id: 5, name: "Ocean Keeper", icon: "🐬", earned: false, desc: "Complete Marine path" },
  { id: 6, name: "Solar Sage", icon: "☀️", earned: false, desc: "Master Energy module" },
];

const FACTS = [
  "🌿 A single mature tree absorbs ~22 kg of CO₂ per year.",
  "🌊 Oceans absorb 30% of all CO₂ humans produce.",
  "⚡ Solar panels generate electricity for 25–30 years.",
  "🪲 40% of all species on Earth are insects.",
  "💧 Only 3% of Earth's water is fresh water.",
  "🌡️ The last decade was the hottest in recorded history.",
];

const MODULES = [
  { id: 1, title: "Climate Change Fundamentals", lessons: 8, duration: "2h", icon: "🌡️", color: COLORS.amber, completed: 5 },
  { id: 2, title: "Biodiversity & Ecosystems", lessons: 12, duration: "3h", icon: "🦋", color: COLORS.leaf, completed: 12 },
  { id: 3, title: "Renewable Energy Systems", lessons: 10, duration: "2.5h", icon: "⚡", color: COLORS.gold, completed: 2 },
  { id: 4, title: "Water Conservation", lessons: 6, duration: "1.5h", icon: "💧", color: COLORS.sky, completed: 0 },
];

function Particle({ style }) {
  return (
    <div style={{
      position: "absolute",
      width: 4, height: 4,
      borderRadius: "50%",
      background: COLORS.glow,
      opacity: 0.6,
      animationName: "floatUp",
      animationDuration: `${3 + Math.random() * 4}s`,
      animationTimingFunction: "linear",
      animationIterationCount: "infinite",
      ...style,
    }} />
  );
}

function XPBar({ current, max, color = COLORS.glow }) {
  const pct = Math.round((current / max) * 100);
  return (
    <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 99, height: 8, overflow: "hidden", position: "relative" }}>
      <div style={{
        height: "100%", width: `${pct}%`, borderRadius: 99,
        background: `linear-gradient(90deg, ${color}88, ${color})`,
        transition: "width 0.8s cubic-bezier(0.34,1.56,0.64,1)",
        boxShadow: `0 0 8px ${color}66`,
      }} />
    </div>
  );
}

function QuestCard({ quest, onClick }) {
  const diffColor = { Beginner: COLORS.glow, Intermediate: COLORS.gold, Advanced: COLORS.amber }[quest.difficulty];
  return (
    <div onClick={onClick} style={{
      background: "linear-gradient(135deg, rgba(26,58,30,0.95), rgba(10,31,14,0.98))",
      border: `1px solid ${COLORS.fern}55`,
      borderRadius: 16, padding: "20px",
      cursor: "pointer",
      transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s",
      position: "relative", overflow: "hidden",
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = COLORS.glow + "88"; e.currentTarget.style.boxShadow = `0 12px 32px ${COLORS.glow}22`; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = COLORS.fern + "55"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {quest.progress === 100 && (
        <div style={{ position: "absolute", top: 12, right: 12, background: COLORS.glow, color: COLORS.forest, fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 99, letterSpacing: 1 }}>DONE</div>
      )}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
        <div style={{ fontSize: 28, lineHeight: 1 }}>{quest.icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ color: COLORS.bright, fontWeight: 600, fontSize: 14, marginBottom: 4, fontFamily: "'Playfair Display', serif" }}>{quest.title}</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span style={{ background: diffColor + "22", color: diffColor, fontSize: 11, padding: "2px 8px", borderRadius: 99, fontWeight: 600 }}>{quest.difficulty}</span>
            <span style={{ background: COLORS.sky + "22", color: COLORS.sky, fontSize: 11, padding: "2px 8px", borderRadius: 99 }}>{quest.category}</span>
          </div>
        </div>
      </div>
      <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, marginBottom: 14, lineHeight: 1.5 }}>{quest.description}</div>
      <XPBar current={quest.progress} max={100} color={quest.progress === 100 ? COLORS.glow : COLORS.gold} />
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, alignItems: "center" }}>
        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>{quest.progress}% complete</span>
        <span style={{ color: COLORS.gold, fontWeight: 700, fontSize: 13 }}>+{quest.xp} XP</span>
      </div>
    </div>
  );
}

function StatCard({ icon, value, label, color }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(26,58,30,0.9), rgba(10,31,14,0.95))",
      border: `1px solid ${color}33`,
      borderRadius: 16, padding: "20px 18px",
      textAlign: "center",
      boxShadow: `0 0 20px ${color}11`,
    }}>
      <div style={{ fontSize: 26, marginBottom: 6 }}>{icon}</div>
      <div style={{ color: color, fontWeight: 800, fontSize: 26, fontFamily: "'Playfair Display', serif" }}>{value}</div>
      <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, marginTop: 4 }}>{label}</div>
    </div>
  );
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [factIdx, setFactIdx] = useState(0);
  const [selectedQuest, setSelectedQuest] = useState(null);
  const [particles] = useState(() => Array.from({ length: 18 }, (_, i) => ({
    left: `${5 + i * 5.5}%`,
    bottom: `${Math.random() * 30}%`,
    animationDelay: `${Math.random() * 4}s`,
  })));

  useEffect(() => {
    const t = setInterval(() => setFactIdx(i => (i + 1) % FACTS.length), 4000);
    return () => clearInterval(t);
  }, []);

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "🏠" },
    { id: "quests", label: "Quests", icon: "⚔️" },
    { id: "learn", label: "Learn", icon: "📚" },
    { id: "leaderboard", label: "Rankings", icon: "🏆" },
    { id: "badges", label: "Badges", icon: "🎖️" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: `radial-gradient(ellipse at 20% 20%, ${COLORS.moss} 0%, ${COLORS.forest} 60%)`,
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      color: "#fff",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');
        @keyframes floatUp {
          0% { transform: translateY(0) scale(1); opacity: 0.6; }
          50% { opacity: 0.9; transform: translateY(-40px) scale(1.2); }
          100% { transform: translateY(-80px) scale(0.5); opacity: 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateX(-20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes factFade {
          0% { opacity: 0; transform: translateY(6px); }
          15%, 85% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-6px); }
        }
        .tab-btn:hover { background: rgba(111,207,122,0.12) !important; }
        .tab-btn.active { background: rgba(111,207,122,0.18) !important; color: ${COLORS.glow} !important; border-color: ${COLORS.glow}44 !important; }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.fern}88; border-radius: 99px; }
      `}</style>

      {/* Ambient particles */}
      {particles.map((p, i) => <Particle key={i} style={{ left: p.left, bottom: p.bottom, animationDelay: p.animationDelay }} />)}

      {/* Grid overlay */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `linear-gradient(${COLORS.glow}08 1px, transparent 1px), linear-gradient(90deg, ${COLORS.glow}08 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />

      {/* Header */}
      <div style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(10,31,14,0.92)", backdropFilter: "blur(16px)",
        borderBottom: `1px solid ${COLORS.fern}44`,
        padding: "0 24px",
        display: "flex", alignItems: "center", gap: 16, height: 64,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: "0 0 auto" }}>
          <div style={{ fontSize: 28 }}>🌍</div>
          <div>
            <div style={{ color: COLORS.bright, fontWeight: 800, fontSize: 17, fontFamily: "'Playfair Display', serif", letterSpacing: 0.3 }}>EcoQuest</div>
            <div style={{ color: COLORS.glow, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", opacity: 0.8 }}>Learn • Play • Save Earth</div>
          </div>
        </div>

        {/* Fact ticker */}
        <div style={{
          flex: 1, margin: "0 16px",
          background: "rgba(111,207,122,0.07)", border: `1px solid ${COLORS.fern}44`,
          borderRadius: 99, padding: "6px 16px",
          overflow: "hidden", height: 34, display: "flex", alignItems: "center",
        }}>
          <div key={factIdx} style={{ color: COLORS.bright, fontSize: 12, animation: "factFade 4s ease-in-out", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {FACTS[factIdx]}
          </div>
        </div>

        {/* User info */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flex: "0 0 auto" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 14 }}>⚡ 2,840 XP</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>Level 12 · 🔥 14 streak</div>
          </div>
          <div style={{
            width: 38, height: 38, borderRadius: "50%",
            background: `linear-gradient(135deg, ${COLORS.fern}, ${COLORS.glow})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 700, color: COLORS.forest, border: `2px solid ${COLORS.glow}66`,
          }}>Y</div>
        </div>
      </div>

      {/* Nav */}
      <div style={{
        display: "flex", gap: 6, padding: "14px 24px",
        background: "rgba(10,31,14,0.7)", backdropFilter: "blur(8px)",
        borderBottom: `1px solid ${COLORS.fern}22`, position: "sticky", top: 64, zIndex: 90,
      }}>
        {tabs.map(t => (
          <button key={t.id} className={`tab-btn${activeTab === t.id ? " active" : ""}`}
            onClick={() => setActiveTab(t.id)}
            style={{
              background: "transparent", border: `1px solid transparent`,
              color: activeTab === t.id ? COLORS.glow : "rgba(255,255,255,0.5)",
              borderRadius: 99, padding: "7px 16px", cursor: "pointer",
              fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 6,
              transition: "all 0.2s", fontFamily: "'Inter', sans-serif",
            }}>
            <span>{t.icon}</span>{t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 10, padding: "28px 24px", maxWidth: 1100, margin: "0 auto" }}>

        {/* === DASHBOARD === */}
        {activeTab === "dashboard" && (
          <div style={{ animation: "slideIn 0.3s ease" }}>
            <div style={{ marginBottom: 28 }}>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: COLORS.bright, margin: "0 0 6px" }}>
                Welcome back, Explorer 🌿
              </h1>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, margin: 0 }}>You're making a difference. Keep learning, keep growing.</p>
            </div>

            {/* Stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 14, marginBottom: 32 }}>
              <StatCard icon="⚡" value="2,840" label="Total XP" color={COLORS.gold} />
              <StatCard icon="✅" value="4/6" label="Quests Done" color={COLORS.glow} />
              <StatCard icon="🔥" value="14" label="Day Streak" color={COLORS.amber} />
              <StatCard icon="🎖️" value="3/6" label="Badges" color={COLORS.sky} />
              <StatCard icon="📚" value="Level 12" label="Eco Rank" color={COLORS.bright} />
            </div>

            {/* Level progress */}
            <div style={{
              background: "linear-gradient(135deg, rgba(26,58,30,0.95), rgba(10,31,14,0.98))",
              border: `1px solid ${COLORS.fern}55`,
              borderRadius: 20, padding: 24, marginBottom: 28,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: COLORS.bright }}>Level 12 — Forest Scout</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginTop: 2 }}>2,840 / 3,200 XP to Level 13</div>
                </div>
                <div style={{ fontSize: 42 }}>🌲</div>
              </div>
              <XPBar current={2840} max={3200} color={COLORS.glow} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>Forest Scout</span>
                <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>Nature Defender 🛡️</span>
              </div>
            </div>

            {/* Active quests preview */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: COLORS.bright, margin: 0 }}>Active Quests</h2>
                <button onClick={() => setActiveTab("quests")} style={{
                  background: "transparent", border: `1px solid ${COLORS.fern}55`, color: COLORS.glow,
                  borderRadius: 99, padding: "6px 14px", cursor: "pointer", fontSize: 12, fontFamily: "'Inter', sans-serif",
                }}>View All →</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
                {QUESTS.filter(q => q.progress > 0 && q.progress < 100).slice(0, 3).map(q => (
                  <QuestCard key={q.id} quest={q} onClick={() => { setSelectedQuest(q); setActiveTab("quests"); }} />
                ))}
              </div>
            </div>

            {/* Daily challenge */}
            <div style={{
              background: `linear-gradient(135deg, ${COLORS.amber}22, ${COLORS.gold}11)`,
              border: `1px solid ${COLORS.gold}44`,
              borderRadius: 20, padding: "20px 24px",
              display: "flex", alignItems: "center", gap: 20,
            }}>
              <div style={{ fontSize: 44 }}>🌞</div>
              <div style={{ flex: 1 }}>
                <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 13, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Daily Challenge</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: COLORS.bright, marginBottom: 6 }}>
                  "How does deforestation affect local rainfall patterns?"
                </div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>Answer correctly for +50 bonus XP · Resets in 6h 24m</div>
              </div>
              <button style={{
                background: COLORS.gold, color: COLORS.forest,
                border: "none", borderRadius: 12, padding: "12px 22px",
                fontWeight: 700, fontSize: 14, cursor: "pointer", whiteSpace: "nowrap",
                fontFamily: "'Inter', sans-serif",
              }}>Take Challenge</button>
            </div>
          </div>
        )}

        {/* === QUESTS === */}
        {activeTab === "quests" && (
          <div style={{ animation: "slideIn 0.3s ease" }}>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: COLORS.bright, marginBottom: 6 }}>Quest Board ⚔️</h1>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginBottom: 28 }}>Complete quests to earn XP, unlock badges, and level up your eco-expertise.</p>

            {selectedQuest && (
              <div style={{
                background: `linear-gradient(135deg, rgba(26,58,30,0.98), rgba(10,31,14,0.99))`,
                border: `1px solid ${COLORS.glow}55`, borderRadius: 20, padding: 28, marginBottom: 28,
                boxShadow: `0 0 40px ${COLORS.glow}22`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div>
                    <div style={{ fontSize: 40, marginBottom: 8 }}>{selectedQuest.icon}</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: COLORS.bright }}>{selectedQuest.title}</div>
                    <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, marginTop: 4 }}>{selectedQuest.description}</div>
                  </div>
                  <button onClick={() => setSelectedQuest(null)} style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 22 }}>✕</button>
                </div>
                <XPBar current={selectedQuest.progress} max={100} color={COLORS.gold} />
                <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                  <button style={{ background: COLORS.glow, color: COLORS.forest, border: "none", borderRadius: 12, padding: "12px 28px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
                    {selectedQuest.progress === 0 ? "🚀 Start Quest" : selectedQuest.progress === 100 ? "✅ Completed" : "▶ Continue Quest"}
                  </button>
                  <button style={{ background: "transparent", border: `1px solid ${COLORS.fern}55`, color: COLORS.bright, borderRadius: 12, padding: "12px 20px", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: 14 }}>
                    📖 View Details
                  </button>
                </div>
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
              {QUESTS.map(q => <QuestCard key={q.id} quest={q} onClick={() => setSelectedQuest(q)} />)}
            </div>
          </div>
        )}

        {/* === LEARN === */}
        {activeTab === "learn" && (
          <div style={{ animation: "slideIn 0.3s ease" }}>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: COLORS.bright, marginBottom: 6 }}>Learning Paths 📚</h1>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginBottom: 28 }}>Structured modules designed for school and college students.</p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20, marginBottom: 40 }}>
              {MODULES.map(m => (
                <div key={m.id} style={{
                  background: "linear-gradient(135deg, rgba(26,58,30,0.95), rgba(10,31,14,0.98))",
                  border: `1px solid ${m.color}44`,
                  borderRadius: 20, padding: 24, cursor: "pointer",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  boxShadow: `0 0 20px ${m.color}11`,
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 16px 40px ${m.color}22`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 0 20px ${m.color}11`; }}
                >
                  <div style={{ fontSize: 36, marginBottom: 12 }}>{m.icon}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: COLORS.bright, marginBottom: 8 }}>{m.title}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginBottom: 16 }}>
                    {m.lessons} lessons · ⏱ {m.duration}
                  </div>
                  <XPBar current={m.completed} max={m.lessons} color={m.color} />
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12 }}>
                    <span style={{ color: "rgba(255,255,255,0.35)" }}>{m.completed}/{m.lessons} done</span>
                    <span style={{ color: m.color, fontWeight: 600 }}>
                      {m.completed === m.lessons ? "✅ Complete" : m.completed === 0 ? "Start →" : "Continue →"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Weekly eco quiz */}
            <div style={{
              background: "linear-gradient(135deg, rgba(78,205,196,0.12), rgba(41,128,185,0.08))",
              border: `1px solid ${COLORS.sky}44`,
              borderRadius: 20, padding: 28,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                <div style={{ fontSize: 44 }}>🧠</div>
                <div>
                  <div style={{ color: COLORS.sky, fontWeight: 700, fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 }}>Weekly Quiz</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: COLORS.bright }}>Climate Science Challenge</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginTop: 2 }}>10 questions · Earn up to 250 XP</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                {["Beginner", "Intermediate", "Expert"].map((level, i) => (
                  <button key={level} style={{
                    background: i === 1 ? COLORS.sky : "transparent",
                    color: i === 1 ? COLORS.forest : COLORS.sky,
                    border: `1px solid ${COLORS.sky}66`,
                    borderRadius: 10, padding: "10px 18px",
                    fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "'Inter', sans-serif",
                  }}>{level}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* === LEADERBOARD === */}
        {activeTab === "leaderboard" && (
          <div style={{ animation: "slideIn 0.3s ease" }}>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: COLORS.bright, marginBottom: 6 }}>Global Rankings 🏆</h1>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginBottom: 28 }}>Top eco-warriors across schools and colleges.</p>

            <div style={{
              background: "linear-gradient(135deg, rgba(26,58,30,0.95), rgba(10,31,14,0.98))",
              border: `1px solid ${COLORS.fern}44`,
              borderRadius: 20, overflow: "hidden", marginBottom: 28,
            }}>
              <div style={{ padding: "16px 24px", borderBottom: `1px solid ${COLORS.fern}33`, display: "grid", gridTemplateColumns: "48px 1fr 1fr 100px 80px", gap: 12, color: "rgba(255,255,255,0.35)", fontSize: 11, textTransform: "uppercase", letterSpacing: 1 }}>
                <span>Rank</span><span>Student</span><span>School</span><span style={{ textAlign: "right" }}>XP</span><span style={{ textAlign: "center" }}>Streak</span>
              </div>
              {LEADERBOARD.map((user, i) => (
                <div key={user.rank} style={{
                  padding: "16px 24px",
                  borderBottom: `1px solid ${COLORS.fern}22`,
                  display: "grid", gridTemplateColumns: "48px 1fr 1fr 100px 80px",
                  gap: 12, alignItems: "center",
                  background: i === 0 ? `linear-gradient(90deg, ${COLORS.gold}10, transparent)` : "transparent",
                  transition: "background 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(111,207,122,0.05)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = i === 0 ? `linear-gradient(90deg, ${COLORS.gold}10, transparent)` : "transparent"; }}
                >
                  <div style={{ fontSize: 20, textAlign: "center" }}>{user.badge}</div>
                  <div>
                    <div style={{ color: COLORS.bright, fontWeight: 600, fontSize: 14 }}>{user.name}</div>
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 13 }}>{user.school}</div>
                  <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 15, textAlign: "right" }}>{user.xp.toLocaleString()}</div>
                  <div style={{ textAlign: "center", color: COLORS.amber, fontSize: 13 }}>🔥 {user.streak}d</div>
                </div>
              ))}
              {/* Your position */}
              <div style={{
                padding: "16px 24px",
                background: `${COLORS.glow}12`,
                border: `1px solid ${COLORS.glow}44`,
                display: "grid", gridTemplateColumns: "48px 1fr 1fr 100px 80px",
                gap: 12, alignItems: "center",
              }}>
                <div style={{ color: COLORS.glow, fontWeight: 700, textAlign: "center" }}>#18</div>
                <div>
                  <div style={{ color: COLORS.glow, fontWeight: 600, fontSize: 14 }}>You 👈</div>
                </div>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 13 }}>Your School</div>
                <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 15, textAlign: "right" }}>2,840</div>
                <div style={{ textAlign: "center", color: COLORS.amber, fontSize: 13 }}>🔥 14d</div>
              </div>
            </div>

            {/* School leaderboard callout */}
            <div style={{
              background: `linear-gradient(135deg, ${COLORS.fern}22, ${COLORS.moss})`,
              border: `1px solid ${COLORS.fern}55`,
              borderRadius: 20, padding: "20px 24px",
              display: "flex", alignItems: "center", gap: 20,
            }}>
              <div style={{ fontSize: 36 }}>🏫</div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: COLORS.bright, marginBottom: 4 }}>School Challenge — May 2026</div>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 13 }}>Your school is ranked #7 nationally. 3 more active students can push you to #4!</div>
              </div>
              <button style={{ background: COLORS.glow, color: COLORS.forest, border: "none", borderRadius: 12, padding: "10px 20px", fontWeight: 700, cursor: "pointer", fontSize: 13, whiteSpace: "nowrap", fontFamily: "'Inter', sans-serif" }}>
                Invite Friends
              </button>
            </div>
          </div>
        )}

        {/* === BADGES === */}
        {activeTab === "badges" && (
          <div style={{ animation: "slideIn 0.3s ease" }}>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: COLORS.bright, marginBottom: 6 }}>Badge Collection 🎖️</h1>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginBottom: 28 }}>Earn badges by completing quests, maintaining streaks, and mastering modules.</p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 18 }}>
              {BADGES.map(b => (
                <div key={b.id} style={{
                  background: b.earned
                    ? "linear-gradient(135deg, rgba(26,58,30,0.95), rgba(10,31,14,0.98))"
                    : "rgba(255,255,255,0.03)",
                  border: `1px solid ${b.earned ? COLORS.glow + "55" : COLORS.fern + "22"}`,
                  borderRadius: 20, padding: "28px 20px", textAlign: "center",
                  filter: b.earned ? "none" : "grayscale(1)",
                  opacity: b.earned ? 1 : 0.5,
                  transition: "transform 0.2s",
                  cursor: b.earned ? "default" : "not-allowed",
                }}
                onMouseEnter={e => b.earned && (e.currentTarget.style.transform = "translateY(-4px)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <div style={{ fontSize: 52, marginBottom: 12 }}>{b.icon}</div>
                  <div style={{ color: b.earned ? COLORS.bright : "rgba(255,255,255,0.4)", fontWeight: 700, fontSize: 15, fontFamily: "'Playfair Display', serif", marginBottom: 8 }}>{b.name}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, lineHeight: 1.5 }}>{b.desc}</div>
                  {b.earned && (
                    <div style={{ marginTop: 12, background: COLORS.glow + "22", color: COLORS.glow, fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 99, display: "inline-block", letterSpacing: 0.5 }}>✓ EARNED</div>
                  )}
                </div>
              ))}
            </div>

            {/* Streak milestone */}
            <div style={{
              marginTop: 32,
              background: `linear-gradient(135deg, ${COLORS.amber}18, ${COLORS.gold}10)`,
              border: `1px solid ${COLORS.gold}44`,
              borderRadius: 20, padding: "24px 28px",
            }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: COLORS.bright, marginBottom: 8 }}>🔥 Streak Badges</div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {[7, 14, 30, 60, 100].map(days => (
                  <div key={days} style={{
                    background: days <= 14 ? `${COLORS.amber}22` : "rgba(255,255,255,0.04)",
                    border: `1px solid ${days <= 14 ? COLORS.amber : COLORS.fern + "33"}44`,
                    borderRadius: 12, padding: "10px 16px", textAlign: "center", minWidth: 70,
                  }}>
                    <div style={{ fontSize: 20, marginBottom: 4 }}>🔥</div>
                    <div style={{ color: days <= 14 ? COLORS.gold : "rgba(255,255,255,0.3)", fontWeight: 700, fontSize: 14 }}>{days}d</div>
                    {days <= 14 && <div style={{ color: COLORS.glow, fontSize: 10, marginTop: 2 }}>✓</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        position: "relative", zIndex: 10,
        borderTop: `1px solid ${COLORS.fern}33`,
        padding: "16px 24px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        color: "rgba(255,255,255,0.25)", fontSize: 12,
      }}>
        <span>🌍 EcoQuest Platform — Empowering the next generation of environmental stewards</span>
        <span>Built for Schools & Colleges · India 🇮🇳</span>
      </div>
    </div>
  );
}

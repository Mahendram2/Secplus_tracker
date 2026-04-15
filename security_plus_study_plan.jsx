import { useState } from "react";

const CHAPTERS = [
  { id: 1, name: "Introduction", weight: "light", domain: "Intro" },
  { id: 2, name: "Fundamentals of Security", weight: "medium", domain: "D1" },
  { id: 3, name: "Threat Actors", weight: "medium", domain: "D2" },
  { id: 4, name: "Physical Security", weight: "medium", domain: "D1" },
  { id: 5, name: "Social Engineering", weight: "heavy", domain: "D2" },
  { id: 6, name: "Malware", weight: "heavy", domain: "D2" },
  { id: 7, name: "Data Protection", weight: "heavy", domain: "D1" },
  { id: 8, name: "Cryptographic Solutions", weight: "heavy", domain: "D1" },
  { id: 9, name: "Risk Management", weight: "heavy", domain: "D5" },
  { id: 10, name: "Third-Party Vendor Risks", weight: "medium", domain: "D5" },
  { id: 11, name: "Governance & Compliance", weight: "medium", domain: "D5" },
  { id: 12, name: "Asset & Change Management", weight: "medium", domain: "D5" },
  { id: 13, name: "Audits & Assessments", weight: "medium", domain: "D5" },
  { id: 14, name: "Cyber Resilience & Redundancy", weight: "heavy", domain: "D3" },
  { id: 15, name: "Security Architecture", weight: "heavy", domain: "D3" },
  { id: 16, name: "Security Infrastructure", weight: "heavy", domain: "D3" },
  { id: 17, name: "IAM Solutions", weight: "heavy", domain: "D4" },
  { id: 18, name: "Vulnerabilities & Attacks", weight: "heavy", domain: "D2" },
  { id: 19, name: "Malicious Activity", weight: "heavy", domain: "D2" },
  { id: 20, name: "Hardening", weight: "medium", domain: "D4" },
  { id: 21, name: "Security Techniques", weight: "heavy", domain: "D4" },
  { id: 22, name: "Vulnerability Management", weight: "medium", domain: "D4" },
  { id: 23, name: "Alerting & Monitoring", weight: "medium", domain: "D4" },
  { id: 24, name: "Incident Response", weight: "heavy", domain: "D4" },
  { id: 25, name: "Investigating an Incident", weight: "medium", domain: "D4" },
  { id: 26, name: "Automation & Orchestration", weight: "medium", domain: "D4" },
  { id: 27, name: "Security Awareness", weight: "light", domain: "D5" },
  { id: 28, name: "Conclusion", weight: "light", domain: "Review" },
  { id: 29, name: "Practice Exam", weight: "heavy", domain: "Exam" },
];

const SCHEDULE = [
  // ALREADY COMPLETED
  { date: "Apr 13", day: "Mon", label: "Day 1", chapters: [1, 2], activity: "Ch 1-2: Introduction & Fundamentals of Security", type: "done", tip: "Covered CIA Triad, AAA, security controls, gap analysis, and zero trust.", done: true },
  { date: "Apr 14", day: "Tue", label: "Day 2", chapters: [3], activity: "Ch 3: Threat Actors", type: "done", tip: "Covered threat actor types, motivations, threat vectors, and deception technologies.", done: true },

  // WEEK 1 REMAINING
  { date: "Apr 15", day: "Wed", label: "Day 3", chapters: [4, 5], activity: "Ch 4-5: Physical Security & Social Engineering", type: "learn", tip: "Social Engineering is heavily tested. Know every phishing variant: spear phishing, whaling, vishing, smishing." },
  { date: "Apr 16", day: "Thu", label: "Day 4", chapters: [6], activity: "Ch 6: Malware", type: "learn", tip: "Dense chapter. Know every malware type and how each spreads. Trojan vs worm vs virus is a classic exam question." },
  { date: "Apr 17", day: "Fri", label: "Day 5", chapters: [7], activity: "Ch 7: Data Protection", type: "learn", tip: "Understand data states: at rest, in transit, in use. Know data classification levels and DLP." },
  { date: "Apr 18", day: "Sat", label: "Day 6", chapters: [8], activity: "Ch 8: Cryptographic Solutions", type: "learn", tip: "Big chapter. Focus on symmetric vs asymmetric, hashing algorithms, PKI, and digital certificates." },
  { date: "Apr 19", day: "Sun", label: "Day 7", chapters: [], activity: "REVIEW WEEK 1 — Chapters 1-8 + Anki", type: "review", tip: "Go through all flashcards. Re-watch any sections you struggled with. Recharge for week 2." },

  // WEEK 2
  { date: "Apr 20", day: "Mon", label: "Day 8", chapters: [9], activity: "Ch 9: Risk Management", type: "learn", tip: "Risk = Threat × Vulnerability. Know risk responses: accept, avoid, transfer, mitigate." },
  { date: "Apr 21", day: "Tue", label: "Day 9", chapters: [10, 11], activity: "Ch 10-11: Vendor Risks & Governance", type: "learn", tip: "These pair well. Focus on supply chain risks, frameworks, policies, and compliance." },
  { date: "Apr 22", day: "Wed", label: "Day 10", chapters: [12, 13], activity: "Ch 12-13: Asset Mgmt & Audits", type: "learn", tip: "Understand change management processes and types of audits and assessments." },
  { date: "Apr 23", day: "Thu", label: "Day 11", chapters: [14], activity: "Ch 14: Cyber Resilience & Redundancy", type: "learn", tip: "Know RAID levels (0, 1, 5, 10), backup types (full, incremental, differential), and site types (hot/warm/cold)." },
  { date: "Apr 24", day: "Fri", label: "Day 12", chapters: [15], activity: "Ch 15: Security Architecture", type: "learn", tip: "Cloud models (IaaS, PaaS, SaaS), microservices, containerization, and zero trust architecture." },
  { date: "Apr 25", day: "Sat", label: "Day 13", chapters: [16], activity: "Ch 16: Security Infrastructure", type: "learn", tip: "Firewalls, IDS/IPS, proxies, load balancers — know what each does and where it sits in the network." },
  { date: "Apr 26", day: "Sun", label: "Day 14", chapters: [], activity: "REVIEW WEEK 2 — Chapters 9-16 + Anki", type: "review", tip: "Halfway through the course! Full Anki review. Quiz yourself on weak areas." },

  // WEEK 3
  { date: "Apr 27", day: "Mon", label: "Day 15", chapters: [17], activity: "Ch 17: IAM Solutions", type: "learn", tip: "MFA, SSO, federation, PAM, RBAC vs ABAC — all heavily tested on the exam." },
  { date: "Apr 28", day: "Tue", label: "Day 16", chapters: [18], activity: "Ch 18: Vulnerabilities & Attacks", type: "learn", tip: "XSS, SQLi, CSRF, buffer overflow — understand how each attack works, not just the names." },
  { date: "Apr 29", day: "Wed", label: "Day 17", chapters: [19], activity: "Ch 19: Malicious Activity", type: "learn", tip: "Indicators of compromise, attack indicators, and threat intelligence sources." },
  { date: "Apr 30", day: "Thu", label: "Day 18", chapters: [20, 21], activity: "Ch 20-21: Hardening & Security Techniques", type: "learn", tip: "OS hardening, endpoint protection, network security techniques. Two chapters but they complement each other." },
  { date: "May 1", day: "Fri", label: "Day 19", chapters: [22, 23], activity: "Ch 22-23: Vuln Management & Monitoring", type: "learn", tip: "SIEM, SOAR, scanning tools, and vulnerability lifecycle. Know the difference between each tool type." },
  { date: "May 2", day: "Sat", label: "Day 20", chapters: [24, 25], activity: "Ch 24-25: Incident Response & Investigation", type: "learn", tip: "Memorize IR phases: Preparation → Detection → Containment → Eradication → Recovery → Lessons Learned." },
  { date: "May 3", day: "Sun", label: "Day 21", chapters: [26, 27, 28], activity: "Ch 26-28: Automation, Awareness & Conclusion", type: "learn", tip: "Lighter chapters to finish strong. Automation/SOAR concepts are newer to the exam — pay attention." },

  // FINAL PUSH
  { date: "May 4", day: "Mon", label: "Day 22", chapters: [29], activity: "PRACTICE EXAM #1 — Full 90 min timed", type: "exam", tip: "Take the Dion practice exam under real conditions. 90 questions, 90 minutes, no breaks. Score it." },
  { date: "May 5", day: "Tue", label: "Day 23", chapters: [], activity: "Review weak areas from Practice Exam", type: "review", tip: "Go through every wrong answer. Re-read study guide sections for gaps. Make new Anki cards." },
  { date: "May 6", day: "Wed", label: "Day 24", chapters: [], activity: "PRACTICE EXAM #2 or re-take + targeted review", type: "exam", tip: "If you scored 85%+, do targeted review. If below, take another practice exam and drill weak domains." },
  { date: "May 7", day: "Thu", label: "Day 25", chapters: [], activity: "FINAL REVIEW — Anki + acronyms + ports + PBQs", type: "review", tip: "Light review only. Focus on acronyms and port numbers. Get a good night's sleep tonight!" },
  { date: "May 8", day: "Fri", label: "EXAM", chapters: [], activity: "EXAM DAY", type: "examday", tip: "You've got this! Skip PBQs on first pass, answer all multiple choice, then go back. Trust your prep." },
];

const DOMAIN_COLORS = {
  "Intro": "#6b7280",
  "D1": "#3b82f6",
  "D2": "#ef4444",
  "D3": "#f59e0b",
  "D4": "#10b981",
  "D5": "#8b5cf6",
  "Review": "#6b7280",
  "Exam": "#ec4899",
};

const DOMAIN_NAMES = {
  "D1": "General Security Concepts (12%)",
  "D2": "Threats, Vulns & Mitigations (22%)",
  "D3": "Security Architecture (18%)",
  "D4": "Security Operations (28%)",
  "D5": "Sec Program Mgmt & Oversight (20%)",
};

export default function StudyPlan() {
  const [completed, setCompleted] = useState(() => {
    const init = {};
    SCHEDULE.forEach((d, i) => { if (d.done) init[i] = true; });
    return init;
  });
  const [expandedDay, setExpandedDay] = useState(null);
  const [view, setView] = useState("plan");

  const toggle = (idx) => {
    setCompleted((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedCount = Object.values(completed).filter(Boolean).length;
  const totalDays = SCHEDULE.length;
  const progress = Math.round((completedCount / totalDays) * 100);

  const typeStyles = {
    done: { bg: "rgba(16,185,129,0.06)", border: "rgba(16,185,129,0.2)", icon: "✅" },
    learn: { bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.25)", icon: "📘" },
    review: { bg: "rgba(245,158,11,0.08)", border: "rgba(245,158,11,0.25)", icon: "🔄" },
    exam: { bg: "rgba(139,92,246,0.08)", border: "rgba(139,92,246,0.25)", icon: "📝" },
    examday: { bg: "rgba(16,185,129,0.08)", border: "rgba(16,185,129,0.3)", icon: "🎯" },
  };

  return (
    <div style={{
      fontFamily: "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace",
      maxWidth: 720,
      margin: "0 auto",
      padding: "24px 16px",
      color: "#e2e8f0",
      background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
      minHeight: "100vh",
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#64748b", marginBottom: 8 }}>
          CompTIA Security+ SY0-701
        </div>
        <h1 style={{
          fontSize: 28,
          fontWeight: 800,
          margin: "0 0 4px 0",
          background: "linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          26-Day Battle Plan
        </h1>
        <div style={{ fontSize: 13, color: "#94a3b8" }}>
          Mon Apr 13 → Fri May 8 • Dion Training Udemy Course
        </div>
      </div>

      {/* Stats Bar */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: 12,
        marginBottom: 24,
      }}>
        {[
          { label: "Days Left", value: totalDays - completedCount, color: "#3b82f6" },
          { label: "Progress", value: `${progress}%`, color: "#10b981" },
          { label: "Completed", value: `${completedCount}/${totalDays}`, color: "#8b5cf6" },
        ].map((s) => (
          <div key={s.label} style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 10,
            padding: "14px 12px",
            textAlign: "center",
          }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 10, color: "#64748b", textTransform: "uppercase", letterSpacing: 1.5, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div style={{
        height: 6,
        background: "rgba(255,255,255,0.06)",
        borderRadius: 3,
        marginBottom: 28,
        overflow: "hidden",
      }}>
        <div style={{
          height: "100%",
          width: `${progress}%`,
          background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
          borderRadius: 3,
          transition: "width 0.4s ease",
        }} />
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["plan", "domains"].map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              border: "none",
              fontSize: 12,
              fontWeight: 600,
              fontFamily: "inherit",
              letterSpacing: 1,
              textTransform: "uppercase",
              cursor: "pointer",
              background: view === v ? "rgba(59,130,246,0.2)" : "rgba(255,255,255,0.03)",
              color: view === v ? "#60a5fa" : "#64748b",
              transition: "all 0.2s",
            }}
          >
            {v === "plan" ? "Daily Plan" : "Exam Domains"}
          </button>
        ))}
      </div>

      {view === "domains" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontSize: 11, color: "#64748b", marginBottom: 4, textTransform: "uppercase", letterSpacing: 2 }}>
            Exam Weight by Domain
          </div>
          {Object.entries(DOMAIN_NAMES).map(([key, name]) => {
            const pct = parseInt(name.match(/(\d+)%/)?.[1] || 0);
            return (
              <div key={key} style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 8,
                padding: "12px 14px",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: "#e2e8f0", fontWeight: 600 }}>{name}</span>
                  <span style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: DOMAIN_COLORS[key],
                    background: `${DOMAIN_COLORS[key]}20`,
                    padding: "2px 8px",
                    borderRadius: 4,
                  }}>{key}</span>
                </div>
                <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{
                    height: "100%",
                    width: `${(pct / 28) * 100}%`,
                    background: DOMAIN_COLORS[key],
                    borderRadius: 2,
                  }} />
                </div>
              </div>
            );
          })}
          <div style={{
            marginTop: 12,
            padding: 14,
            background: "rgba(245,158,11,0.06)",
            border: "1px solid rgba(245,158,11,0.15)",
            borderRadius: 8,
            fontSize: 12,
            color: "#fbbf24",
            lineHeight: 1.6,
          }}>
            <strong>Strategy:</strong> Security Operations (D4) is 28% of the exam — nearly a third. Spend extra review time on Chapters 17-26 covering IAM, attacks, hardening, incident response, and monitoring.
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {SCHEDULE.map((day, idx) => {
            const style = typeStyles[day.type];
            const isExpanded = expandedDay === idx;
            const isDone = completed[idx];

            return (
              <div
                key={idx}
                style={{
                  background: isDone ? "rgba(16,185,129,0.06)" : style.bg,
                  border: `1px solid ${isDone ? "rgba(16,185,129,0.2)" : style.border}`,
                  borderRadius: 10,
                  padding: "12px 14px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  opacity: isDone ? 0.65 : 1,
                }}
              >
                <div
                  onClick={() => setExpandedDay(isExpanded ? null : idx)}
                  style={{ display: "flex", alignItems: "center", gap: 10 }}
                >
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{isDone ? "✅" : style.icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: isDone ? "#6b7280" : "#e2e8f0",
                        textDecoration: isDone ? "line-through" : "none",
                      }}>
                        {day.label} — {day.date} ({day.day})
                      </span>
                      <span style={{ fontSize: 10, color: "#64748b" }}>
                        {isExpanded ? "▲" : "▼"}
                      </span>
                    </div>
                    <div style={{
                      fontSize: 11,
                      color: isDone ? "#4b5563" : "#94a3b8",
                      marginTop: 2,
                      textDecoration: isDone ? "line-through" : "none",
                    }}>
                      {day.activity}
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                    {day.chapters.length > 0 && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                        {day.chapters.map((chId) => {
                          const ch = CHAPTERS.find((c) => c.id === chId);
                          return (
                            <span key={chId} style={{
                              fontSize: 10,
                              padding: "3px 8px",
                              borderRadius: 4,
                              background: `${DOMAIN_COLORS[ch.domain]}20`,
                              color: DOMAIN_COLORS[ch.domain],
                              fontWeight: 600,
                            }}>
                              Ch{ch.id}: {ch.name}
                            </span>
                          );
                        })}
                      </div>
                    )}
                    <div style={{
                      fontSize: 11,
                      color: "#fbbf24",
                      background: "rgba(245,158,11,0.06)",
                      padding: "8px 10px",
                      borderRadius: 6,
                      lineHeight: 1.5,
                      marginBottom: 10,
                    }}>
                      💡 {day.tip}
                    </div>
                    {!day.done && (
                      <button
                        onClick={(e) => { e.stopPropagation(); toggle(idx); }}
                        style={{
                          width: "100%",
                          padding: "8px",
                          borderRadius: 6,
                          border: "none",
                          fontSize: 11,
                          fontWeight: 700,
                          fontFamily: "inherit",
                          letterSpacing: 1,
                          textTransform: "uppercase",
                          cursor: "pointer",
                          background: isDone ? "rgba(239,68,68,0.15)" : "rgba(16,185,129,0.15)",
                          color: isDone ? "#f87171" : "#34d399",
                          transition: "all 0.2s",
                        }}
                      >
                        {isDone ? "Mark Incomplete" : "Mark Complete ✓"}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Footer Tips */}
      <div style={{
        marginTop: 28,
        padding: 16,
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 10,
      }}>
        <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10 }}>
          Quick Tips for Exam Day
        </div>
        {[
          "Skip PBQs on first pass — answer all multiple choice first, then go back",
          "You need 750/900 to pass. Aim for 85%+ on practice exams before sitting",
          "No penalty for guessing — never leave a question blank",
          "Watch for distractors and read every word carefully",
        ].map((tip, i) => (
          <div key={i} style={{ fontSize: 11, color: "#94a3b8", lineHeight: 1.6, padding: "3px 0", display: "flex", gap: 8 }}>
            <span style={{ color: "#3b82f6", flexShrink: 0 }}>→</span> {tip}
          </div>
        ))}
      </div>
    </div>
  );
}

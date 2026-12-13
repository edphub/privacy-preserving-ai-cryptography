"use client";

import { useEffect, useMemo, useState } from "react";

type Course = {
  id: string;
  title: string;
  subtitle: string;
  phase: number;
  duration: string;
  topics: string[];
  accent: string;
};

const phases = [
  { id: 1, short: "Foundations", months: "Months 1–3", color: "#9ee6c7", description: "Build fluency in Python, mathematics, systems, security, and cryptographic thinking." },
  { id: 2, short: "AI + Applied Crypto", months: "Months 3–5", color: "#82b8ff", description: "Connect machine learning systems with practical cryptography and secure engineering." },
  { id: 3, short: "Privacy-Preserving AI", months: "Months 5–8", color: "#d3a8ff", description: "Create systems that learn and compute without exposing sensitive raw data." },
  { id: 4, short: "Advanced", months: "Months 8–10", color: "#ffb98d", description: "Explore confidential, post-quantum, and verifiable computing." },
  { id: 5, short: "Commercialization", months: "Months 10–12", color: "#ffe381", description: "Turn technical evidence into a credible portfolio and specialist practice." },
];

const courses: Course[] = [
  { id: "python", title: "CS50P: Python", subtitle: "Harvard University", phase: 1, duration: "10 weeks", topics: ["Programming", "Testing", "OOP"], accent: "#9ee6c7" },
  { id: "math", title: "Mathematics", subtitle: "Crypto + AI foundations", phase: 1, duration: "Ongoing", topics: ["Linear algebra", "Probability", "Number theory"], accent: "#a7d9ff" },
  { id: "linux", title: "Linux & Git", subtitle: "Developer foundations", phase: 1, duration: "3 weeks", topics: ["Terminal", "Networking", "Version control"], accent: "#b9c5ff" },
  { id: "cyber", title: "Cybersecurity", subtitle: "Security architecture", phase: 1, duration: "4 weeks", topics: ["Auth", "Threat models", "Auditability"], accent: "#ffc9a6" },
  { id: "crypto-foundations", title: "Cryptography Fundamentals", subtitle: "Core primitives and key management", phase: 1, duration: "6 weeks", topics: ["Encryption", "Hashing", "Signatures"], accent: "#d7b7ff" },
  { id: "ml", title: "Machine Learning", subtitle: "Models and evaluation", phase: 2, duration: "6 weeks", topics: ["Regression", "Classification", "Clustering"], accent: "#82b8ff" },
  { id: "pytorch", title: "PyTorch & Deep Learning", subtitle: "Train and evaluate neural systems", phase: 2, duration: "6 weeks", topics: ["Neural nets", "Training", "Evaluation"], accent: "#7fcce8" },
  { id: "applied", title: "Applied Cryptography", subtitle: "Production-oriented cryptographic systems", phase: 2, duration: "5 weeks", topics: ["AES", "RSA", "Elliptic curves"], accent: "#abafff" },
  { id: "protocols", title: "Security Protocols", subtitle: "Secure communication and trust", phase: 2, duration: "4 weeks", topics: ["TLS", "PKI", "Certificates"], accent: "#9ad7cb" },
  { id: "ai-security", title: "AI Security", subtitle: "Protect data, models, and access", phase: 2, duration: "5 weeks", topics: ["Data leakage", "Model security", "Controls"], accent: "#ffd18b" },
  { id: "llm", title: "LLM Systems", subtitle: "Secure applied language-model systems", phase: 2, duration: "4 weeks", topics: ["Inference", "Embeddings", "RAG"], accent: "#f5a7c1" },
  { id: "federated", title: "Federated Learning", subtitle: "Flower · PySyft · PyTorch", phase: 3, duration: "6 weeks", topics: ["Aggregation", "Threats", "Collaboration"], accent: "#d3a8ff" },
  { id: "dp", title: "Differential Privacy", subtitle: "Opacus · OpenDP", phase: 3, duration: "4 weeks", topics: ["Privacy budgets", "Noise", "Accounting"], accent: "#f2a9de" },
  { id: "fhe", title: "Homomorphic Encryption", subtitle: "Concrete ML · OpenFHE · TenSEAL", phase: 3, duration: "8 weeks", topics: ["CKKS", "BFV", "Encrypted inference"], accent: "#c7a7ff" },
  { id: "mpc", title: "Secure MPC", subtitle: "MP-SPDZ · CrypTen · SecretFlow", phase: 3, duration: "6 weeks", topics: ["Secret sharing", "Protocols", "Private analytics"], accent: "#a6c8ff" },
  { id: "confidential", title: "Confidential Computing", subtitle: "TEEs and remote attestation", phase: 4, duration: "5 weeks", topics: ["Enclaves", "Attestation", "Confidential AI"], accent: "#ffb98d" },
  { id: "pqc", title: "Post-Quantum Crypto", subtitle: "ML-KEM · ML-DSA · SLH-DSA", phase: 4, duration: "6 weeks", topics: ["Standards", "Migration", "Crypto agility"], accent: "#ffc581" },
  { id: "zk", title: "Zero-Knowledge & Verifiable AI", subtitle: "Proofs and verifiable computation", phase: 4, duration: "8 weeks", topics: ["ZK proofs", "Circuits", "Verification"], accent: "#f3a4a4" },
  { id: "portfolio", title: "Portfolio & Case Studies", subtitle: "Evidence-driven technical storytelling", phase: 5, duration: "6 weeks", topics: ["Demos", "Architecture", "Case studies"], accent: "#ffe381" },
  { id: "services", title: "Specialist Practice", subtitle: "Services, market, and outreach", phase: 5, duration: "6 weeks", topics: ["Offers", "Research", "Partnerships"], accent: "#f4d26f" },
];

const capstones = [
  ["01", "Secure ML application", "Encrypted storage, access control, and audit logging"],
  ["02", "Federated learning prototype", "Collaborative training without centralizing raw records"],
  ["03", "Differential privacy prototype", "Useful aggregate insight with measurable privacy"],
  ["04", "Encrypted inference prototype", "Run predictions while inputs remain protected"],
  ["05", "PQC readiness assessment", "Inventory risk and plan a crypto-agile migration"],
];

export default function Home() {
  const [activePhase, setActivePhase] = useState(0);
  const [query, setQuery] = useState("");
  const [completed, setCompleted] = useState<string[]>([]);
  const [view, setView] = useState<"roadmap" | "projects">("roadmap");

  useEffect(() => {
    const saved = localStorage.getItem("cipherpath-progress");
    if (saved) setCompleted(JSON.parse(saved));
  }, []);

  const toggle = (id: string) => {
    const next = completed.includes(id) ? completed.filter((x) => x !== id) : [...completed, id];
    setCompleted(next);
    localStorage.setItem("cipherpath-progress", JSON.stringify(next));
  };

  const filtered = useMemo(() => courses.filter((course) => {
    const phaseMatch = activePhase === 0 || course.phase === activePhase;
    const haystack = `${course.title} ${course.subtitle} ${course.topics.join(" ")}`.toLowerCase();
    return phaseMatch && haystack.includes(query.toLowerCase());
  }), [activePhase, query]);

  const percent = Math.round((completed.length / courses.length) * 100);
  const selectedPhase = phases.find((p) => p.id === activePhase);

  return (
    <main>
      <aside className="sidebar">
        <div className="brand"><span className="brandMark">C</span><span>CIPHERPATH</span></div>
        <nav aria-label="Primary navigation">
          <button className={view === "roadmap" ? "navItem active" : "navItem"} onClick={() => setView("roadmap")}><span>⌁</span> Learning roadmap</button>
          <button className={view === "projects" ? "navItem active" : "navItem"} onClick={() => setView("projects")}><span>◇</span> Capstone projects</button>
        </nav>
        <div className="sidebarLabel">PHASES</div>
        <div className="phaseNav">
          <button onClick={() => { setActivePhase(0); setView("roadmap"); }} className={activePhase === 0 ? "phaseLink current" : "phaseLink"}>All learning</button>
          {phases.map((phase) => (
            <button key={phase.id} onClick={() => { setActivePhase(phase.id); setView("roadmap"); }} className={activePhase === phase.id ? "phaseLink current" : "phaseLink"}>
              <i style={{ background: phase.color }} /> <span>{phase.short}<small>{phase.months}</small></span>
            </button>
          ))}
        </div>
        <div className="sideProgress">
          <div className="miniRing" style={{ "--progress": `${percent * 3.6}deg` } as React.CSSProperties}><span>{percent}%</span></div>
          <div><strong>Your journey</strong><small>{completed.length} of {courses.length} courses complete</small></div>
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <div className="search"><span>⌕</span><input aria-label="Search courses" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses, tools, or topics" /></div>
          <div className="statusPill"><i /> 2027 ROADMAP</div>
        </header>

        {view === "roadmap" ? <>
          <section className="hero">
            <div className="eyebrow">PRIVACY-PRESERVING AI · APPLIED CRYPTOGRAPHY</div>
            <h1>{selectedPhase ? selectedPhase.short : <>Build systems that keep<br /><em>secrets secret.</em></>}</h1>
            <p>{selectedPhase?.description ?? "A focused 12-month path from foundational code to secure, privacy-preserving AI systems—and a portfolio that proves you can build them."}</p>
            <div className="heroStats">
              <div><strong>12</strong><span>MONTHS</span></div>
              <div><strong>≈700</strong><span>HOURS</span></div>
              <div><strong>5</strong><span>CAPSTONES</span></div>
            </div>
          </section>

          <section className="timeline" aria-label="Roadmap phases">
            {phases.map((phase) => {
              const phaseCourses = courses.filter((c) => c.phase === phase.id);
              const done = phaseCourses.filter((c) => completed.includes(c.id)).length;
              return <button key={phase.id} className={activePhase === phase.id ? "timelineStep selected" : "timelineStep"} onClick={() => setActivePhase(activePhase === phase.id ? 0 : phase.id)}>
                <span className="stepNumber" style={{ borderColor: phase.color }}>{String(phase.id).padStart(2, "0")}</span>
                <span><b>{phase.short}</b><small>{phase.months} · {done}/{phaseCourses.length}</small></span>
              </button>;
            })}
          </section>

          <section className="sectionHead">
            <div><span className="kicker">{activePhase ? `PHASE ${String(activePhase).padStart(2, "0")}` : "FULL CURRICULUM"}</span><h2>{selectedPhase?.short ?? "Courses & learning tracks"}</h2></div>
            <span className="resultCount">{filtered.length} tracks</span>
          </section>

          <section className="courseGrid">
            {filtered.map((course) => {
              const isDone = completed.includes(course.id);
              return <article className={isDone ? "courseCard completed" : "courseCard"} key={course.id}>
                <div className="cardTop"><span className="courseIcon" style={{ background: course.accent }}>{course.title.charAt(0)}</span><button className="check" aria-label={`Mark ${course.title} complete`} aria-pressed={isDone} onClick={() => toggle(course.id)}>{isDone ? "✓" : ""}</button></div>
                <div className="phaseTag">PHASE {course.phase}</div>
                <h3>{course.title}</h3><p>{course.subtitle}</p>
                <div className="tags">{course.topics.map((topic) => <span key={topic}>{topic}</span>)}</div>
                <div className="cardFoot"><span>{course.duration}</span><span>{isDone ? "Completed" : "Ready to begin"} →</span></div>
              </article>;
            })}
          </section>
          {filtered.length === 0 && <div className="empty">No learning tracks match “{query}”.</div>}
        </> : <>
          <section className="hero projectHero"><div className="eyebrow">BUILD · DOCUMENT · DEMONSTRATE</div><h1>Proof over <em>promises.</em></h1><p>Five capstones turn the curriculum into credible evidence. Each project includes an architecture, threat model, reproducible setup, evaluation, and concise case study.</p></section>
          <section className="projectList">
            {capstones.map(([n, title, description], index) => <article key={n}>
              <span className="projectNumber">{n}</span><div><span className="projectPhase">CAPSTONE · {index < 1 ? "CORE" : index < 4 ? "PRIVACY" : "ADVANCED"}</span><h2>{title}</h2><p>{description}</p></div><span className="projectArrow">↗</span>
            </article>)}
          </section>
        </>}
        <footer><span>CIPHERPATH · LEARNING COMMAND CENTER</span><span>Progress stays on this device</span></footer>
      </section>
    </main>
  );
}

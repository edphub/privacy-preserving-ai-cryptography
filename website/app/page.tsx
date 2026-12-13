"use client";

import { useEffect, useMemo, useState } from "react";
import PythonPracticeLab from "./PythonPracticeLab";

type Course = {
  id: string;
  title: string;
  subtitle: string;
  phase: number;
  duration: string;
  topics: string[];
  accent: string;
};

type CourseResource = { title: string; kind: "Video" | "Lesson" | "Lab" | "Guide"; url: string };
type CourseDetail = { summary: string; startUrl: string; resources: CourseResource[] };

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

const courseDetails: Record<string, CourseDetail> = {
  python: { summary: "Learn Python by writing real programs, testing them, and finishing with your own final project.", startUrl: "https://cs50.harvard.edu/python/", resources: [
    { title: "Functions and variables", kind: "Video", url: "https://cs50.harvard.edu/python/weeks/0/" }, { title: "Conditionals and loops", kind: "Video", url: "https://cs50.harvard.edu/python/weeks/1/" }, { title: "Exceptions and libraries", kind: "Video", url: "https://cs50.harvard.edu/python/weeks/3/" }, { title: "Unit tests and file I/O", kind: "Video", url: "https://cs50.harvard.edu/python/weeks/5/" }, { title: "Regular expressions and OOP", kind: "Video", url: "https://cs50.harvard.edu/python/weeks/7/" },
  ] },
  math: { summary: "Build the proof, probability, graph, and number-theory intuition used throughout cryptography and machine learning.", startUrl: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/", resources: [
    { title: "Introduction and proofs", kind: "Video", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/video_galleries/video-lectures/" }, { title: "Induction and number theory", kind: "Video", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/video_galleries/video-lectures/" }, { title: "Graphs, sums, and recurrences", kind: "Video", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/video_galleries/video-lectures/" }, { title: "Counting and probability", kind: "Video", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/video_galleries/video-lectures/" },
  ] },
  linux: { summary: "Become comfortable with the command line and the Git workflow used to build, review, and ship every project in this roadmap.", startUrl: "https://skills.github.com/", resources: [
    { title: "Introduction to GitHub", kind: "Lab", url: "https://github.com/skills/introduction-to-github" }, { title: "Communicate using Markdown", kind: "Lab", url: "https://github.com/skills/communicate-using-markdown" }, { title: "Review pull requests", kind: "Lab", url: "https://github.com/skills/review-pull-requests" }, { title: "Git videos and visual guides", kind: "Video", url: "https://git-scm.com/videos" },
  ] },
  cyber: { summary: "Learn to secure accounts, data, systems, and software while treating privacy as an engineering requirement.", startUrl: "https://cs50.harvard.edu/cybersecurity/", resources: [
    { title: "Securing accounts", kind: "Video", url: "https://cs50.harvard.edu/cybersecurity/weeks/0/" }, { title: "Securing data", kind: "Video", url: "https://cs50.harvard.edu/cybersecurity/weeks/1/" }, { title: "Securing systems", kind: "Video", url: "https://cs50.harvard.edu/cybersecurity/weeks/2/" }, { title: "Securing software", kind: "Video", url: "https://cs50.harvard.edu/cybersecurity/weeks/3/" }, { title: "Preserving privacy", kind: "Video", url: "https://cs50.harvard.edu/cybersecurity/weeks/4/" },
  ] },
  "crypto-foundations": { summary: "Understand the core primitives behind modern secure systems before moving into production protocols.", startUrl: "https://crypto.stanford.edu/~dabo/courses/OnlineCrypto/", resources: [
    { title: "Stream ciphers and semantic security", kind: "Video", url: "https://crypto.stanford.edu/~dabo/courses/OnlineCrypto/" }, { title: "Block ciphers and authenticated encryption", kind: "Video", url: "https://crypto.stanford.edu/~dabo/courses/OnlineCrypto/" }, { title: "Message integrity and hash functions", kind: "Video", url: "https://crypto.stanford.edu/~dabo/courses/OnlineCrypto/" }, { title: "Key exchange and public-key encryption", kind: "Video", url: "https://crypto.stanford.edu/~dabo/courses/OnlineCrypto/" },
  ] },
  ml: { summary: "Move from model basics to responsible evaluation with interactive explanations and hands-on exercises.", startUrl: "https://developers.google.com/machine-learning/crash-course", resources: [
    { title: "Linear and logistic regression", kind: "Lesson", url: "https://developers.google.com/machine-learning/crash-course/linear-regression" }, { title: "Classification", kind: "Lesson", url: "https://developers.google.com/machine-learning/crash-course/classification" }, { title: "Generalization and overfitting", kind: "Lesson", url: "https://developers.google.com/machine-learning/crash-course/overfitting" }, { title: "Neural networks", kind: "Lesson", url: "https://developers.google.com/machine-learning/crash-course/neural-networks" }, { title: "Practice exercises", kind: "Lab", url: "https://developers.google.com/machine-learning/crash-course/exercises" },
  ] },
  pytorch: { summary: "Build, train, debug, and interpret neural networks using PyTorch's official video-backed beginner series.", startUrl: "https://docs.pytorch.org/tutorials/beginner/introyt/introyt1_tutorial.html", resources: [
    { title: "Introduction to PyTorch", kind: "Video", url: "https://docs.pytorch.org/tutorials/beginner/introyt/introyt1_tutorial.html" }, { title: "Tensors and autograd", kind: "Video", url: "https://docs.pytorch.org/tutorials/beginner/introyt/autogradyt_tutorial.html" }, { title: "Building models", kind: "Video", url: "https://docs.pytorch.org/tutorials/beginner/introyt/modelsyt_tutorial.html" }, { title: "The training loop", kind: "Video", url: "https://docs.pytorch.org/tutorials/beginner/introyt/trainingyt_tutorial.html" },
  ] },
  applied: { summary: "Translate primitives into secure constructions, implementation decisions, and practical threat models.", startUrl: "https://crypto.stanford.edu/~dabo/courses/OnlineCrypto/", resources: [
    { title: "Authenticated encryption", kind: "Video", url: "https://crypto.stanford.edu/~dabo/courses/OnlineCrypto/" }, { title: "Public-key systems", kind: "Video", url: "https://crypto.stanford.edu/~dabo/courses/OnlineCrypto/" }, { title: "Digital signatures", kind: "Video", url: "https://crypto.stanford.edu/~dabo/courses/OnlineCrypto/" }, { title: "Cryptographic attacks and defenses", kind: "Video", url: "https://crypto.stanford.edu/~dabo/courses/OnlineCrypto/" },
  ] },
  protocols: { summary: "See how TLS, certificates, and public-key infrastructure establish trust across untrusted networks.", startUrl: "https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/", resources: [
    { title: "How TLS works", kind: "Lesson", url: "https://www.cloudflare.com/learning/ssl/what-is-ssl/" }, { title: "The TLS handshake", kind: "Lesson", url: "https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/" }, { title: "Public-key infrastructure", kind: "Lesson", url: "https://www.cloudflare.com/learning/ssl/what-is-pki/" }, { title: "Certificate authorities", kind: "Lesson", url: "https://www.cloudflare.com/learning/ssl/what-is-a-certificate-authority/" },
  ] },
  "ai-security": { summary: "Threat-model AI applications and apply practical controls to prompts, data, models, tools, and outputs.", startUrl: "https://genai.owasp.org/initiatives/top-10-for-llm-and-genai/", resources: [
    { title: "Prompt injection", kind: "Guide", url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/" }, { title: "Sensitive information disclosure", kind: "Guide", url: "https://genai.owasp.org/llmrisk/llm02-sensitive-information-disclosure/" }, { title: "Supply chain and data poisoning", kind: "Guide", url: "https://genai.owasp.org/initiatives/top-10-for-llm-and-genai/" }, { title: "Excessive agency and output handling", kind: "Guide", url: "https://genai.owasp.org/initiatives/top-10-for-llm-and-genai/" },
  ] },
  llm: { summary: "Learn the transformer, tokenization, fine-tuning, and application patterns behind modern LLM systems.", startUrl: "https://huggingface.co/learn/llm-course/chapter1/1", resources: [
    { title: "Transformer models", kind: "Video", url: "https://huggingface.co/learn/llm-course/chapter1/4" }, { title: "Using Transformers", kind: "Lesson", url: "https://huggingface.co/learn/llm-course/chapter2/1" }, { title: "Tokenizers and datasets", kind: "Lesson", url: "https://huggingface.co/learn/llm-course/chapter3/1" }, { title: "Sharing models and demos", kind: "Lab", url: "https://huggingface.co/learn/llm-course/chapter4/1" },
  ] },
  federated: { summary: "Train models across multiple data owners without collecting their raw data in one central location.", startUrl: "https://flower.ai/docs/framework/tutorial-series-what-is-federated-learning.html", resources: [
    { title: "What is federated learning?", kind: "Lesson", url: "https://flower.ai/docs/framework/tutorial-series-what-is-federated-learning.html" }, { title: "Get started with Flower", kind: "Lab", url: "https://flower.ai/docs/framework/tutorial-series-get-started-with-flower-pytorch.html" }, { title: "Build a Flower app", kind: "Lab", url: "https://flower.ai/docs/framework/tutorial-series-build-a-strategy-from-scratch-pytorch.html" }, { title: "Strategies, privacy, and security", kind: "Guide", url: "https://flower.ai/docs/framework/index.html" },
  ] },
  dp: { summary: "Measure privacy loss, add calibrated noise, and train useful models with formal privacy guarantees.", startUrl: "https://learning.opendp.org/", resources: [
    { title: "OpenDP learning collection", kind: "Video", url: "https://learning.opendp.org/" }, { title: "Opacus tutorial collection", kind: "Video", url: "https://opacus.ai/tutorials/" }, { title: "Private image classifier", kind: "Lab", url: "https://opacus.ai/tutorials/building_image_classifier" }, { title: "Private text classifier", kind: "Lab", url: "https://opacus.ai/tutorials/building_text_classifier" },
  ] },
  fhe: { summary: "Explore encrypted computation and learn how to run machine-learning inference while inputs stay protected.", startUrl: "https://docs.zama.ai/concrete-ml", resources: [
    { title: "Concrete ML introduction", kind: "Guide", url: "https://docs.zama.ai/concrete-ml" }, { title: "Built-in models", kind: "Lab", url: "https://docs.zama.ai/concrete-ml/built-in-models/linear" }, { title: "Quantized neural networks", kind: "Lab", url: "https://docs.zama.ai/concrete-ml/deep-learning/fhe_assistant" }, { title: "Encrypted deployment", kind: "Guide", url: "https://docs.zama.ai/concrete-ml/guides/client_server" },
  ] },
  mpc: { summary: "Compute jointly over private inputs using secret sharing, secure protocols, and reproducible experiments.", startUrl: "https://mp-spdz.readthedocs.io/en/latest/readme.html", resources: [
    { title: "MPC security models", kind: "Guide", url: "https://mp-spdz.readthedocs.io/en/latest/readme.html" }, { title: "Install and run MP-SPDZ", kind: "Lab", url: "https://mp-spdz.readthedocs.io/en/latest/readme.html#tl-dr-source-distribution-on-linux-or-macos" }, { title: "Two-party computation", kind: "Lab", url: "https://mp-spdz.readthedocs.io/en/latest/readme.html#two-party-computation" }, { title: "Protocols and benchmarking", kind: "Guide", url: "https://mp-spdz.readthedocs.io/en/latest/readme.html" },
  ] },
  confidential: { summary: "Understand trusted execution environments, attestation, and how confidential computing protects data in use.", startUrl: "https://learn.microsoft.com/en-us/azure/confidential-computing/overview", resources: [
    { title: "Confidential computing overview", kind: "Lesson", url: "https://learn.microsoft.com/en-us/azure/confidential-computing/overview" }, { title: "Trusted execution environments", kind: "Lesson", url: "https://learn.microsoft.com/en-us/azure/confidential-computing/trusted-execution-environment" }, { title: "Attestation concepts", kind: "Guide", url: "https://learn.microsoft.com/en-us/azure/attestation/overview" }, { title: "Confidential AI", kind: "Guide", url: "https://learn.microsoft.com/en-us/azure/confidential-computing/ai" },
  ] },
  pqc: { summary: "Study the new NIST standards and build a practical migration plan for quantum-vulnerable systems.", startUrl: "https://www.nist.gov/pqcrypto", resources: [
    { title: "Post-quantum cryptography project", kind: "Guide", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" }, { title: "ML-KEM standard", kind: "Guide", url: "https://csrc.nist.gov/pubs/fips/203/final" }, { title: "ML-DSA standard", kind: "Guide", url: "https://csrc.nist.gov/pubs/fips/204/final" }, { title: "SLH-DSA standard", kind: "Guide", url: "https://csrc.nist.gov/pubs/fips/205/final" },
  ] },
  zk: { summary: "Learn how zero-knowledge proofs establish correctness without revealing the private witness behind a computation.", startUrl: "https://zkhack.dev/whiteboard/", resources: [
    { title: "ZK fundamentals", kind: "Video", url: "https://zkhack.dev/whiteboard/" }, { title: "Arithmetic circuits", kind: "Video", url: "https://zkhack.dev/whiteboard/" }, { title: "Polynomial commitments", kind: "Video", url: "https://zkhack.dev/whiteboard/" }, { title: "SNARKs and STARKs", kind: "Video", url: "https://zkhack.dev/whiteboard/" },
  ] },
  portfolio: { summary: "Package your work as reproducible demos, clear architecture decisions, and concise evidence-led case studies.", startUrl: "https://skills.github.com/", resources: [
    { title: "GitHub Pages", kind: "Lab", url: "https://github.com/skills/github-pages" }, { title: "Release-based workflows", kind: "Lab", url: "https://github.com/skills/release-based-workflow" }, { title: "Technical writing fundamentals", kind: "Lesson", url: "https://developers.google.com/tech-writing/one" }, { title: "Project documentation", kind: "Guide", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes" },
  ] },
  services: { summary: "Shape specialist expertise into a focused offer, validate demand, and build a repeatable outreach practice.", startUrl: "https://www.startupschool.org/", resources: [
    { title: "Startup School curriculum", kind: "Video", url: "https://www.startupschool.org/" }, { title: "Customer discovery", kind: "Video", url: "https://www.ycombinator.com/library" }, { title: "Positioning and pricing", kind: "Video", url: "https://www.ycombinator.com/library" }, { title: "Outreach and partnerships", kind: "Video", url: "https://www.ycombinator.com/library" },
  ] },
};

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
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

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
  const selectedCourse = courses.find((course) => course.id === selectedCourseId);
  const selectedDetail = selectedCourseId ? courseDetails[selectedCourseId] : null;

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
              return <article className={isDone ? "courseCard completed" : "courseCard"} key={course.id} onClick={() => setSelectedCourseId(course.id)}>
                <div className="cardTop"><span className="courseIcon" style={{ background: course.accent }}>{course.title.charAt(0)}</span><button className="check" aria-label={`Mark ${course.title} complete`} aria-pressed={isDone} onClick={(event) => { event.stopPropagation(); toggle(course.id); }}>{isDone ? "✓" : ""}</button></div>
                <div className="phaseTag">PHASE {course.phase}</div>
                <h3>{course.title}</h3><p>{course.subtitle}</p>
                <div className="tags">{course.topics.map((topic) => <span key={topic}>{topic}</span>)}</div>
                <div className="cardFoot"><span>{course.duration}</span><button onClick={() => setSelectedCourseId(course.id)}>{isDone ? "Review course" : "Start course"} →</button></div>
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
      {selectedCourse && selectedDetail && <div className="courseOverlay" onClick={() => setSelectedCourseId(null)}>
        <section className={selectedCourse.id === "python" ? "coursePanel pythonPanel" : "coursePanel"} role="dialog" aria-modal="true" aria-labelledby="course-title" onClick={(event) => event.stopPropagation()}>
          <div className="panelTop"><span className="courseIcon large" style={{ background: selectedCourse.accent }}>{selectedCourse.title.charAt(0)}</span><button className="panelClose" aria-label="Close course details" onClick={() => setSelectedCourseId(null)}>×</button></div>
          <span className="panelPhase">PHASE {selectedCourse.phase} · {selectedCourse.duration}</span>
          <h2 id="course-title">{selectedCourse.title}</h2>
          <p className="panelProvider">{selectedCourse.subtitle}</p>
          <p className="panelSummary">{selectedDetail.summary}</p>
          <a className="startButton" href={selectedDetail.startUrl} target="_blank" rel="noreferrer">Start course now <span>↗</span></a>
          {selectedCourse.id === "python" && <PythonPracticeLab />}
          <div className="contentsHead"><span>COURSE CONTENTS</span><span>{selectedDetail.resources.length} modules</span></div>
          <div className="resourceList">{selectedDetail.resources.map((resource, index) => <a key={`${resource.title}-${index}`} href={resource.url} target="_blank" rel="noreferrer">
            <span className="resourceNumber">{String(index + 1).padStart(2, "0")}</span><span className="resourceTitle"><small>{resource.kind}</small><strong>{resource.title}</strong></span><span className="resourceArrow">↗</span>
          </a>)}</div>
        </section>
      </div>}
    </main>
  );
}

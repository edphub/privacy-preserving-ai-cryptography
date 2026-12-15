"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

type Exercise = {
  id: string;
  title: string;
  level: "Beginner" | "Builder" | "Advanced" | "Hero";
  week: string;
  time: string;
  brief: string;
  requirements: string[];
  inputs: string;
  outputs: string;
  concepts: string[];
  tests: string[];
  source?: { label: string; url: string };
};

const exercises: Exercise[] = [
  { id: "receipt-splitter", title: "Smart receipt splitter", level: "Beginner", week: "Week 0", time: "45–60 min", brief: "Build a command-line tool that splits a restaurant bill fairly, including tax, tip, and an optional unequal-share weighting.", requirements: ["Accept subtotal, tax rate, tip rate, party size, and optional weights", "Reject negative values and a party size below one", "Round currency predictably and explain any leftover cent"], inputs: "Decimal amounts, percentage rates, integer party size, optional comma-separated weights.", outputs: "A clear per-person breakdown whose shares add up to the final bill.", concepts: ["Variables", "Functions", "Decimal arithmetic", "Input validation"], tests: ["A normal four-person bill", "Zero tip", "One person", "Unequal weights", "Invalid text and negative totals"] },
  { id: "password-auditor", title: "Password strength auditor", level: "Beginner", week: "Week 1", time: "60–75 min", brief: "Create a local password checker that scores structure without storing or transmitting the password.", requirements: ["Check length, character variety, repetition, and common patterns", "Return specific improvement advice", "Never print or save the original password"], inputs: "A password entered privately by the user.", outputs: "A score, risk label, and actionable recommendations.", concepts: ["Conditionals", "Strings", "Boolean logic", "Privacy by design"], tests: ["Empty password", "Very long password", "Common password", "Unicode characters", "Repeated sequence"] },
  { id: "habit-streak", title: "Habit streak tracker", level: "Beginner", week: "Week 2", time: "75–90 min", brief: "Analyze a list of dated check-ins and calculate current streak, longest streak, and missed days.", requirements: ["Parse ISO-formatted dates", "Remove duplicate entries", "Handle unsorted input", "Calculate consecutive-day streaks"], inputs: "A list of YYYY-MM-DD check-in dates.", outputs: "Current streak, longest streak, total active days, and missing dates.", concepts: ["Loops", "Lists", "Sets", "Dates"], tests: ["No entries", "One entry", "Duplicate dates", "Unsorted dates", "Leap day and year boundary"], source: { label: "Inspired by 30 Days of Python", url: "https://github.com/Asabeneh/30-Days-Of-Python" } },
  { id: "delivery-estimator", title: "Delivery price estimator", level: "Beginner", week: "Week 3", time: "90 min", brief: "Model a courier quote using distance, parcel weight, delivery speed, and service-area rules.", requirements: ["Separate pricing rules into functions", "Raise and handle meaningful exceptions", "Offer the user another attempt after invalid input"], inputs: "Distance, weight, service tier, and destination zone.", outputs: "Itemized quote or a useful validation message.", concepts: ["Exceptions", "Functions", "Rule tables", "Boundary values"], tests: ["Exact weight boundary", "Unknown service tier", "Outside service area", "Zero distance", "Non-numeric input"] },
  { id: "expense-ledger", title: "Personal expense ledger", level: "Builder", week: "Week 4", time: "2–3 hrs", brief: "Build a CLI expense ledger that records purchases and produces monthly category summaries.", requirements: ["Add, list, filter, edit, and delete entries", "Store timestamps and normalized categories", "Import and export CSV", "Provide monthly totals and percentages"], inputs: "Date, description, category, amount, and optional notes.", outputs: "Persistent CSV data and readable summary reports.", concepts: ["Libraries", "CSV", "Command-line interfaces", "Aggregation"], tests: ["Empty ledger", "Malformed CSV row", "Refund as negative amount", "Month with no entries", "Large dataset"] },
  { id: "access-log", title: "Security access-log analyzer", level: "Builder", week: "Week 5", time: "2–3 hrs", brief: "Analyze web access logs to find failed-login spikes, suspicious IP addresses, and unusual request patterns.", requirements: ["Parse a documented log format", "Count events by IP and time window", "Flag configurable thresholds", "Write unit tests before refactoring"], inputs: "A text log file and alert thresholds.", outputs: "A ranked incident summary with evidence for every alert.", concepts: ["File I/O", "pytest", "Dictionaries", "Security analysis"], tests: ["Empty file", "Malformed line", "Events exactly at threshold", "Repeated IPs", "Mixed timestamps"] },
  { id: "contact-cleaner", title: "Contact-data cleaner", level: "Builder", week: "Week 6", time: "2–4 hrs", brief: "Clean a messy contact export while preserving an audit trail of every change.", requirements: ["Normalize names, phone numbers, and emails", "Detect likely duplicates without silently merging", "Create cleaned and rejected CSV files", "Record a reason for each rejected row"], inputs: "A CSV export containing inconsistent contact data.", outputs: "Cleaned CSV, rejected CSV, and summary statistics.", concepts: ["CSV", "Regular expressions", "Data quality", "Auditability"], tests: ["Missing header", "International phone", "Uppercase email", "Quoted comma", "Near-duplicate contacts"] },
  { id: "inventory-system", title: "Small-business inventory system", level: "Builder", week: "Week 7", time: "4–6 hrs", brief: "Model products, stock movements, and reorder alerts for a small shop.", requirements: ["Use classes for products and stock transactions", "Prevent stock from becoming negative", "Calculate inventory value", "Persist and reload state"], inputs: "Product records and purchase, sale, return, or adjustment transactions.", outputs: "Current inventory, valuation, movement history, and reorder alerts.", concepts: ["OOP", "Properties", "Serialization", "Domain modeling"], tests: ["Sale beyond available stock", "Duplicate SKU", "Return", "Zero-price item", "Corrupt saved state"] },
  { id: "api-monitor", title: "Resilient API status monitor", level: "Advanced", week: "Week 8", time: "4–6 hrs", brief: "Monitor a list of HTTP endpoints and produce reliable availability statistics without crashing on network failures.", requirements: ["Use timeouts and bounded retries", "Record latency and status", "Apply exponential backoff", "Generate a JSON and human-readable report"], inputs: "Endpoint list, timeout, retry count, and sampling interval.", outputs: "Availability, latency percentiles, error categories, and run metadata.", concepts: ["HTTP", "JSON", "Retries", "Statistics"], tests: ["Timeout", "Invalid URL", "Server error", "Rate limit", "Mixed successful and failed samples"] },
  { id: "bank-reconciler", title: "Bank statement reconciler", level: "Advanced", week: "Week 9", time: "5–8 hrs", brief: "Match bank transactions against an internal ledger and explain every unmatched or ambiguous record.", requirements: ["Normalize two different CSV schemas", "Match exact and near-equal records", "Never hide ambiguous matches", "Produce a reconciliation report and audit log"], inputs: "Bank CSV, ledger CSV, date tolerance, and amount tolerance.", outputs: "Matched pairs, unmatched records, ambiguous candidates, and totals.", concepts: ["Algorithms", "Decimal", "Dataclasses", "Reconciliation"], tests: ["Duplicate amounts", "Date tolerance boundary", "Currency precision", "Missing record", "Ambiguous candidates"] },
  { id: "private-notes", title: "Private notes vault", level: "Advanced", week: "Capstone prep", time: "6–10 hrs", brief: "Create a local notes application that encrypts content at rest and makes its security assumptions explicit.", requirements: ["Use a maintained cryptography library—do not invent encryption", "Derive keys from a passphrase with a standard KDF", "Authenticate encrypted data", "Define a threat model and safe failure behavior"], inputs: "Passphrase, note title, note body, and vault action.", outputs: "Authenticated encrypted storage and clear success or failure messages.", concepts: ["Packages", "Encryption", "Key derivation", "Threat modeling"], tests: ["Wrong passphrase", "Tampered ciphertext", "Empty note", "Unicode", "Interrupted write"] },
  { id: "privacy-profiler", title: "Privacy-aware dataset profiler", level: "Hero", week: "Final project", time: "10–15 hrs", brief: "Profile a sensitive CSV dataset without exposing raw records, then generate a shareable risk and quality report.", requirements: ["Detect direct identifiers and risky quasi-identifiers", "Report only aggregates above a minimum group size", "Redact sampled values by default", "Create HTML and JSON reports", "Document limitations and ethical risks"], inputs: "CSV dataset, schema hints, minimum group size, and output directory.", outputs: "A privacy-conscious profile, risk findings, validation results, and reproducible documentation.", concepts: ["Architecture", "Privacy", "Testing", "Documentation", "Packaging"], tests: ["Tiny groups", "Missing values", "High-cardinality column", "Mixed types", "Malformed input", "Large file"] },
  { id: "backup-verifier", title: "Backup integrity verifier", level: "Advanced", week: "Extension 1", time: "4–6 hrs", brief: "Verify that important files were copied correctly and detect later changes without opening or exposing their contents.", requirements: ["Walk nested directories safely", "Generate and compare SHA-256 manifests", "Report missing, new, and modified files", "Handle unreadable files without stopping the scan"], inputs: "Source directory, backup directory, ignore rules, and previous manifest.", outputs: "Integrity report, updated manifest, and explicit scan errors.", concepts: ["pathlib", "Hashing", "Generators", "File systems"], tests: ["Empty directory", "Nested files", "Renamed file", "Permission error", "Large binary file"] },
  { id: "sqlite-tasks", title: "SQLite team task manager", level: "Advanced", week: "Extension 2", time: "6–8 hrs", brief: "Replace fragile flat-file storage with a transactional task database for a small project team.", requirements: ["Create projects, tasks, owners, and status history", "Use parameterized SQL only", "Support filters and due-date reports", "Make multi-step updates atomic"], inputs: "Task commands, people, dates, priorities, and status changes.", outputs: "Persistent database, filtered reports, and an auditable status history.", concepts: ["SQLite", "SQL", "Transactions", "Schema design"], tests: ["Duplicate task", "Unknown owner", "Rollback on failure", "Overdue boundary", "Concurrent reads"] },
  { id: "async-monitor", title: "Concurrent service monitor", level: "Advanced", week: "Extension 3", time: "6–8 hrs", brief: "Scale your endpoint monitor to check many services efficiently while respecting concurrency and rate limits.", requirements: ["Use async I/O with a concurrency limit", "Cancel cleanly", "Apply per-host rate controls", "Compare sequential and concurrent performance"], inputs: "Service list, concurrency limit, timeout, and retry policy.", outputs: "Availability report, timing comparison, and structured error log.", concepts: ["asyncio", "Concurrency", "Cancellation", "Performance"], tests: ["Slow service", "Cancellation", "Concurrency limit", "Mixed hosts", "All services unavailable"] },
  { id: "config-manager", title: "Secure configuration manager", level: "Advanced", week: "Extension 4", time: "6–9 hrs", brief: "Design a tool that combines defaults, configuration files, environment variables, and secrets without accidentally leaking sensitive values.", requirements: ["Define clear precedence rules", "Validate values against a schema", "Redact secrets from logs and errors", "Explain safe local secret storage"], inputs: "Defaults, TOML configuration, environment variables, and command-line overrides.", outputs: "Validated runtime configuration with a redacted diagnostic view.", concepts: ["Configuration", "Environment", "Validation", "Secret handling"], tests: ["Missing required key", "Invalid type", "Precedence conflict", "Secret in exception", "Unknown setting"] },
  { id: "package-release", title: "Publishable Python CLI package", level: "Hero", week: "Extension 5", time: "8–12 hrs", brief: "Turn one earlier project into a polished command-line package another developer can install and use.", requirements: ["Use a src layout and pyproject.toml", "Expose a console command", "Add type hints, tests, and documentation", "Build distributions and test installation in a clean environment"], inputs: "One completed project and its public interface.", outputs: "Installable wheel, source distribution, versioned changelog, and usage guide.", concepts: ["Packaging", "Typing", "CLI design", "Semantic versioning"], tests: ["Clean install", "Help command", "Invalid arguments", "Version output", "Supported Python versions"] },
  { id: "data-pipeline", title: "Resilient data ingestion pipeline", level: "Hero", week: "Extension 6", time: "10–14 hrs", brief: "Process recurring data drops reliably, even when files are duplicated, malformed, or only partially valid.", requirements: ["Make processing idempotent", "Validate rows before transformation", "Quarantine failures with reasons", "Record run metrics and lineage", "Resume safely after interruption"], inputs: "Incoming CSV/JSON files, validation rules, and run configuration.", outputs: "Normalized dataset, quarantine area, lineage manifest, and run report.", concepts: ["ETL", "Idempotency", "Observability", "Recovery"], tests: ["Duplicate file", "Partial corruption", "Interrupted run", "Schema change", "No new data"] },
  { id: "plugin-automation", title: "Extensible automation engine", level: "Hero", week: "Extension 7", time: "12–16 hrs", brief: "Build an automation runner that discovers independent plugins, schedules tasks, and isolates failures so one broken job does not stop the system.", requirements: ["Define a small plugin interface", "Discover plugins dynamically", "Validate plugin configuration", "Capture per-job results and failures", "Support dry-run mode"], inputs: "Plugin modules, schedules, job configuration, and runtime context.", outputs: "Execution plan, job results, structured logs, and failure summary.", concepts: ["Protocols", "Plugins", "Scheduling", "Dependency injection"], tests: ["Missing plugin", "Plugin exception", "Invalid configuration", "Dry run", "Two jobs with same schedule"] },
  { id: "privacy-toolkit", title: "Personal privacy engineering toolkit", level: "Hero", week: "Mastery capstone", time: "18–25 hrs", brief: "Combine your strongest earlier tools into a cohesive application that helps a user inspect, minimize, and protect sensitive local data.", requirements: ["Choose a clear user and threat model", "Integrate at least three earlier capabilities", "Provide safe defaults and reversible actions", "Include automated tests and a security review", "Package, document, and publish a reproducible release"], inputs: "User-selected files, privacy policy, scan settings, and explicit actions.", outputs: "Local-first toolkit, privacy report, test evidence, threat model, and release documentation.", concepts: ["System design", "Privacy engineering", "Integration", "Release management"], tests: ["No sensitive data", "Large dataset", "Interrupted operation", "Unsafe request", "Upgrade from prior version"] },
];

const exerciseNarratives: Record<string, string> = {
  "receipt-splitter": "You are helping a neighborhood café replace handwritten bill calculations. Groups often split meals unevenly, and staff lose time resolving rounding disputes. Your program must turn a subtotal and the group’s choices into a transparent, exact breakdown that every diner can understand.",
  "password-auditor": "A community organization wants to help volunteers choose safer passwords, but it refuses to collect or store anyone’s secrets. You have been asked to build a local-only advisor that explains weaknesses without exposing the password it is examining.",
  "habit-streak": "A wellness coach receives messy check-in dates from clients and needs trustworthy streak statistics. Dates may be duplicated, missing, or out of order. Your job is to turn that imperfect history into an honest view of consistency without inventing activity that did not happen.",
  "delivery-estimator": "A small courier company still calculates quotes by hand. Customers need an immediate price, but the rules change by distance, weight, zone, and delivery speed. Build a calculator that applies those rules consistently and explains why an order cannot be accepted.",
  "expense-ledger": "A freelancer wants to understand where money goes without sending financial data to a cloud service. Build a local ledger that makes daily entry quick and produces useful monthly summaries while keeping the underlying records portable.",
  "access-log": "After several suspicious login attempts, a small nonprofit has thousands of raw server log lines but no security dashboard. Your analyzer must surface the most important patterns, preserve the evidence behind each alert, and remain useful when some log lines are damaged.",
  "contact-cleaner": "A volunteer group is migrating years of contacts from multiple spreadsheets. The export contains inconsistent names, broken addresses, and likely duplicates. Clean what can be trusted, quarantine what cannot, and leave an audit trail so no person disappears silently.",
  "inventory-system": "A family-run shop discovers stock problems only when a customer reaches the counter. Model the real movement of products—purchases, sales, returns, and corrections—so the owner can see what is available, what it is worth, and what must be reordered.",
  "api-monitor": "A startup depends on several external services and usually learns about outages from customers. Build a cautious monitor that measures availability and latency, survives network failures, and produces evidence the team can use during an incident review.",
  "bank-reconciler": "A bookkeeper spends hours comparing a bank export with an internal ledger. Similar dates and repeated amounts make automatic matching risky. Create a reconciler that saves time while clearly separating confident matches from records that still require human judgment.",
  "private-notes": "A researcher keeps sensitive interview notes on a laptop and wants protection if the device or backup is copied. Build a local vault using established cryptography, then document precisely what it protects and what threats remain outside its scope.",
  "privacy-profiler": "A data team must understand a sensitive dataset before sharing any report. Even sample values or tiny groups could identify people. Create a profiler that reveals quality and privacy risks through safe aggregates while refusing to expose raw records by default.",
  "backup-verifier": "An independent journalist keeps multiple backups but has no way to know whether every file was copied correctly or changed later. Build a verifier that compares content fingerprints and reports differences without reading private content into logs.",
  "sqlite-tasks": "A growing project team has outgrown a shared CSV task list. Edits collide, history disappears, and reports are unreliable. Design a small transactional database that preserves assignments and every meaningful status change.",
  "async-monitor": "Your original service monitor works, but checking endpoints one by one takes too long. The operations team asks you to make it concurrent without overwhelming providers. Balance speed, fairness, cancellation, and reliable reporting.",
  "config-manager": "Several internal tools now use different configuration conventions, and one debug message accidentally revealed a secret. Build a single configuration layer whose precedence is predictable, whose values are validated, and whose diagnostics are safe to share.",
  "package-release": "Another developer wants to use one of your tools, but copying a Python file is no longer enough. Transform it into a professional package with a stable command, clear documentation, automated tests, and a release that installs cleanly.",
  "data-pipeline": "A partner sends new data every week, sometimes twice, sometimes malformed, and occasionally while the previous run is interrupted. Build a pipeline that can be rerun safely, explains rejected records, and shows exactly where every output came from.",
  "plugin-automation": "A consultancy runs many small recurring jobs, and every new job currently requires changing the central program. Design an engine where new plugins can join through a documented interface and failures stay isolated and observable.",
  "privacy-toolkit": "For your mastery project, imagine a privacy-conscious professional who needs one local toolkit instead of scattered scripts. Combine your best work into a coherent product that helps them inspect and protect data, makes risky actions explicit, and can be reproduced from your public documentation.",
};

const workflow = [
  ["Understand the problem", "Write the requirements in your own words. Identify inputs, outputs, assumptions, constraints, and any mathematical ideas."],
  ["Develop the algorithm", "Write pseudocode and walk through at least one example by hand before opening your Python file."],
  ["Write the code yourself", "Build the first version in VS Code without AI-generated implementation code. Keep functions small and commit a working checkpoint."],
  ["Debug independently", "Record the exact error, your hypothesis, the experiment you tried, and what the result taught you."],
  ["Request AI code review", "Share your own code only after it runs. Ask for weaknesses, edge cases, clarity, security, and test recommendations—not a replacement solution."],
  ["Test and improve", "Run normal, invalid, and boundary cases. Add automated tests and refactor only while the tests stay green."],
  ["Document and publish", "Write a README with the problem, approach, usage, test evidence, lessons learned, and limitations; then commit and push to GitHub."],
] as const;

function BillSplitterVisual() {
  const [subtotal, setSubtotal] = useState(84.6);
  const [taxRate, setTaxRate] = useState(8.25);
  const [tipRate, setTipRate] = useState(18);
  const [people, setPeople] = useState(4);
  const [uneven, setUneven] = useState(false);
  const [weights, setWeights] = useState([1, 2, 1, 1, 1, 1]);

  const subtotalCents = Math.max(0, Math.round((Number(subtotal) || 0) * 100));
  const taxCents = Math.round(subtotalCents * Math.max(0, taxRate) / 100);
  const tipCents = Math.round(subtotalCents * Math.max(0, tipRate) / 100);
  const totalCents = subtotalCents + taxCents + tipCents;
  const activeWeights = Array.from({ length: people }, (_, index) => uneven ? Math.max(1, weights[index] ?? 1) : 1);
  const weightTotal = activeWeights.reduce((sum, weight) => sum + weight, 0);
  const shares = activeWeights.map((weight) => Math.floor(totalCents * weight / weightTotal));
  let remainder = totalCents - shares.reduce((sum, share) => sum + share, 0);
  for (let index = 0; remainder > 0; index = (index + 1) % shares.length) { shares[index] += 1; remainder -= 1; }
  const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;

  return <section className="billVisual" aria-labelledby="bill-visual-title">
    <div className="billVisualIntro"><span>INTERACTIVE PROBLEM PREVIEW</span><h2 id="bill-visual-title">See the café problem before you code it</h2><p>Change the bill, tip, diners, or split method. Watch the receipt become exact per-person amounts—the behavior your Python program will need to reproduce.</p></div>
    <div className="billVisualStage">
      <div className="cafeScene" aria-hidden="true"><div className="cafeAwning"><i /><i /><i /><i /><i /></div><div className="cafeSign">NEIGHBORHOOD CAFÉ</div><div className="cafeTable"><span>☕</span><span>🥐</span></div></div>
      <div className="receiptCard">
        <div className="receiptTop"><strong>TABLE 07</strong><span>Lunch bill</span></div>
        <label>Food & drinks <span>$<input type="number" min="0" step="0.01" value={subtotal} onChange={(event) => setSubtotal(Number(event.target.value))} /></span></label>
        <label>Tax <span><input type="number" min="0" step="0.25" value={taxRate} onChange={(event) => setTaxRate(Number(event.target.value))} />%</span></label>
        <label>Tip <span><input type="number" min="0" step="1" value={tipRate} onChange={(event) => setTipRate(Number(event.target.value))} />%</span></label>
        <div className="receiptMath"><span>Tax</span><b>{money(taxCents)}</b><span>Tip</span><b>{money(tipCents)}</b></div>
        <div className="receiptTotal"><span>TOTAL</span><strong>{money(totalCents)}</strong></div>
      </div>
      <div className="splitControls">
        <label className="dinerControl"><span>Diners</span><input type="range" min="1" max="6" value={people} onChange={(event) => setPeople(Number(event.target.value))} /><strong>{people}</strong></label>
        <div className="splitMode" role="group" aria-label="Split method"><button className={!uneven ? "active" : ""} onClick={() => setUneven(false)}>Equal split</button><button className={uneven ? "active" : ""} onClick={() => setUneven(true)}>Weighted split</button></div>
        <div className="dinerGrid">{shares.map((share, index) => <div className="dinerCard" key={index}>
          <span className="dinerAvatar">{String.fromCodePoint(0x1F464)}</span><small>Diner {index + 1}</small><strong>{money(share)}</strong>
          {uneven && <label>Share weight <input aria-label={`Diner ${index + 1} share weight`} type="number" min="1" max="5" value={activeWeights[index]} onChange={(event) => setWeights(weights.map((weight, weightIndex) => weightIndex === index ? Math.max(1, Number(event.target.value)) : weight))} /></label>}
        </div>)}</div>
        <div className="splitProof"><span>{shares.map(money).join(" + ")}</span><strong>= {money(totalCents)}</strong><p>Every cent is assigned. Your algorithm must guarantee this equality—even when division leaves a remainder.</p></div>
      </div>
    </div>
    <div className="visualLesson"><div><span>1</span><p><strong>Collect the choices</strong>Subtotal, tax, tip, diners, and optional weights become program inputs.</p></div><div><span>2</span><p><strong>Calculate in cents</strong>Integer cents avoid surprising floating-point currency errors.</p></div><div><span>3</span><p><strong>Reconcile the remainder</strong>Any leftover cent must be assigned transparently so shares equal the total.</p></div></div>
  </section>;
}

type SavedState = Record<string, { completed: boolean[]; notes: string[] }>;

export default function PythonPracticeLab() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [saved, setSaved] = useState<SavedState>({});
  const [level, setLevel] = useState("All");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("cipherpath-python-practice");
    if (raw) setSaved(JSON.parse(raw));
  }, []);

  const selected = exercises.find((exercise) => exercise.id === selectedId);
  const filtered = useMemo(() => exercises.filter((exercise) => level === "All" || exercise.level === level), [level]);
  const completedExercises = exercises.filter((exercise) => saved[exercise.id]?.completed?.every(Boolean)).length;

  const update = (id: string, step: number, field: "completed" | "notes", value: boolean | string) => {
    const current = saved[id] ?? { completed: Array(7).fill(false), notes: Array(7).fill("") };
    const nextItem = { ...current, [field]: current[field].map((item, index) => index === step ? value : item) };
    const next = { ...saved, [id]: nextItem };
    setSaved(next);
    localStorage.setItem("cipherpath-python-practice", JSON.stringify(next));
  };

  const copyReviewPrompt = async () => {
    if (!selected) return;
    const prompt = `Review my Python solution for “${selected.title}”. Do not rewrite the solution for me. Identify correctness issues, unclear design, missing edge cases, security or privacy weaknesses, and tests I should add. Explain why each recommendation matters. Here is my code:\n\n[PASTE YOUR CODE HERE]`;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const downloadReadme = () => {
    if (!selected) return;
    const notes = saved[selected.id]?.notes ?? [];
    const body = `# ${selected.title}\n\n## Scenario\n${exerciseNarratives[selected.id]}\n\n## Problem\n${selected.brief}\n\n## Requirements\n${selected.requirements.map((item) => `- ${item}`).join("\n")}\n\n## My analysis\n${notes[0] || "Add your analysis here."}\n\n## Algorithm\n${notes[1] || "Add your pseudocode here."}\n\n## Debugging notes\n${notes[3] || "Record errors and discoveries here."}\n\n## Testing\n${notes[5] || selected.tests.map((item) => `- [ ] ${item}`).join("\n")}\n\n## Lessons learned\n${notes[6] || "Add your reflection and limitations here."}\n`;
    const url = URL.createObjectURL(new Blob([body], { type: "text/markdown" }));
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = `${selected.id}-README.md`; anchor.click(); URL.revokeObjectURL(url);
  };

  if (selected) {
    const progress = saved[selected.id]?.completed ?? Array(7).fill(false);
    const notes = saved[selected.id]?.notes ?? Array(7).fill("");
    const done = progress.filter(Boolean).length;
    const currentIndex = exercises.findIndex((exercise) => exercise.id === selected.id);
    const previous = exercises[currentIndex - 1];
    const next = exercises[currentIndex + 1];
    return createPortal(<section className="exercisePage">
      <header className="exercisePageHeader"><button className="backToExercises" onClick={() => setSelectedId(null)}>All Python projects</button><span>Project {currentIndex + 1} of {exercises.length}</span><button className="closeExercise" aria-label="Close project" onClick={() => setSelectedId(null)}>×</button></header>
      <div className="exercisePageContent">
      <div className="exerciseHero">
        <div><span className={`levelBadge ${selected.level.toLowerCase()}`}>{selected.level}</span><span className="exerciseMeta">{selected.week} · {selected.time}</span></div>
        <h1>{selected.title}</h1><p className="exerciseBrief">{selected.brief}</p>
        <div className="exerciseProgress"><span style={{ width: `${(done / 7) * 100}%` }} /><small>{done} of 7 workflow steps complete</small></div>
      </div>
      <section className="problemNarrative"><span>THE SCENARIO</span><h2>A problem worth solving</h2><p>{exerciseNarratives[selected.id]}</p></section>
      {selected.id === "receipt-splitter" && <BillSplitterVisual />}
      <div className="problemSpec">
        <div><small>INPUTS</small><p>{selected.inputs}</p></div><div><small>OUTPUTS</small><p>{selected.outputs}</p></div>
        <div className="wide"><small>REQUIREMENTS</small><ul>{selected.requirements.map((item) => <li key={item}>{item}</li>)}</ul></div>
        <div className="wide"><small>CONCEPTS</small><div className="conceptChips">{selected.concepts.map((item) => <span key={item}>{item}</span>)}</div></div>
      </div>
      <div className="workflowHead"><span>YOUR SEVEN-STEP WORKFLOW</span><span>Notes save on this device</span></div>
      <div className="workflowSteps">{workflow.map(([title, guidance], index) => <article className={progress[index] ? "workflowStep done" : "workflowStep"} key={title}>
        <div className="workflowStepTop"><span className="workflowNumber">{index + 1}</span><div><h4>{title}</h4><p>{guidance}</p></div><button aria-label={`Mark ${title} complete`} aria-pressed={progress[index]} onClick={() => update(selected.id, index, "completed", !progress[index])}>{progress[index] ? "✓" : ""}</button></div>
        {index === 5 && <div className="testCases"><strong>Minimum test set</strong>{selected.tests.map((test) => <span key={test}>{test}</span>)}</div>}
        <textarea aria-label={`Notes for ${title}`} value={notes[index]} onChange={(event) => update(selected.id, index, "notes", event.target.value)} placeholder={index === 1 ? "Write pseudocode here before coding…" : `Capture your ${title.toLowerCase()} notes…`} />
        {index === 4 && <button className="utilityButton" onClick={copyReviewPrompt}>{copied ? "Review prompt copied" : "Copy AI review prompt"}</button>}
        {index === 6 && <div className="publishActions"><button className="utilityButton" onClick={downloadReadme}>Download README draft</button><a href="https://github.com/new" target="_blank" rel="noreferrer">Create GitHub repository</a></div>}
      </article>)}</div>
      <nav className="exerciseSequence" aria-label="Project sequence">
        {previous ? <button onClick={() => { setSelectedId(previous.id); window.scrollTo(0, 0); }}><small>Previous project</small><strong>{previous.title}</strong></button> : <span />}
        {next ? <button onClick={() => { setSelectedId(next.id); window.scrollTo(0, 0); }}><small>Next project</small><strong>{next.title}</strong></button> : <button onClick={() => setSelectedId(null)}><small>Curriculum complete</small><strong>Return to all projects</strong></button>}
      </nav>
      </div>
    </section>, document.body);
  }

  return <section className="practiceLab">
    <div className="practiceIntro"><span className="practiceKicker">PYTHON PRACTICE LAB</span><h3>Beginner to hero, by building.</h3><p>Twenty sequential real-world projects mapped to CS50P and the skills that follow it. Start with small programs, then progress through files, testing, databases, concurrency, packaging, privacy, and complete systems. Every project opens as a focused full-page workspace.</p></div>
    <div className="practiceSummary"><div><strong>{completedExercises}</strong><span>completed</span></div><div><strong>{exercises.length}</strong><span>projects</span></div><div><strong>7</strong><span>steps each</span></div></div>
    <div className="levelFilters">{["All", "Beginner", "Builder", "Advanced", "Hero"].map((item) => <button className={level === item ? "active" : ""} key={item} onClick={() => setLevel(item)}>{item}</button>)}</div>
    <div className="exerciseList">{filtered.map((exercise) => {
      const done = saved[exercise.id]?.completed?.filter(Boolean).length ?? 0;
      const sequence = exercises.findIndex((item) => item.id === exercise.id) + 1;
      return <button key={exercise.id} onClick={() => setSelectedId(exercise.id)}>
        <span className={`levelDot ${exercise.level.toLowerCase()}`} /><span className="exerciseListMain"><small>Project {sequence} · {exercise.level} · {exercise.week}</small><strong>{exercise.title}</strong><em>{exercise.concepts.join(" · ")}</em></span><span className="exerciseListProgress">{done}/7</span>
      </button>;
    })}</div>
    <p className="sourceNote">Selected exercises draw inspiration from CS50P, professional Python practice, and <a href="https://github.com/Asabeneh/30-Days-Of-Python" target="_blank" rel="noreferrer">30 Days of Python</a>; each brief is adapted into an original real-world project.</p>
  </section>;
}

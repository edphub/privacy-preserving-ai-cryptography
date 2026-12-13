"use client";

import { useEffect, useMemo, useState } from "react";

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
];

const workflow = [
  ["Understand the problem", "Write the requirements in your own words. Identify inputs, outputs, assumptions, constraints, and any mathematical ideas."],
  ["Develop the algorithm", "Write pseudocode and walk through at least one example by hand before opening your Python file."],
  ["Write the code yourself", "Build the first version in VS Code without AI-generated implementation code. Keep functions small and commit a working checkpoint."],
  ["Debug independently", "Record the exact error, your hypothesis, the experiment you tried, and what the result taught you."],
  ["Request AI code review", "Share your own code only after it runs. Ask for weaknesses, edge cases, clarity, security, and test recommendations—not a replacement solution."],
  ["Test and improve", "Run normal, invalid, and boundary cases. Add automated tests and refactor only while the tests stay green."],
  ["Document and publish", "Write a README with the problem, approach, usage, test evidence, lessons learned, and limitations; then commit and push to GitHub."],
] as const;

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
    const body = `# ${selected.title}\n\n## Problem\n${selected.brief}\n\n## Requirements\n${selected.requirements.map((item) => `- ${item}`).join("\n")}\n\n## My analysis\n${notes[0] || "Add your analysis here."}\n\n## Algorithm\n${notes[1] || "Add your pseudocode here."}\n\n## Debugging notes\n${notes[3] || "Record errors and discoveries here."}\n\n## Testing\n${notes[5] || selected.tests.map((item) => `- [ ] ${item}`).join("\n")}\n\n## Lessons learned\n${notes[6] || "Add your reflection and limitations here."}\n`;
    const url = URL.createObjectURL(new Blob([body], { type: "text/markdown" }));
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = `${selected.id}-README.md`; anchor.click(); URL.revokeObjectURL(url);
  };

  if (selected) {
    const progress = saved[selected.id]?.completed ?? Array(7).fill(false);
    const notes = saved[selected.id]?.notes ?? Array(7).fill("");
    const done = progress.filter(Boolean).length;
    return <section className="practiceLab workbench">
      <button className="backToExercises" onClick={() => setSelectedId(null)}>Back to exercises</button>
      <div className="exerciseHero">
        <div><span className={`levelBadge ${selected.level.toLowerCase()}`}>{selected.level}</span><span className="exerciseMeta">{selected.week} · {selected.time}</span></div>
        <h3>{selected.title}</h3><p>{selected.brief}</p>
        <div className="exerciseProgress"><span style={{ width: `${(done / 7) * 100}%` }} /><small>{done} of 7 workflow steps complete</small></div>
      </div>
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
    </section>;
  }

  return <section className="practiceLab">
    <div className="practiceIntro"><span className="practiceKicker">PYTHON PRACTICE LAB</span><h3>Beginner to hero, by building.</h3><p>Twelve real-world problems mapped to CS50P. No solution code is provided: the platform guides your thinking, records your work, and prepares your review and publication workflow.</p></div>
    <div className="practiceSummary"><div><strong>{completedExercises}</strong><span>completed</span></div><div><strong>{exercises.length}</strong><span>projects</span></div><div><strong>7</strong><span>steps each</span></div></div>
    <div className="levelFilters">{["All", "Beginner", "Builder", "Advanced", "Hero"].map((item) => <button className={level === item ? "active" : ""} key={item} onClick={() => setLevel(item)}>{item}</button>)}</div>
    <div className="exerciseList">{filtered.map((exercise) => {
      const done = saved[exercise.id]?.completed?.filter(Boolean).length ?? 0;
      return <button key={exercise.id} onClick={() => setSelectedId(exercise.id)}>
        <span className={`levelDot ${exercise.level.toLowerCase()}`} /><span className="exerciseListMain"><small>{exercise.level} · {exercise.week}</small><strong>{exercise.title}</strong><em>{exercise.concepts.join(" · ")}</em></span><span className="exerciseListProgress">{done}/7</span>
      </button>;
    })}</div>
    <p className="sourceNote">Selected exercises draw inspiration from CS50P, professional Python practice, and <a href="https://github.com/Asabeneh/30-Days-Of-Python" target="_blank" rel="noreferrer">30 Days of Python</a>; each brief is adapted into an original real-world project.</p>
  </section>;
}

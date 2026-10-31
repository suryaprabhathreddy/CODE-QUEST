import { useState } from "react";
import "./DSAdashboard.css";
import StriverA2Z from "./StriverA2Z";

// CODEQUEST lessons and the independent Striver sheet deliberately use separate views.
const modules = [
  ["DSA Basics", "What data structures and algorithms are, and why we use them."],
  ["Logic Building & 22 Patterns", "Learn to think in rows, columns, spaces, numbers, and nested loops."],
  ["Mathematics", "Numbers, divisors, GCD, primes and modular arithmetic."],
  ["Recursion Foundations", "Base cases, recursive calls and the call stack."],
  ["Complete C++ STL", "Vectors, maps, sets, stacks, queues, iterators and algorithms."],
  ["Sorting", "Bubble, selection, insertion, merge, quick and other sorting algorithms."],
  ["Arrays", "Traversal, two pointers, sliding window, hashing and prefix sums."],
  ["Binary Search", "Searching sorted data and binary search on answers."],
  ["Strings", "String operations, patterns, palindromes and anagrams."],
  ["Linked Lists", "Nodes, pointers, reversal, cycles and fast/slow pointers."],
  ["Recursion & Backtracking", "Subsets, permutations, combinations and search."],
  ["Bit Manipulation", "Binary numbers, bitwise operators and bitmasks."],
  ["Stacks & Queues", "LIFO, FIFO, monotonic stacks and queues."],
  ["Heaps", "Priority queues, top-K problems and heap operations."],
  ["Greedy", "Making locally optimal choices and proving correctness."],
  ["Binary Trees", "Traversals, height, diameter and lowest common ancestor."],
  ["Binary Search Trees", "Search, insertion, deletion and ordered-tree problems."],
  ["Graphs", "BFS, DFS, shortest paths, MST, DSU and topological sorting."],
  ["Dynamic Programming", "Memoization, tabulation and common DP patterns."],
  ["Tries", "Prefix trees, word search and bitwise tries."],
  ["Advanced Strings", "KMP, Z algorithm, rolling hashes and pattern matching."],
];

const patterns = [
  "Rectangular Star Pattern", "Right-Angled Star Triangle", "Right-Angled Number Triangle",
  "Repeated Number Triangle", "Inverted Star Triangle", "Inverted Number Triangle",
  "Star Pyramid", "Inverted Star Pyramid", "Diamond Star Pattern", "Half Diamond Star Pattern",
  "Binary Number Triangle", "Number Crown", "Increasing Number Triangle", "Increasing Letter Triangle",
  "Reverse Letter Triangle", "Alpha Ramp", "Alpha Hill", "Alpha Triangle",
  "Symmetric Void", "Symmetric Butterfly", "Hollow Rectangle", "Number Pattern",
];

// The first two patterns have complete lessons in this initial milestone.
const lessons = [
  {
    title: "Rectangular Star Pattern",
    question: "Print five rows, with five stars in each row.",
    definition: "A rectangular pattern has the same number of columns in every row.",
    analogy: "Think of a classroom with five rows of desks and five desks in each row.",
    insight: "The outer loop chooses the row. For every row, the inner loop prints five stars.",
    code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        for (int j = 1; j <= 5; j++) {\n            cout << "* ";\n        }\n        cout << endl;\n    }\n    return 0;\n}`,
    rows: [5, 5, 5, 5, 5],
  },
  {
    title: "Right-Angled Star Triangle",
    question: "Print a triangle whose first row has one star and fifth row has five stars.",
    definition: "An increasing star triangle adds one more star on each new row.",
    analogy: "Think of building stairs: each step extends one block farther than the previous step.",
    insight: "The outer loop chooses row i. The inner loop runs exactly i times, so row i contains i stars.",
    code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        for (int j = 1; j <= i; j++) {\n            cout << "* ";\n        }\n        cout << endl;\n    }\n    return 0;\n}`,
    rows: [1, 2, 3, 4, 5],
  },
];

function createSteps(lesson) {
  const steps = [{ i: null, j: null, row: 0, columns: 0, output: "", stage: "start", line: -1,
    explanation: "We are about to start the program. Click Next Step to initialize the outer loop." }];
  let output = "";
  const n = lesson.rows.length;
  steps.push({ i: 1, j: null, row: 0, columns: 0, output, stage: "initialize", line: 4,
    explanation: "The outer loop initializes i = 1. This happens only once." });
  for (let i = 1; i <= n; i++) {
    steps.push({ i, j: null, row: i, columns: 0, output, stage: "outer-check", line: 4,
      explanation: `Check the outer condition: ${i} <= ${n} is TRUE. We will build row ${i}.` });
    steps.push({ i, j: 1, row: i, columns: 0, output, stage: "inner-init", line: 5,
      explanation: `Start the inner loop with j = 1 for row ${i}.` });
    const limit = lesson.rows[i - 1];
    for (let j = 1; j <= limit; j++) {
      steps.push({ i, j, row: i, columns: j - 1, output, stage: "inner-check", line: 5,
        explanation: `Check the inner condition: ${j} <= ${lesson === lessons[0] ? 5 : i} is TRUE. Print another star.` });
      output += "* ";
      steps.push({ i, j, row: i, columns: j, output, stage: "print", line: 6,
        explanation: `cout prints star ${j} in row ${i}. We now have ${j} star${j === 1 ? "" : "s"} in this row.` });
      steps.push({ i, j: j + 1, row: i, columns: j, output, stage: "inner-update", line: 5,
        explanation: `The inner loop updates j from ${j} to ${j + 1}. Now it checks the condition again.` });
    }
    steps.push({ i, j: limit + 1, row: i, columns: limit, output, stage: "inner-false", line: 5,
      explanation: `${limit + 1} <= ${lesson === lessons[0] ? 5 : i} is FALSE. The inner loop stops for this row.` });
    output += "\n";
    steps.push({ i, j: limit + 1, row: i, columns: limit, output, stage: "newline", line: 8,
      explanation: `cout << endl moves the output to a new line. Row ${i} is complete.` });
    steps.push({ i: i + 1, j: null, row: i, columns: limit, output, stage: "outer-update", line: 4,
      explanation: `The outer loop updates i from ${i} to ${i + 1}. We check whether another row is needed.` });
  }
  steps.push({ i: n + 1, j: null, row: n, columns: lesson.rows[n - 1], output, stage: "done", line: 4,
    explanation: `${n + 1} <= ${n} is FALSE. The outer loop stops. The complete pattern is ready.` });
  return steps;
}

function PatternLesson({ index }) {
  const lesson = lessons[index];
  const [step, setStep] = useState(0);
  const steps = createSteps(lesson);
  const current = steps[Math.min(step, steps.length - 1)];
  const codeLines = lesson.code.split("\n");
  const completedRows = (current.output.match(/\n/g) || []).length;
  return (
    <>
      <p className="cq-dsa-eyebrow">LOGIC BUILDING / PATTERN {String(index + 1).padStart(2, "0")}</p>
      <h1>{lesson.title}</h1>
      <p className="cq-dsa-intro">Learn the logic before memorizing the code. Watch each loop condition, variable change, and printed star.</p>
      <section className="cq-dsa-panel cq-pattern-section">
        <span className="cq-dsa-pill">QUESTION</span><h2>What are we building?</h2><p>{lesson.question}</p>
        <h3>Formal definition</h3><p>{lesson.definition}</p>
        <h3>In simple words</h3><p>{lesson.analogy}</p>
        <h3>Find the logic</h3><p>{lesson.insight}</p>
        <div className="cq-pattern-hint"><strong>Outer loop</strong> → rows <span>·</span> <strong>Inner loop</strong> → stars in each row</div>
      </section>
      <section className="cq-dsa-panel cq-pattern-section">
        <span className="cq-dsa-pill">COMPLETE C++ PROGRAM</span>
        <h2>Code & expected output</h2>
        <div className="cq-pattern-columns">
          <pre className="cq-pattern-code"><code>{lesson.code}</code></pre>
          <div className="cq-pattern-output"><strong>EXPECTED OUTPUT</strong><pre>{lesson.rows.map(n => "* ".repeat(n).trimEnd()).join("\n")}</pre></div>
        </div>
      </section>
      <section className="cq-dsa-panel cq-pattern-section">
        <span className="cq-dsa-pill">STEP-BY-STEP VISUALIZER</span>
        <h2>Watch the program execute</h2>
        <p>Use Next Step to follow the real execution order, including both loops' final false conditions.</p>
        <div className="cq-pattern-step-meta"><span>Step {step + 1} of {steps.length}</span><span>{current.stage === "done" ? "Loop completed" : current.stage.replaceAll("-", " ")}</span></div>
        <div className="cq-pattern-progress"><div style={{ width: `${(step + 1) / steps.length * 100}%` }} /></div>
        <div className="cq-pattern-columns">
          <div className="cq-pattern-code cq-pattern-highlight-code" aria-label="Highlighted C++ code">
            {codeLines.map((line, i) => <div key={i} className={i === current.line ? "cq-pattern-active-line" : ""}><span>{String(i + 1).padStart(2, "0")}</span>{line || " "}</div>)}
          </div>
          <div className="cq-pattern-state">
            <h3>Current variables</h3>
            <div className="cq-pattern-vars"><div><small>Row (i)</small><strong>{current.i ?? "—"}</strong></div><div><small>Column (j)</small><strong>{current.j ?? "—"}</strong></div></div>
            <h3>Condition / action</h3>
            <div className="cq-pattern-condition">{current.stage === "outer-check" ? `${current.i} <= 5 → TRUE` : current.stage === "done" ? "6 <= 5 → FALSE" : current.stage === "inner-check" ? `${current.j} <= ${lesson.rows[current.i - 1]} → TRUE` : current.stage === "inner-false" ? `${current.j} <= ${lesson.rows[current.i - 1]} → FALSE` : current.stage === "print" ? "Print: *" : current.stage === "newline" ? "Print: newline" : current.stage.replaceAll("-", " ")}</div>
            <h3>Pattern growing</h3>
            <div className="cq-pattern-grid" aria-label="Pattern visualization">{lesson.rows.map((count, i) => <div className="cq-pattern-grid-row" key={i}>{Array.from({length:count}, (_, j) => <span key={j} className={(i < completedRows || (i === current.row - 1 && j < current.columns)) ? "filled" : ""}>★</span>)}</div>)}</div>
            <h3>Output so far</h3><pre className="cq-pattern-live-output">{current.output || "(Nothing printed yet)"}</pre>
          </div>
        </div>
        <div className="cq-pattern-explanation"><strong>What's happening now?</strong><p>{current.explanation}</p></div>
        <div className="cq-pattern-controls"><button className="back-button" disabled={step === 0} onClick={() => setStep(v => Math.max(0, v - 1))}>← Previous Step</button><button className="back-button" onClick={() => setStep(0)}>↻ Restart</button><button className="primary-button" disabled={step === steps.length - 1} onClick={() => setStep(v => Math.min(steps.length - 1, v + 1))}>Next Step →</button></div>
      </section>
    </>
  );
}

export default function DSADashboard({ onBack }) {
  const [selected, setSelected] = useState(0);
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(true);
  const [pattern, setPattern] = useState(null);
  const [view, setView] = useState("roadmap");
  const matchingModules = modules.filter(([name]) => name.toLowerCase().includes(search.toLowerCase()));
  const matchingPatterns = patterns.map((name, index) => ({name, index})).filter(({name}) => name.toLowerCase().includes(search.toLowerCase()) || "pattern".includes(search.toLowerCase()));
  const selectModule = (index) => { setView("roadmap"); setSelected(index); setPattern(null); if (index === 1) setExpanded(true); };
  const selectPattern = (index) => { setView("roadmap"); setSelected(1); setPattern(index); setExpanded(true); };
  if (view === "sheet") {
    return <StriverA2Z onBack={() => setView("roadmap")} />;
  }

  return (
    <div className="cq-dsa-page">
      <header className="cq-dsa-header"><div className="cq-dsa-brand"><span>&lt;/&gt;</span> CODEQUEST <small>/ DSA</small></div><div className="cq-dsa-header-actions"><button className="back-button" onClick={onBack}>← Back to Subjects</button></div></header>
      <div className="cq-dsa-layout">
        <aside className="cq-dsa-sidebar"><p className="cq-dsa-eyebrow">YOUR LEARNING PATH</p><h2>DSA Roadmap</h2><input aria-label="Search DSA topics" placeholder="Search topics or patterns..." value={search} onChange={e => setSearch(e.target.value)} />
          <nav aria-label="DSA topics">
            {modules.map(([name], index) => {
              const showModule = name.toLowerCase().includes(search.toLowerCase());
              const showPatterns = index === 1 && matchingPatterns.length > 0;
              if (!showModule && !showPatterns) return null;
              return <div key={name} className="cq-dsa-nav-group"><button className={selected === index && view === "roadmap" ? "cq-dsa-topic selected" : "cq-dsa-topic"} onClick={() => { if (index === 1 && selected === 1 && view === "roadmap") setExpanded(v => !v); else selectModule(index); }}><span>{String(index + 1).padStart(2, "0")}</span>{name}{index === 1 && <span className="cq-dsa-expand-icon">{expanded ? "⌄" : "›"}</span>}</button>
                {index === 1 && expanded && (showModule || showPatterns) && <div className="cq-dsa-pattern-list">{matchingPatterns.map(({name: title, index: id}) => <button key={id} className={pattern === id && selected === 1 && view === "roadmap" ? "cq-dsa-pattern-link active" : "cq-dsa-pattern-link"} onClick={() => selectPattern(id)}><span>{String(id + 1).padStart(2, "0")}</span><span>{title}</span>{id > 1 && <small>soon</small>}</button>)}</div>}
              </div>;
            })}
            {!matchingModules.length && !matchingPatterns.length && <p className="cq-dsa-empty">No matching topics.</p>}
          </nav><div className="cq-dsa-sidebar-sheet">
            <p className="cq-dsa-eyebrow">YOUR PRACTICE WORKSPACE</p>
            <button type="button" className="cq-dsa-sheet-button cq-dsa-sheet-fixed" onClick={() => setView("sheet")}>
              <span className="cq-dsa-sheet-icon">↗</span>
              <span className="cq-dsa-sheet-copy"><strong>Striver's A2Z Sheet</strong><small>Dedicated practice path</small></span>
              <span className="cq-dsa-sheet-arrow">→</span>
            </button>
          </div>
        </aside>
        <main className="cq-dsa-main" key={`${view}-${selected}-${pattern}`}>
          {          selected === 1 && pattern !== null && pattern < lessons.length ? <PatternLesson index={pattern} /> :
          selected === 1 && pattern !== null ? <><p className="cq-dsa-eyebrow">LOGIC BUILDING / PATTERN {String(pattern + 1).padStart(2, "0")}</p><h1>{patterns[pattern]}</h1><p className="cq-dsa-intro">This pattern is on the 22-pattern learning roadmap.</p><section className="cq-dsa-panel"><span className="cq-dsa-pill">UPCOMING LESSON</span><h2>Detailed visualizer coming soon</h2><p>We will build its row-by-row logic, complete C++ code, output, and accurate step-by-step execution in the same style as Patterns 1 and 2.</p><button className="primary-button" onClick={() => selectPattern(0)}>Start with Pattern 1 →</button></section></> :
          <><p className="cq-dsa-eyebrow">DATA STRUCTURES & ALGORITHMS · C++</p><h1>Learn DSA, one concept at a time.</h1><p className="cq-dsa-intro">Build your understanding with simple explanations, visual examples, step-by-step dry runs and practice problems.</p><section className="cq-dsa-panel"><span className="cq-dsa-pill">MODULE {String(selected + 1).padStart(2, "0")} OF {modules.length}</span><h2>{modules[selected][0]}</h2><p>{modules[selected][1]}</p>{selected === 1 ? <><div className="cq-dsa-notice">Start with Pattern 1. Learn how rows and columns work before attempting harder patterns. All 22 patterns are listed in the sidebar; the first two have complete interactive lessons in this update.</div><button className="primary-button" onClick={() => selectPattern(0)}>Start Pattern 1 →</button></> : <div className="cq-dsa-notice">Lesson content will be added step by step. For now, explore the complete roadmap using the sidebar.</div>}</section><div className="cq-dsa-actions"><button className="back-button" disabled={selected === 0} onClick={() => selectModule(selected - 1)}>← Previous Topic</button><button className="primary-button" disabled={selected === modules.length - 1} onClick={() => selectModule(selected + 1)}>Next Topic →</button></div></>}
        </main>
      </div>
    </div>
  );
}

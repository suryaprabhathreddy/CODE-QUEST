
import { useState } from "react";
import "./JavaFundamentals.css";
import "./CODEQUEST_Visualizer_Theme.css";

const javaCode = [
  "public class Main {",
  "    public static void main(String[] args) {",
  '        System.out.println("Hello, World!");',
  "    }",
  "}",
];

const javaSteps = [
  {
    line: 0,
    title: "Java finds the Main class",
    explanation:
      "Every Java program is organized into classes. Here, Main is the class containing our program.",
    state: "Class: Main",
    output: "",
  },
  {
    line: 1,
    title: "The main method begins",
    explanation:
      "The JVM starts executing the program from the main method. The words public, static and void are part of its declaration.",
    state: "Inside main()",
    output: "",
  },
  {
    line: 2,
    title: "Java prints a message",
    explanation:
      'System.out.println() displays Hello, World! in the console and moves to a new line.',
    state: "Printing text",
    output: "Hello, World!",
  },
  {
    line: 3,
    title: "The main method finishes",
    explanation:
      "The closing brace ends the main method. There are no more statements to execute.",
    state: "main() completed",
    output: "Hello, World!",
  },
  {
    line: 4,
    title: "Program completed",
    explanation:
      "The final brace closes the Main class. The program has finished successfully.",
    state: "Execution finished",
    output: "Hello, World!",
  },
];

function JavaVisualizer() {
  const [step, setStep] = useState(0);
  const current = javaSteps[step];

  return (
    <section className="lesson-card cq-execution">
      <span className="subject-label">
        INTERACTIVE · JAVA EXECUTION VISUALIZER
      </span>

      <h2>Watch Your First Java Program Run</h2>
      <p>
        Follow each statement using the same step-by-step
        visualizer style as your C++ Arrays lesson.
      </p>

      <div className="cq-viz-top">
        <span className="cq-viz-count">Execution progress</span>
        <span className="cq-viz-count">
          Step {step + 1} / {javaSteps.length}
        </span>
      </div>

      <div className="cq-viz-track">
        <span
          style={{
            width: `${((step + 1) / javaSteps.length) * 100}%`,
          }}
        />
      </div>

      <div className="cq-viz-layout">
        <div className="cq-viz-editor">
          <div className="cq-viz-editor-head">
            <span>Main.java</span>
            <span>JAVA</span>
          </div>

          <div className="cq-code-lines">
            {javaCode.map((line, index) => (
              <div
                key={index}
                className={
                  index === current.line
                    ? "cq-code-active"
                    : ""
                }
              >
                <span>{index + 1}</span>
                <code>{line}</code>
              </div>
            ))}
          </div>
        </div>

        <div className="cq-viz-right">
          <div className="cq-execution-state">
            <small>WHAT'S HAPPENING NOW?</small>
            <h3>{current.title}</h3>
            <p>{current.explanation}</p>
          </div>

          <div className="cq-viz-panel">
            <h3>Program State</h3>
            <div className="cq-viz-memory">
              <div className="cq-viz-memory-item">
                <small>Execution</small>
                <strong>Status</strong>
                <code>{current.state}</code>
              </div>
            </div>
          </div>

          <div className="cq-viz-terminal">
            <div className="cq-viz-terminal-head">
              <span className="cq-viz-dot" />
              Console Output
            </div>
            <pre>{current.output || "Waiting for output..."}</pre>
          </div>
        </div>
      </div>

      <div className="cq-execution-controls">
        <button
          className="back-button"
          disabled={step === 0}
          onClick={() => setStep((s) => s - 1)}
        >
          ← Previous
        </button>

        <button
          className="back-button"
          onClick={() => setStep(0)}
        >
          Restart
        </button>

        <button
          className="primary-button"
          disabled={step === javaSteps.length - 1}
          onClick={() => setStep((s) => s + 1)}
        >
          Next Step →
        </button>
      </div>

      <p style={{ marginTop: 16, fontSize: 12 }}>
        This is a guided simulation of Java execution,
        not a live Java compiler.
      </p>
    </section>
  );
}

export default function JavaFundamentals({ onBack }) {
    const [activeTopic, setActiveTopic] = useState("Introduction to Java");

const javaTopics = [
  "Introduction to Java",
  "Input and Output",
  "Variables & Data Types",
  "Operators",
  "Conditional Statements",
  "Loops",
  "Methods",
  "Arrays",
  "Strings",
  "Java References & Objects",
  "Java Collections Basics",
];
  return (
    <div className="introduction-screen">
      <header className="course-header">
        <div className="logo">
          <span>&lt;/&gt;</span> CODEQUEST
        </div>

        <button className="back-button" onClick={onBack}>
          ← Back to Languages
        </button>
      </header>

      <div className="java-course-layout">

  <aside className="java-sidebar">
    <h3>Java Fundamentals</h3>

    <nav>
      {javaTopics.map((topic, index) => (
        <button
          key={topic}
          className={`java-sidebar-item ${
            activeTopic === topic ? "active" : ""
          }`}
          onClick={() => setActiveTopic(topic)}
        >
          <span>{String(index + 1).padStart(2, "0")}</span>
          {topic}
        </button>
      ))}
    </nav>
  </aside>

  <main className="introduction-content java-main-content">

    {activeTopic === "Introduction to Java" ? (
      <>
        <p className="lesson-number">
          LESSON 01 · JAVA FUNDAMENTALS
        </p>

        <h1>Introduction to Java</h1>

        <p className="lesson-intro">
          Learn what Java is, how Java programs work,
          and how your first program produces output.
        </p>

        <section className="lesson-card intro-section">
          <span className="subject-label">01 · DEFINITION</span>
          <h2>What is Programming?</h2>
          <p>
            Programming means writing instructions that
            tell a computer what to do.
          </p>
          <p>
            For example, a program can calculate marks,
            display student details, or process user input.
          </p>
        </section>

        <section className="lesson-card intro-section">
          <span className="subject-label">02 · INTRODUCTION</span>
          <h2>What is Java?</h2>
          <p>
            Java is a general-purpose programming language
            used to create applications, backend systems,
            and many other types of software.
          </p>
          <p>
            Java programs are compiled into bytecode,
            which can run on systems with a compatible
            Java Virtual Machine.
          </p>
        </section>

        <section className="lesson-card intro-section">
          <span className="subject-label">03 · HOW JAVA WORKS</span>
          <h2>JDK, Compiler and JVM</h2>

          <p>
            <strong>JDK:</strong> The Java Development Kit
            provides tools for writing and compiling Java
            programs.
          </p>

          <p>
            <strong>Compiler:</strong> The Java compiler
            converts source code into bytecode.
          </p>

          <p>
            <strong>JVM:</strong> The Java Virtual Machine
            executes the compiled bytecode.
          </p>

          <div className="cq-viz-panel" style={{ marginTop: 20 }}>
            <h3>How Java Code Becomes Output</h3>
            <p>
              Java Source Code → Compiler → Bytecode →
              JVM → Output
            </p>
          </div>
        </section>

        <section className="lesson-card intro-section">
          <span className="subject-label">
            04 · YOUR FIRST PROGRAM
          </span>

          <h2>Hello World in Java</h2>
          <p>
            This program displays a message in the console.
          </p>

          <pre className="cq-topic-code">
            <code>{javaCode.join("\n")}</code>
          </pre>

          <h3>Output</h3>
          <pre className="cq-topic-code">
            <code>Hello, World!</code>
          </pre>

          <h3>Understanding the Code</h3>
          <p>
            <code>public class Main</code> declares a class.
          </p>
          <p>
            <code>public static void main(String[] args)</code>
            {" "}declares the program's entry-point method.
          </p>
          <p>
            <code>System.out.println()</code> prints text
            followed by a newline.
          </p>
          <p>
            Curly braces define the boundaries of the
            class and method.
          </p>
        </section>

        <JavaVisualizer />

        <section className="lesson-card intro-section">
          <span className="subject-label">
            06 · COMMON SYNTAX MISTAKES
          </span>

          <h2>Common Beginner Mistakes</h2>

          <h3>1. Missing Semicolon</h3>
          <pre className="cq-topic-code">
            <code>{'System.out.println("Hello")'}</code>
          </pre>
          <p>
            Java statements such as this print statement
            must end with a semicolon.
          </p>

          <h3>2. Incorrect Capitalization</h3>
          <pre className="cq-topic-code">
            <code>{'system.out.println("Hello");'}</code>
          </pre>
          <p>
            Java is case-sensitive. Use
            {" "}<code>System</code>, not
            {" "}<code>system</code>.
          </p>

          <h3>3. Missing Closing Brace</h3>
          <p>
            Every opening class or method brace must have
            a matching closing brace.
          </p>
        </section>

        <section className="lesson-card intro-section">
          <span className="subject-label">
            07 · KNOWLEDGE CHECK
          </span>
          <h2>Introduction Quiz</h2>
          <p>
            We'll connect the Java quiz interface after
            completing the first lesson and checking its
            visualizer.
          </p>
        </section>
            </>
    ) : (
      <section className="lesson-card intro-section">
        <span className="subject-label">JAVA FUNDAMENTALS</span>
        <h1>{activeTopic}</h1>
        <p>
          This lesson is coming next. We will build it
          with complete Java examples, explanations,
          interactive visualizers, and quizzes.
        </p>
      </section>
    )}

  </main>
</div>
    </div>
  );
}

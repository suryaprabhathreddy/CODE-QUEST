
import { useState } from "react";
import "./StriverA2Z.css";

/*
  CODEQUEST — STRIVER A2Z SHEET

  Based on the older sheet structure requested.

  Beginner Problems:
  1. Basics in One Shot
  2. Time and Space Complexity
  3. Logic Building — 22 Patterns
  4. Complete C++ STL
  5. Basic Maths
  6. Basic Recursion — 5 Videos
  7. Basic Hashing

  Questions and links will be added later.
*/

const beginnerSections = [
  {
    id: "basics",
    title: "Basics in One Shot",
    description:
      "Introduction to programming and essential C++ basics.",
    type: "Video Lesson",
    videoCount: 1,
  },
  {
    id: "complexity",
    title: "Time and Space Complexity",
    description:
      "Understand how to analyze the time and memory used by algorithms.",
    type: "Video Lesson",
    videoCount: 1,
  },
  {
    id: "patterns",
    title: "Logic Building — All 22 Patterns",
    description:
      "Learn all 22 pattern problems through one complete lesson.",
    type: "22 Patterns · 1 Video",
    videoCount: 1,
  },
  {
    id: "stl",
    title: "Complete C++ STL",
    description:
      "Learn the Standard Template Library and its important containers and algorithms.",
    type: "Video Lesson",
    videoCount: 1,
  },
  {
    id: "maths",
    title: "Basic Maths",
    description:
      "Build the mathematical foundations needed for DSA.",
    type: "Topic",
    videoCount: null,
  },
  {
    id: "recursion",
    title: "Basic Recursion",
    description:
      "Introduction to recursion through five beginner lessons.",
    type: "5 Videos",
    videoCount: 5,
  },
  {
    id: "hashing",
    title: "Basic Hashing",
    description:
      "Introduction to hashing and frequency counting.",
    type: "Video Lesson",
    videoCount: 1,
  },
];

const topics = [
  {
    id: "beginner",
    name: "Beginner Problems",
    sections: beginnerSections,
  },
  {
    id: "sorting",
    name: "Sorting",
    sections: [],
  },
  {
    id: "arrays",
    name: "Arrays",
    sections: [],
  },
  {
    id: "hashing",
    name: "Hashing",
    sections: [],
  },
  {
    id: "binary-search",
    name: "Binary Search",
    sections: [],
  },
  {
    id: "basic-strings",
    name: "Strings (Basic and Medium)",
    sections: [],
  },
  {
    id: "recursion",
    name: "Recursion",
    sections: [],
  },
  {
    id: "linked-list",
    name: "Linked-List",
    sections: [],
  },
  {
    id: "bit-manipulation",
    name: "Bit Manipulation",
    sections: [],
  },
  {
    id: "greedy",
    name: "Greedy Algorithms",
    sections: [],
  },
  {
    id: "sliding-window",
    name: "Sliding Window / 2 Pointer",
    sections: [],
  },
  {
    id: "stack-queues",
    name: "Stack / Queues",
    sections: [],
  },
  {
    id: "binary-trees",
    name: "Binary Trees",
    sections: [],
  },
  {
    id: "bst",
    name: "Binary Search Trees",
    sections: [],
  },
  {
    id: "heaps",
    name: "Heaps",
    sections: [],
  },
  {
    id: "graphs",
    name: "Graphs",
    sections: [],
  },
  {
    id: "dp",
    name: "Dynamic Programming",
    sections: [],
  },
  {
    id: "tries",
    name: "Tries",
    sections: [],
  },
  {
    id: "advanced-strings",
    name: "Strings (Advanced Algo)",
    sections: [],
  },
  {
    id: "maths",
    name: "Maths",
    sections: [],
  },
];

export default function StriverA2Z({ onBack }) {
  const [expandedTopic, setExpandedTopic] = useState(
    "beginner"
  );

  const [expandedSection, setExpandedSection] =
    useState(null);

  const [search, setSearch] = useState("");

  const normalizedSearch = search.trim().toLowerCase();

  const visibleTopics = topics.filter((topic) => {
    if (!normalizedSearch) return true;

    const matchesTopic = topic.name
      .toLowerCase()
      .includes(normalizedSearch);

    const matchesSection = topic.sections.some(
      (section) =>
        section.title
          .toLowerCase()
          .includes(normalizedSearch)
    );

    return matchesTopic || matchesSection;
  });

  const toggleTopic = (id) => {
    setExpandedTopic((current) =>
      current === id ? null : id
    );

    setExpandedSection(null);
  };

  const toggleSection = (id) => {
    setExpandedSection((current) =>
      current === id ? null : id
    );
  };

  return (
    <div className="cq-a2z-page">
      {/* HEADER */}
      <header className="cq-a2z-header">
        <div className="cq-a2z-brand">
          <span>&lt;/&gt;</span> CODEQUEST
          <small> / STRIVER A2Z</small>
        </div>

        <button
          type="button"
          className="cq-a2z-back"
          onClick={onBack}
        >
          ← Back to DSA Roadmap
        </button>
      </header>

      {/* MAIN */}
      <main className="cq-a2z-content">
        <span className="cq-a2z-kicker">
          CLASSIC DSA PRACTICE ROADMAP
        </span>

        <h1>
          Striver's <span>A2Z DSA Sheet</span>
        </h1>

        <p className="cq-a2z-intro">
          Follow the older Striver DSA learning structure,
          beginning with programming basics, complexity,
          logic building, STL, maths, recursion, and hashing.
          We'll add practice questions and resource links
          as we build each section.
        </p>

        {/* SUMMARY */}
        <div className="cq-a2z-summary">
          <div>
            <strong>{topics.length}</strong>
            <span>Main Topics</span>
          </div>

          <div>
            <strong>{beginnerSections.length}</strong>
            <span>Beginner Sections</span>
          </div>

          <div>
            <strong>0</strong>
            <span>Questions Added</span>
          </div>
        </div>

        {/* TOPIC SHEET */}
        <section className="cq-a2z-sheet">
          <div className="cq-a2z-sheet-head">
            <div>
              <h2>DSA Topic Roadmap</h2>
              <p>
                Expand a topic to explore its lessons.
              </p>
            </div>

            <input
              type="text"
              placeholder="Search topics..."
              aria-label="Search Striver topics"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />
          </div>

          <div className="cq-a2z-topic-list">
            {visibleTopics.map((topic) => {
              const isExpanded =
                expandedTopic === topic.id ||
                (
                  normalizedSearch.length > 0 &&
                  topic.sections.some((section) =>
                    section.title
                      .toLowerCase()
                      .includes(normalizedSearch)
                  )
                );

              const hasSections =
                topic.sections.length > 0;

              return (
                <div
                  className="cq-a2z-topic-group"
                  key={topic.id}
                >
                  {/* TOPIC ROW */}
                  <button
                    type="button"
                    className={
                      `cq-a2z-topic ${
                        isExpanded ? "is-open" : ""
                      }`
                    }
                    aria-expanded={isExpanded}
                    onClick={() =>
                      toggleTopic(topic.id)
                    }
                  >
                    <span className="cq-a2z-chevron">
                      {isExpanded ? "⌄" : "›"}
                    </span>

                    <span className="cq-a2z-topic-name">
                      {topic.name}
                    </span>

                    <span className="cq-a2z-topic-progress">
                      —
                    </span>

                    <span className="cq-a2z-topic-count">
                      {hasSections
                        ? `${topic.sections.length} Sections`
                        : "Soon"}
                    </span>
                  </button>

                  {/* EXPANDED TOPIC */}
                  {isExpanded && (
                    <div className="cq-a2z-topic-detail">
                      {hasSections ? (
                        <div
                          className="cq-a2z-beginner-list"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px",
                          }}
                        >
                          {topic.sections
                            .filter((section) => {
                              if (!normalizedSearch) {
                                return true;
                              }

                              const topicMatches =
                                topic.name
                                  .toLowerCase()
                                  .includes(
                                    normalizedSearch
                                  );

                              const sectionMatches =
                                section.title
                                  .toLowerCase()
                                  .includes(
                                    normalizedSearch
                                  );

                              return (
                                topicMatches ||
                                sectionMatches
                              );
                            })
                            .map((section, index) => {
                              const sectionOpen =
                                expandedSection ===
                                section.id;

                              return (
                                <div
                                  key={section.id}
                                  style={{
                                    background:
                                      "#111b19",
                                    border:
                                      "1px solid #294238",
                                    borderRadius:
                                      "10px",
                                    overflow: "hidden",
                                  }}
                                >
                                  <button
                                    type="button"
                                    aria-expanded={
                                      sectionOpen
                                    }
                                    onClick={() =>
                                      toggleSection(
                                        section.id
                                      )
                                    }
                                    style={{
                                      width: "100%",
                                      display: "flex",
                                      alignItems:
                                        "center",
                                      gap: "12px",
                                      padding:
                                        "16px",
                                      background:
                                        sectionOpen
                                          ? "#1c3028"
                                          : "transparent",
                                      color:
                                        "#e8f6ee",
                                      border: "none",
                                      cursor:
                                        "pointer",
                                      textAlign:
                                        "left",
                                    }}
                                  >
                                    <span
                                      style={{
                                        color:
                                          "#80d9ae",
                                        fontSize:
                                          "12px",
                                        minWidth:
                                          "24px",
                                      }}
                                    >
                                      {String(
                                        index + 1
                                      ).padStart(
                                        2,
                                        "0"
                                      )}
                                    </span>

                                    <span
                                      style={{
                                        flex: 1,
                                        fontWeight:
                                          600,
                                        fontSize:
                                          "14px",
                                      }}
                                    >
                                      {section.title}
                                    </span>

                                    <span
                                      style={{
                                        color:
                                          "#a2c9b2",
                                        fontSize:
                                          "11px",
                                      }}
                                    >
                                      {section.type}
                                    </span>

                                    <span
                                      style={{
                                        color:
                                          "#9cc8ad",
                                        fontSize:
                                          "18px",
                                      }}
                                    >
                                      {sectionOpen
                                        ? "⌄"
                                        : "›"}
                                    </span>
                                  </button>

                                  {/* LESSON DETAILS */}
                                  {sectionOpen && (
                                    <div
                                      style={{
                                        padding:
                                          "18px",
                                        borderTop:
                                          "1px solid #294238",
                                        background:
                                          "#101b17",
                                      }}
                                    >
                                      <strong>
                                        {
                                          section.title
                                        }
                                      </strong>

                                      <p>
                                        {
                                          section.description
                                        }
                                      </p>

                                      {section.id ===
                                        "patterns" && (
                                        <p>
                                          All 22
                                          patterns will
                                          belong to
                                          this single
                                          lesson.
                                        </p>
                                      )}

                                      {section.id ===
                                        "recursion" && (
                                        <p>
                                          This section
                                          will contain
                                          five separate
                                          beginner
                                          recursion
                                          videos.
                                        </p>
                                      )}

                                      <p
                                        style={{
                                          color:
                                            "#7dbb98",
                                          fontSize:
                                            "12px",
                                        }}
                                      >
                                        Video links,
                                        explanations,
                                        and practice
                                        questions will
                                        be added later.
                                      </p>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                        </div>
                      ) : (
                        <div>
                          <strong>
                            {topic.name}
                          </strong>

                          <p>
                            We'll add the subtopics,
                            questions, YouTube,
                            LeetCode, and GFG
                            links here later.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {visibleTopics.length === 0 && (
              <p className="cq-a2z-no-results">
                No matching topics found.
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

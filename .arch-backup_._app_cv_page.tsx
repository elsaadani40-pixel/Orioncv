"use client";

import { useEffect, useMemo, useState } from "react";

type CVData = {
  name: string;
  title: string;
  summary: string;
  experience: string;
  skills: string;
  education: string;
};

const DEFAULT_DATA: CVData = {
  name: "",
  title: "",
  summary: "",
  experience: "",
  skills: "",
  education: "",
};

const STORAGE_KEY = "orion_cv_draft_v1";

export default function CVBuilder() {
  const [data, setData] = useState<CVData>(DEFAULT_DATA);

  const [activeTab, setActiveTab] = useState<
    "personal" | "experience" | "skills" | "education"
  >("personal");

  // Load saved draft
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  // Autosave
  useEffect(() => {
    const timeout = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }, 400);

    return () => clearTimeout(timeout);
  }, [data]);

  const update = (key: keyof CVData, value: string) => {
    setData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const preview = useMemo(() => data, [data]);

  return (
    <div style={styles.layout}>

      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <div>
          <h2 style={{ fontSize: 18 }}>🚀 Orion CV</h2>
          <p style={{ opacity: 0.6, fontSize: 12 }}>Production Builder</p>
        </div>

        <nav style={styles.nav}>
          <button onClick={() => setActiveTab("personal")} style={btn(activeTab === "personal")}>
            Personal
          </button>
          <button onClick={() => setActiveTab("experience")} style={btn(activeTab === "experience")}>
            Experience
          </button>
          <button onClick={() => setActiveTab("skills")} style={btn(activeTab === "skills")}>
            Skills
          </button>
          <button onClick={() => setActiveTab("education")} style={btn(activeTab === "education")}>
            Education
          </button>
        </nav>

        <div style={{ fontSize: 12, opacity: 0.5 }}>
          Autosaved locally ✓
        </div>
      </aside>

      {/* EDITOR */}
      <main style={styles.editor}>
        <h3 style={{ marginBottom: 10 }}>
          {activeTab.toUpperCase()}
        </h3>

        {activeTab === "personal" && (
          <div style={styles.form}>
            <input
              placeholder="Full Name"
              value={data.name}
              onChange={(e) => update("name", e.target.value)}
              style={styles.input}
            />

            <input
              placeholder="Job Title"
              value={data.title}
              onChange={(e) => update("title", e.target.value)}
              style={styles.input}
            />

            <textarea
              placeholder="Professional Summary"
              value={data.summary}
              onChange={(e) => update("summary", e.target.value)}
              style={styles.textarea}
            />
          </div>
        )}

        {activeTab === "experience" && (
          <textarea
            placeholder="Work Experience (use bullet points)"
            value={data.experience}
            onChange={(e) => update("experience", e.target.value)}
            style={styles.textarea}
          />
        )}

        {activeTab === "skills" && (
          <textarea
            placeholder="Skills (e.g. React, Node.js, UI/UX)"
            value={data.skills}
            onChange={(e) => update("skills", e.target.value)}
            style={styles.textarea}
          />
        )}

        {activeTab === "education" && (
          <textarea
            placeholder="Education history"
            value={data.education}
            onChange={(e) => update("education", e.target.value)}
            style={styles.textarea}
          />
        )}
      </main>

      {/* PREVIEW */}
      <aside style={styles.preview}>
        <h1>{preview.name || "Your Name"}</h1>
        <h3 style={{ opacity: 0.7 }}>{preview.title}</h3>

        <p style={{ marginTop: 10 }}>{preview.summary}</p>

        <hr style={{ margin: "20px 0", opacity: 0.2 }} />

        <Section title="Experience" content={preview.experience} />
        <Section title="Skills" content={preview.skills} />
        <Section title="Education" content={preview.education} />
      </aside>

    </div>
  );
}

function Section({ title, content }: any) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h4 style={{ marginBottom: 6 }}>{title}</h4>
      <p style={{ whiteSpace: "pre-wrap", opacity: 0.85 }}>
        {content || "-"}
      </p>
    </div>
  );
}

const styles: any = {
  layout: {
    display: "grid",
    gridTemplateColumns: "220px 1fr 360px",
    height: "100vh",
    background: "#0b1220",
    color: "white",
    fontFamily: "system-ui",
  },

  sidebar: {
    padding: 16,
    borderRight: "1px solid #1e293b",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    marginTop: 20,
  },

  editor: {
    padding: 20,
    overflowY: "auto",
  },

  preview: {
    padding: 20,
    borderLeft: "1px solid #1e293b",
    background: "#0f172a",
    overflowY: "auto",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },

  input: {
    padding: 10,
    borderRadius: 8,
    border: "1px solid #334155",
    background: "#111a2e",
    color: "white",
  },

  textarea: {
    minHeight: 140,
    padding: 10,
    borderRadius: 8,
    border: "1px solid #334155",
    background: "#111a2e",
    color: "white",
  },
};

const btn = (active: boolean) => ({
  padding: "10px",
  borderRadius: 8,
  border: "1px solid #1e293b",
  background: active ? "#3b82f6" : "transparent",
  color: "white",
  cursor: "pointer",
});

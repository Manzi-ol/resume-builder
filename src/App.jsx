import { useEffect, useState } from "react";

const STORAGE_KEY = "resume-builder-v1";

const EMPTY = {
  name: "",
  title: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  summary: "",
  skills: "",
  experience: [],
  education: [],
  projects: [],
};

const SAMPLE = {
  name: "Manzi Dior",
  title: "Full-Stack Developer",
  email: "manzi@example.com",
  phone: "+250 700 000 000",
  location: "Kigali, Rwanda",
  website: "github.com/Manzi-ol",
  summary:
    "Full-stack developer who ships small, useful products end to end. Comfortable with Python, Flask, React and SQL, with a focus on clear interfaces and tests that actually run.",
  skills: "Python, Flask, JavaScript, React, SQLite, REST APIs, Git, Linux",
  experience: [
    {
      role: "Freelance Developer",
      company: "Self-employed",
      start: "2024",
      end: "Present",
      bullets:
        "Built Flask APIs and React front ends for small businesses.\nAutomated reporting with Python scripts, saving hours each week.",
    },
    {
      role: "Junior Developer",
      company: "Local startup",
      start: "2023",
      end: "2024",
      bullets:
        "Maintained an internal dashboard used by the operations team.\nWrote tests and documentation for the reporting module.",
    },
  ],
  education: [
    {
      school: "University of Rwanda",
      degree: "BSc Computer Science",
      start: "2020",
      end: "2024",
      detail: "Focus on software engineering and databases.",
    },
  ],
  projects: [
    {
      name: "100 Projects Roadmap",
      link: "github.com/Manzi-ol",
      detail: "A public collection of small, tested apps built one per week.",
    },
  ],
};

function loadResume() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...EMPTY, ...JSON.parse(raw) };
    }
  } catch (error) {
    // Corrupt storage should never block the editor.
  }
  return SAMPLE;
}

function lines(value) {
  return String(value || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function TextArea({ label, value, onChange, rows = 3, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea rows={rows} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export default function App() {
  const [resume, setResume] = useState(loadResume);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    setSaved(false);
    const timer = window.setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
      setSaved(true);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [resume]);

  const update = (field, value) => setResume((prev) => ({ ...prev, [field]: value }));

  const updateItem = (section, index, field, value) =>
    setResume((prev) => ({
      ...prev,
      [section]: prev[section].map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }));

  const addItem = (section, item) =>
    setResume((prev) => ({ ...prev, [section]: [...prev[section], item] }));

  const removeItem = (section, index) =>
    setResume((prev) => ({ ...prev, [section]: prev[section].filter((_, i) => i !== index) }));

  const reset = () => {
    if (window.confirm("Clear the resume and start from an empty page?")) {
      setResume(EMPTY);
    }
  };

  const download = () => {
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "resume.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <header className="topbar">
        <div>
          <h1>Resume Builder</h1>
          <p>Live preview, autosave, print to PDF.</p>
        </div>
        <div className="actions">
          <span className={saved ? "saved" : "saving"}>{saved ? "Saved" : "Saving..."}</span>
          <button type="button" onClick={() => setResume(SAMPLE)}>Sample</button>
          <button type="button" onClick={download}>Download JSON</button>
          <button type="button" onClick={reset}>Reset</button>
          <button type="button" className="primary" onClick={() => window.print()}>Print / Save PDF</button>
        </div>
      </header>

      <main className="layout">
        <section className="editor" aria-label="Resume editor">
          <h2>Basics</h2>
          <div className="grid two">
            <Field label="Full name" value={resume.name} onChange={(v) => update("name", v)} />
            <Field label="Job title" value={resume.title} onChange={(v) => update("title", v)} />
            <Field label="Email" value={resume.email} onChange={(v) => update("email", v)} />
            <Field label="Phone" value={resume.phone} onChange={(v) => update("phone", v)} />
            <Field label="Location" value={resume.location} onChange={(v) => update("location", v)} />
            <Field label="Website" value={resume.website} onChange={(v) => update("website", v)} />
          </div>
          <TextArea label="Summary" value={resume.summary} onChange={(v) => update("summary", v)} rows={4} />
          <TextArea
            label="Skills (comma separated)"
            value={resume.skills}
            onChange={(v) => update("skills", v)}
            rows={2}
          />

          <h2>Experience</h2>
          {resume.experience.map((job, index) => (
            <div className="entry" key={index}>
              <div className="grid two">
                <Field label="Role" value={job.role} onChange={(v) => updateItem("experience", index, "role", v)} />
                <Field label="Company" value={job.company} onChange={(v) => updateItem("experience", index, "company", v)} />
                <Field label="Start" value={job.start} onChange={(v) => updateItem("experience", index, "start", v)} />
                <Field label="End" value={job.end} onChange={(v) => updateItem("experience", index, "end", v)} />
              </div>
              <TextArea
                label="Bullets (one per line)"
                value={job.bullets}
                onChange={(v) => updateItem("experience", index, "bullets", v)}
                rows={3}
              />
              <button type="button" className="remove" onClick={() => removeItem("experience", index)}>Remove</button>
            </div>
          ))}
          <button
            type="button"
            className="add"
            onClick={() => addItem("experience", { role: "", company: "", start: "", end: "", bullets: "" })}
          >
            + Add experience
          </button>

          <h2>Education</h2>
          {resume.education.map((school, index) => (
            <div className="entry" key={index}>
              <div className="grid two">
                <Field label="School" value={school.school} onChange={(v) => updateItem("education", index, "school", v)} />
                <Field label="Degree" value={school.degree} onChange={(v) => updateItem("education", index, "degree", v)} />
                <Field label="Start" value={school.start} onChange={(v) => updateItem("education", index, "start", v)} />
                <Field label="End" value={school.end} onChange={(v) => updateItem("education", index, "end", v)} />
              </div>
              <Field label="Detail" value={school.detail} onChange={(v) => updateItem("education", index, "detail", v)} />
              <button type="button" className="remove" onClick={() => removeItem("education", index)}>Remove</button>
            </div>
          ))}
          <button
            type="button"
            className="add"
            onClick={() => addItem("education", { school: "", degree: "", start: "", end: "", detail: "" })}
          >
            + Add education
          </button>

          <h2>Projects</h2>
          {resume.projects.map((project, index) => (
            <div className="entry" key={index}>
              <div className="grid two">
                <Field label="Name" value={project.name} onChange={(v) => updateItem("projects", index, "name", v)} />
                <Field label="Link" value={project.link} onChange={(v) => updateItem("projects", index, "link", v)} />
              </div>
              <TextArea label="Detail" value={project.detail} onChange={(v) => updateItem("projects", index, "detail", v)} rows={2} />
              <button type="button" className="remove" onClick={() => removeItem("projects", index)}>Remove</button>
            </div>
          ))}
          <button
            type="button"
            className="add"
            onClick={() => addItem("projects", { name: "", link: "", detail: "" })}
          >
            + Add project
          </button>
        </section>

        <section className="preview-wrap" aria-label="Resume preview">
          <article className="preview">
            <header className="resume-head">
              <h2>{resume.name || "Your Name"}</h2>
              <p className="role">{resume.title || "Your Title"}</p>
              <p className="contact">
                {[resume.email, resume.phone, resume.location, resume.website].filter(Boolean).join("  |  ")}
              </p>
            </header>

            {resume.summary && (
              <section>
                <h3>Summary</h3>
                <p>{resume.summary}</p>
              </section>
            )}

            {lines(resume.skills).length > 0 && (
              <section>
                <h3>Skills</h3>
                <ul className="skills">
                  {resume.skills.split(",").map((skill) => skill.trim()).filter(Boolean).map((skill, index) => (
                    <li key={index}>{skill}</li>
                  ))}
                </ul>
              </section>
            )}

            {resume.experience.length > 0 && (
              <section>
                <h3>Experience</h3>
                {resume.experience.map((job, index) => (
                  <div className="item" key={index}>
                    <div className="item-head">
                      <strong>{job.role || "Role"}</strong>
                      <span>{[job.start, job.end].filter(Boolean).join(" - ")}</span>
                    </div>
                    <div className="item-sub">{job.company}</div>
                    <ul>
                      {lines(job.bullets).map((bullet, i) => <li key={i}>{bullet}</li>)}
                    </ul>
                  </div>
                ))}
              </section>
            )}

            {resume.education.length > 0 && (
              <section>
                <h3>Education</h3>
                {resume.education.map((school, index) => (
                  <div className="item" key={index}>
                    <div className="item-head">
                      <strong>{school.school || "School"}</strong>
                      <span>{[school.start, school.end].filter(Boolean).join(" - ")}</span>
                    </div>
                    <div className="item-sub">{school.degree}</div>
                    {school.detail && <p className="detail">{school.detail}</p>}
                  </div>
                ))}
              </section>
            )}

            {resume.projects.length > 0 && (
              <section>
                <h3>Projects</h3>
                {resume.projects.map((project, index) => (
                  <div className="item" key={index}>
                    <div className="item-head">
                      <strong>{project.name || "Project"}</strong>
                      <span>{project.link}</span>
                    </div>
                    {project.detail && <p className="detail">{project.detail}</p>}
                  </div>
                ))}
              </section>
            )}
          </article>
        </section>
      </main>
    </div>
  );
}
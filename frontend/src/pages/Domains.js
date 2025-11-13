import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Physio3D from "../components/Physio3D";

const DOMAINS = {
  physio: {
    label: "Physiotherapy",
    areas: ["Neck", "Shoulder", "Lower Back", "Knee", "Ankle", "Wrist"],
    recommendations: {
      Neck: [
        {
          title: "Neck rotation",
          text: "Perform gentle neck rotations 5 times each side. Avoid sudden movements.",
        },
        {
          title: "Stretch & relax",
          text: "Use heat and gentle stretching, avoid heavy lifting for 48 hrs.",
        },
      ],
      Shoulder: [
        {
          title: "Pendulum swings",
          text: "Lean forward and let the arm hang, do small circular motions for 1 minute.",
        },
        {
          title: "Wall climb",
          text: "Walk fingers up a wall as tolerated to regain range of motion.",
        },
      ],
      "Lower Back": [
        {
          title: "Pelvic tilts",
          text: "Lie on back and tilt pelvis to flatten back, 10 reps.",
        },
        {
          title: "Knee-to-chest",
          text: "Hold each knee to chest for 20 seconds, repeat.",
        },
      ],
    },
  },
  dental: {
    label: "Dental",
    areas: [
      "Upper Incisors",
      "Upper Molars",
      "Lower Incisors",
      "Lower Molars",
      "Gums",
    ],
    recommendations: {
      "Upper Incisors": [
        {
          title: "Brush & Floss",
          text: "Brush at 45° and floss daily. Use fluoride toothpaste.",
        },
      ],
      Gums: [
        {
          title: "Gum massage",
          text: "Gentle circular gum massage and antiseptic mouthwash.",
        },
      ],
    },
  },
  migraine: {
    label: "Migraine",
    areas: ["Forehead", "Temples", "Top of Head", "Back of Head"],
    recommendations: {
      Temples: [
        {
          title: "Temple massage",
          text: "Apply gentle circular pressure for 2-3 minutes.",
        },
      ],
      Forehead: [
        {
          title: "Cold compress",
          text: "Apply cold compress for 10-15 minutes.",
        },
      ],
    },
  },
  derm: {
    label: "Dermatology",
    areas: ["Face", "Scalp", "Arms", "Legs", "Torso"],
    recommendations: {
      Face: [
        {
          title: "Gentle wash",
          text: "Use fragrance-free cleanser and moisturize.",
        },
      ],
    },
  },
  ophthalmology: {
    label: "Ophthalmology",
    areas: ["Left Eye", "Right Eye", "Both Eyes"],
    recommendations: {
      "Both Eyes": [
        {
          title: "20-20-20 rule",
          text: "Every 20 minutes look at something 20 feet away for 20 seconds.",
        },
      ],
    },
  },
};

const Domains = () => {
  const navigate = useNavigate();
  const [currentDomain, setCurrentDomain] = useState("physio");
  const [currentArea, setCurrentArea] = useState(null);
  const [symptoms, setSymptoms] = useState("");

  useEffect(() => {
    // reset area when domain changes
    setCurrentArea(null);
  }, [currentDomain]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Toggle selection when body part is clicked: deselect if same part clicked again
  const handlePartClick = (area) => {
    setCurrentArea((prev) => (prev === area ? null : area));
  };

  const getRecommendations = () => {
    // simple local lookup for now
    if (!currentArea) return [];
    const domainObj = DOMAINS[currentDomain];
    return (
      (domainObj.recommendations && domainObj.recommendations[currentArea]) || [
        {
          title: "General advice",
          text: "Please consult a clinician if symptoms persist or worsen.",
        },
      ]
    );
  };

  const handleCopy = async () => {
    const recs = getRecommendations();
    const text = recs.map((r) => `${r.title}: ${r.text}`).join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied recommendations to clipboard");
    } catch (e) {
      alert("Copy failed");
    }
  };

  return (
    <div className="container">
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h2>Domains</h2>
          <div style={{ color: "#555" }}>
            Interactive recommendations prototype
          </div>
        </div>
        <div>
          <button onClick={logout} style={{ marginRight: 8 }}>
            Logout
          </button>
        </div>
      </header>

      <nav style={{ marginTop: 12, display: "flex", gap: 8 }}>
        {Object.keys(DOMAINS).map((k) => (
          <button
            key={k}
            className={`domain-btn ${k === currentDomain ? "active" : ""}`}
            onClick={() => setCurrentDomain(k)}
          >
            {DOMAINS[k].label}
          </button>
        ))}
      </nav>

      <main
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 380px",
          gap: 18,
          marginTop: 18,
          alignItems: "start",
        }}
      >
        {/* Left: big 3D model area */}
        <section style={{ padding: 12 }}>
          <div
            style={{ display: currentDomain === "physio" ? "block" : "none" }}
          >
            <h3>Physiotherapy — 3D Model</h3>
            <div
              className="model-area"
              style={{
                width: "100%",
                height: "80vh",
                minHeight: 520,
                borderRadius: 8,
                overflow: "hidden",
                border: "1px solid #e6eef8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Physio3D selected={currentArea} onPartClick={handlePartClick} />
            </div>
            <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
              <button
                className="btn btn-outline"
                onClick={() => setCurrentArea(null)}
              >
                Clear Selection
              </button>
              <div style={{ color: "#666", fontSize: 13, alignSelf: "center" }}>
                Click a body part to select it. Click again to deselect.
              </div>
            </div>
            <p style={{ color: "#666", fontSize: 13 }}>
              Interactive 3D body model. Click an area to highlight it.
            </p>
          </div>

          <div style={{ marginTop: 14 }}>
            <h3 id="preview-title">Preview</h3>
            <div className="card" id="preview-content">
              {currentArea ? (
                <div>
                  <strong>
                    {DOMAINS[currentDomain].label} — {currentArea}
                  </strong>
                  <p>Default guidance for {currentArea}.</p>
                </div>
              ) : (
                "Select an area to see a quick preview here."
              )}
            </div>
          </div>
        </section>

        {/* Right: controls, pick area, symptoms, recommendations, actions */}
        <aside style={{ padding: 12 }}>
          <h3>Pick affected area</h3>
          <div className="area-list" style={{ marginBottom: 12 }}>
            {(DOMAINS[currentDomain].areas || []).map((area) => (
              <button
                key={area}
                className={`area-item ${
                  area === currentArea ? "selected" : ""
                }`}
                onClick={() => setCurrentArea(area)}
              >
                {area}
              </button>
            ))}
          </div>

          <h4 style={{ marginTop: 6 }}>Symptoms (optional)</h4>
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Describe symptoms"
            rows={4}
            style={{ width: "100%", padding: 8, borderRadius: 6 }}
          />

          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button
              className="btn btn-primary"
              onClick={() => {
                /* keep local */
              }}
            >
              Get Recommendations
            </button>
            <button
              className="btn"
              onClick={() => {
                setCurrentArea(null);
                setSymptoms("");
              }}
            >
              Clear
            </button>
            <button
              className="btn btn-outline"
              onClick={() => setCurrentArea(null)}
              title="Deselect body part"
            >
              Deselect
            </button>
          </div>

          <hr style={{ margin: "14px 0" }} />

          <h3>Recommendations</h3>
          <div className="recommendations" style={{ marginBottom: 12 }}>
            {currentArea ? (
              getRecommendations().map((r, i) => (
                <div className="recommendation" key={i}>
                  <h4>{r.title}</h4>
                  <p>{r.text}</p>
                </div>
              ))
            ) : (
              <p className="info">
                No selection yet — choose a domain and area then click Get
                Recommendations.
              </p>
            )}
          </div>

          <div style={{ marginTop: 12 }}>
            <h4>Actions</h4>
            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              <button className="btn" onClick={handleCopy}>
                Copy
              </button>
              <button
                className="btn"
                onClick={() => alert("Save not implemented yet")}
              >
                Save (local)
              </button>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default Domains;

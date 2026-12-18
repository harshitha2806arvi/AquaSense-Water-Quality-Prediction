
import { useState } from "react";
import "./App.css";
import Analytics from "./Analytics";

const applications = [
  {
    name: "Aquaculture",
    description: "Monitor water conditions for healthier aquatic ecosystems.",
    image: "photo-1530053969600-caed2596d242",
    icon: "🐟",
    points: [
      "Dissolved oxygen monitoring helps identify conditions that may stress fish.",
      "pH tracking supports a stable aquatic environment.",
      "Turbidity monitoring helps observe changes in water clarity.",
      "Regular analysis supports healthier aquaculture management.",
    ],
    highlight: "Healthier aquatic ecosystems",
  },
  {
    name: "Hydroponics",
    description: "Maintain optimal water conditions for plant growth.",
    image: "photo-1416879595882-3373a0480b5b",
    icon: "🌱",
    points: [
      "Monitor pH levels in nutrient solutions.",
      "Observe water clarity and turbidity changes.",
      "Track dissolved oxygen in root-zone water.",
      "Support consistent water-quality management for plant growth.",
    ],
    highlight: "Smarter plant-growing environments",
  },
  {
    name: "Water Treatment",
    description: "Support water treatment with intelligent quality analysis.",
    image: "photo-1516937941344-00b4e0337589",
    icon: "🏭",
    points: [
      "Analyse selected water-quality parameters.",
      "Identify unusual patterns in sample measurements.",
      "Track changes in turbidity and pH.",
      "Support monitoring and evaluation of treatment processes.",
    ],
    highlight: "Intelligent treatment monitoring",
  },
  {
    name: "Rivers & Lakes",
    description: "Understand changing freshwater quality conditions.",
    image: "photo-1437482078695-73f5ca6c96e2",
    icon: "🌊",
    points: [
      "Observe changes in freshwater quality.",
      "Monitor turbidity as an indicator of water clarity.",
      "Track dissolved oxygen conditions.",
      "Support environmental water-quality assessments.",
    ],
    highlight: "Better freshwater awareness",
  },
];

function App() {
  const [ph, setPh] = useState(7);
  const [turbidity, setTurbidity] = useState(5);
  const [oxygen, setOxygen] = useState(6);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const analyseWater = async () => {
    setLoading(true);
    setResult(null);
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ph: Number(ph),
          turbidity: Number(turbidity),
          do_mgL: Number(oxygen),
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to analyse the sample.");
      }

      const data = await response.json();

      setResult(data);

      window.dispatchEvent(
        new CustomEvent("aquasense-prediction", {
          detail: {
            ph,
            turbidity,
            oxygen,
            prediction: data.prediction,
            confidence: data.confidence,
            probabilities: data.probabilities,
          },
        })
      );
    } catch (err) {
      setError("Connection failed. Please check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#" className="logo">
          <span className="logo-symbol">◈</span>
          Aqua<span>Sense</span>
        </a>

        <div className="nav-links">
          <a href="#overview">Overview</a>
          <a href="#monitoring">Monitoring</a>
          <a href="#applications">Applications</a>
          <a href="#analytics">Analytics</a>
          <a href="#technology">Technology</a>
        </div>

        <a href="#monitoring" className="nav-button">
          Explore Platform ↗
        </a>
      </nav>

      <main>
        <section className="hero" id="overview">
          <div className="hero-image"></div>
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <div className="hero-tag">
              <span className="pulse"></span>
              INTELLIGENT WATER QUALITY PLATFORM
            </div>

            <h1>
              Every Drop<br />
              <span>Has a Story.</span>
            </h1>

            <p>
              Discover the intelligence behind water quality.
              Analyse essential parameters, understand water
              conditions and explore AI-powered predictions.
            </p>

            <div className="hero-actions">
              <a href="#monitoring" className="primary-button">
                Explore Water Analysis ↗
              </a>
              <a href="#technology" className="secondary-button">
                Discover Technology
              </a>
            </div>

            <div className="hero-footnote">
              <span>01</span>
              ARTIFICIAL INTELLIGENCE
              <i></i>
              DEEP LEARNING
            </div>
          </div>

          <div className="hero-floating-card">
            <div className="floating-top">
              <span>WATER INTELLIGENCE</span>
              <span className="live-label"><i></i> ONLINE</span>
            </div>
            <div className="water-drop">◈</div>
            <strong>Smarter Water Analysis</strong>
            <small>Powered by Artificial Neural Networks</small>
          </div>

          <div className="hero-bottom">
            <span>01 — WATER INTELLIGENCE</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        <section className="intro-section">
          <div>
            <span className="section-label">THE AQUASENSE PLATFORM</span>
            <h2>
              Making water data<br />
              <span>meaningful.</span>
            </h2>
          </div>

          <p>
            Water quality is influenced by multiple environmental
            parameters. AquaSense brings these indicators together
            in an intuitive platform designed to make water analysis
            more accessible and intelligent.
          </p>
        </section>

        <section className="metrics-section">
          <div className="metric-card">
            <span>01 / MODEL</span>
            <strong>ANN</strong>
            <small>Artificial Neural Network</small>
          </div>
          <div className="metric-card">
            <span>02 / DATASET</span>
            <strong>2,153</strong>
            <small>Water quality samples</small>
          </div>
          <div className="metric-card">
            <span>03 / INPUTS</span>
            <strong>03</strong>
            <small>Selected water parameters</small>
          </div>
          <div className="metric-card">
            <span>04 / OUTPUTS</span>
            <strong>04</strong>
            <small>Quality classifications</small>
          </div>
        </section>

        <section className="monitoring-section" id="monitoring">
          <div className="section-heading">
            <div>
              <span className="section-label">01 / INTELLIGENT ANALYSIS</span>
              <h2>Water Quality <span>Monitoring</span></h2>
              <p>Explore the water parameter analysis interface.</p>
            </div>
            <div className="system-status">
              <i></i> ANN MODEL CONNECTED
            </div>
          </div>

          <div className="monitoring-grid">
            <div className="monitor-panel">
              <div className="panel-title">
                <div>
                  <span className="section-label">INPUT CONFIGURATION</span>
                  <h3>Sample Parameters</h3>
                </div>
                <span className="panel-icon">◈</span>
              </div>

              <p className="panel-description">
                Adjust the values to configure your water sample.
              </p>

              <div className="input-control">
                <div className="input-heading">
                  <label>pH Level</label>
                  <strong>{ph.toFixed(1)} <small>pH</small></strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="14"
                  step="0.1"
                  value={ph}
                  onChange={(e) => {
                    setPh(Number(e.target.value));
                    setResult(null);
                  }}
                />
                <div className="range-info"><span>0</span><span>14</span></div>
              </div>

              <div className="input-control">
                <div className="input-heading">
                  <label>Turbidity</label>
                  <strong>{turbidity.toFixed(1)} <small>NTU</small></strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="0.1"
                  value={turbidity}
                  onChange={(e) => {
                    setTurbidity(Number(e.target.value));
                    setResult(null);
                  }}
                />
                <div className="range-info"><span>0 NTU</span><span>100 NTU</span></div>
              </div>

              <div className="input-control">
                <div className="input-heading">
                  <label>Dissolved Oxygen</label>
                  <strong>{oxygen.toFixed(1)} <small>mg/L</small></strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="20"
                  step="0.1"
                  value={oxygen}
                  onChange={(e) => {
                    setOxygen(Number(e.target.value));
                    setResult(null);
                  }}
                />
                <div className="range-info"><span>0 mg/L</span><span>20 mg/L</span></div>
              </div>

              <button
                className="analyse-button"
                onClick={analyseWater}
                disabled={loading}
              >
                {loading ? "Analysing Sample..." : "Analyse Water Sample"}
                <span>↗</span>
              </button>

              <div className="input-note">
                <span>ⓘ</span> Predictions generated by the trained ANN model.
              </div>
            </div>

            <div className="result-panel">
              <div className="panel-title">
                <div>
                  <span className="section-label">PREDICTION ENGINE</span>
                  <h3>Analysis Output</h3>
                </div>
                <span className="output-badge">ANN MODEL</span>
              </div>

              <div className="prediction-placeholder">
                {loading ? (
                  <>
                    <div className="prediction-circle">◈</div>
                    <h3>Analysing Your Sample</h3>
                    <p>Your ANN model is processing the water parameters.</p>
                  </>
                ) : error ? (
                  <>
                    <div className="prediction-circle">!</div>
                    <h3>Connection Error</h3>
                    <p>{error}</p>
                  </>
                ) : result ? (
                  <>
                    <div className="prediction-circle">
                      <span>◈</span>
                    </div>
                    <span className="section-label">PREDICTED CLASSIFICATION</span>
                    <h3>{result.prediction}</h3>
                    <p>ANN model confidence</p>
                    <strong className="result-confidence">
                      {Number(result.confidence).toFixed(2)}%
                    </strong>

                    <div className="probability-list">
                      {Object.entries(result.probabilities).map(([label, value]) => (
                        <div className="probability-item" key={label}>
                          <div>
                            <span>{label}</span>
                            <strong>{Number(value).toFixed(2)}%</strong>
                          </div>
                          <div className="probability-track">
                            <div
                              className="probability-fill"
                              style={{ width: `${value}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="prediction-circle">
                      <span>◈</span>
                    </div>
                    <h3>Awaiting Sample Analysis</h3>
                    <p>
                      Configure your water parameters and initiate
                      an analysis to view the prediction output.
                    </p>
                  </>
                )}
              </div>

              <div className="classification-list">
                <div><span className="class-dot normal"></span>Normal</div>
                <div><span className="class-dot caution"></span>Caution</div>
                <div><span className="class-dot warning"></span>Warning</div>
                <div><span className="class-dot severe"></span>Severe</div>
              </div>
            </div>
          </div>
        </section>

        <section id="analytics">
          <Analytics />
        </section>

        <section className="applications-section" id="applications">
          <div className="section-heading">
            <div>
              <span className="section-label">02 / REAL-WORLD APPLICATIONS</span>
              <h2>One platform. <span>Many possibilities.</span></h2>
              <p>Explore environments where water quality intelligence matters.</p>
            </div>
          </div>

          <div className="application-grid">
            {applications.map((item, index) => (
              <article className="application-card" key={item.name}>
                <div
                  className="application-image"
                  style={{
                    backgroundImage: `url(https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=900&q=85)`,
                  }}
                ></div>
                <div className="application-shade"></div>

                <div className="application-content">
                  <span className="application-number">0{index + 1}</span>
                  <span className="application-icon">{item.icon}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>

                  <button
                    type="button"
                    className="application-arrow"
                    aria-label={`Explore ${item.name}`}
                    onClick={() => setSelectedApplication(item)}
                  >
                    ↗
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="technology-section" id="technology">
          <div className="technology-visual">
            <div className="tech-orbit orbit-one"></div>
            <div className="tech-orbit orbit-two"></div>
            <div className="tech-core">ANN</div>
            <span className="tech-node node-one">INPUT LAYER</span>
            <span className="tech-node node-two">HIDDEN LAYERS</span>
            <span className="tech-node node-three">OUTPUT LAYER</span>
          </div>

          <div className="technology-copy">
            <span className="section-label">03 / THE TECHNOLOGY</span>
            <h2>
              Intelligence<br />
              beneath the <span>surface.</span>
            </h2>
            <p>
              AquaSense uses an Artificial Neural Network to learn
              patterns in water quality data and classify samples
              into different quality categories.
            </p>
            <div className="tech-points">
              <div><span>01</span> Data preprocessing</div>
              <div><span>02</span> Neural network training</div>
              <div><span>03</span> Multiclass classification</div>
              <div><span>04</span> Prediction and analysis</div>
            </div>
          </div>
        </section>

        <section className="closing-section">
          <span className="section-label">AQUASENSE / WATER INTELLIGENCE</span>
          <h2>Understand water.<br /><span>Think intelligently.</span></h2>
          <a href="#monitoring" className="primary-button">
            Start Exploring ↗
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="logo">◈ Aqua<span>Sense</span></a>
        <p>Intelligent Water Quality Prediction using Artificial Neural Networks</p>
        <span>© 2026 AquaSense · Academic Project</span>
      </footer>

      {selectedApplication && (
        <div
          className="application-modal-backdrop"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="application-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedApplication.name} information`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="application-modal-image"
              style={{
                backgroundImage: `url(https://images.unsplash.com/${selectedApplication.image}?auto=format&fit=crop&w=1200&q=90)`,
              }}
            >
              <button
                className="application-modal-close"
                onClick={() => setSelectedApplication(null)}
                aria-label="Close popup"
              >
                ×
              </button>

              <div className="application-modal-image-overlay"></div>

              <div className="application-modal-heading">
                <span>{selectedApplication.icon} AQUASENSE APPLICATION</span>
                <h2>{selectedApplication.name}</h2>
                <p>{selectedApplication.highlight}</p>
              </div>
            </div>

            <div className="application-modal-body">
              <span className="section-label">WHY WATER QUALITY MATTERS</span>
              <h3>Explore the possibilities.</h3>
              <p>{selectedApplication.description}</p>

              <div className="application-modal-points">
                {selectedApplication.points.map((point, index) => (
                  <div className="application-modal-point" key={index}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{point}</p>
                  </div>
                ))}
              </div>

              <div className="application-modal-note">
                <span>◈</span>
                AquaSense uses pH, turbidity and dissolved oxygen inputs
                to generate ANN-based water-quality classifications.
              </div>

              <button
                className="application-modal-action"
                onClick={() => {
                  setSelectedApplication(null);
                  document.getElementById("monitoring")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                Explore Water Analysis ↗
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

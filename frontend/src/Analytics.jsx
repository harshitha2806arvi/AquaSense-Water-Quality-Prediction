
import { useEffect, useState } from "react";

const STORAGE_KEY = "aquasense_history";

function getSavedHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export default function Analytics() {
  const [history, setHistory] = useState(getSavedHistory);

  useEffect(() => {
    const handlePrediction = (event) => {
      const prediction = {
        ...event.detail,
        id: `${Date.now()}-${Math.random()}`,
        time: new Date().toLocaleString(),
        timestamp: Date.now(),
      };

      const updated = [
        prediction,
        ...getSavedHistory(),
      ];

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setHistory(updated);
    };

    window.addEventListener("aquasense-prediction", handlePrediction);

    return () => {
      window.removeEventListener("aquasense-prediction", handlePrediction);
    };
  }, []);

  const totalPredictions = history.length;

  const averageConfidence =
    totalPredictions > 0
      ? history.reduce(
          (total, item) => total + Number(item.confidence || 0),
          0
        ) / totalPredictions
      : 0;

  const classCounts = history.reduce((counts, item) => {
    counts[item.prediction] = (counts[item.prediction] || 0) + 1;
    return counts;
  }, {});

  const mostPredictedClass =
    totalPredictions > 0
      ? Object.entries(classCounts).sort((a, b) => b[1] - a[1])[0]
      : null;

  const latestPrediction = history[0];

  const recentHistory = history.slice(0, 7).reverse();

  const chartWidth = 1000;
  const chartHeight = 260;
  const chartPadding = 35;

  const getX = (index) => {
    if (recentHistory.length <= 1) return chartWidth / 2;

    return (
      chartPadding +
      (index * (chartWidth - chartPadding * 2)) /
        (recentHistory.length - 1)
    );
  };

  const getY = (confidence) =>
    chartHeight -
    chartPadding -
    (Number(confidence) / 100) *
      (chartHeight - chartPadding * 2);

  const trendPoints = recentHistory.map((item, index) => ({
    x: getX(index),
    y: getY(item.confidence),
    confidence: Number(item.confidence || 0),
  }));

  const trendLine = trendPoints
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  return (
    <section
      style={{
        padding: "70px 8%",
        color: "#e8ffff",
      }}
    >
      <span className="section-label">04 / MODEL ANALYTICS</span>

      <h2>
        Performance <span>Insights</span>
      </h2>

      <p>
        Explore ANN training performance and live prediction analytics.
      </p>

      <div className="analytics-summary-grid">
        <div className="analytics-stat-card">
          <span>TOTAL PREDICTIONS</span>
          <strong>{totalPredictions}</strong>
          <small>All recorded samples</small>
        </div>

        <div className="analytics-stat-card">
          <span>AVERAGE CONFIDENCE</span>
          <strong>{averageConfidence.toFixed(2)}%</strong>
          <small>Across recorded predictions</small>
        </div>

        <div className="analytics-stat-card">
          <span>MOST PREDICTED CLASS</span>
          <strong>
            {mostPredictedClass ? mostPredictedClass[0] : "—"}
          </strong>
          <small>
            {mostPredictedClass
              ? `${mostPredictedClass[1]} recorded predictions`
              : "No predictions yet"}
          </small>
        </div>
      </div>

      {latestPrediction && (
        <div className="analytics-latest-card">
          <div>
            <span className="section-label">LATEST PREDICTION</span>
            <h2>{latestPrediction.prediction}</h2>
            <p>{latestPrediction.time}</p>
          </div>

          <div className="analytics-latest-confidence">
            <strong>
              {Number(latestPrediction.confidence).toFixed(2)}%
            </strong>
            <span>Model confidence</span>
          </div>
        </div>
      )}

      <div className="analytics-chart-card">
        <h3>Live Prediction Probability Graph</h3>
        <p>Class probabilities from the latest ANN prediction.</p>

        {latestPrediction?.probabilities ? (
          <div className="analytics-probability-list">
            {Object.entries(latestPrediction.probabilities).map(
              ([label, value]) => (
                <div className="analytics-probability" key={label}>
                  <div>
                    <span>{label}</span>
                    <strong>{Number(value).toFixed(2)}%</strong>
                  </div>

                  <div className="analytics-progress-track">
                    <div
                      className="analytics-progress-fill"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        ) : (
          <p>Make a prediction to view its probability graph.</p>
        )}
      </div>

      <div className="analytics-chart-card">
        <h3>Prediction Confidence Trend</h3>
        <p>
          Confidence variation across your latest seven predictions.
        </p>

        {trendPoints.length > 0 ? (
          <div style={{ width: "100%", overflowX: "auto" }}>
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              style={{
                width: "100%",
                minWidth: "500px",
                marginTop: "25px",
              }}
            >
              {[0, 25, 50, 75, 100].map((value) => {
                const y = getY(value);

                return (
                  <g key={value}>
                    <line
                      x1={chartPadding}
                      y1={y}
                      x2={chartWidth - chartPadding}
                      y2={y}
                      stroke="rgba(180,220,215,0.25)"
                      strokeDasharray="8 10"
                    />

                    <text
                      x="0"
                      y={y + 5}
                      fill="#a9c8c2"
                      fontSize="15"
                    >
                      {value}%
                    </text>
                  </g>
                );
              })}

              {trendPoints.length > 1 && (
                <polyline
                  points={trendLine}
                  fill="none"
                  stroke="#48ddc0"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {trendPoints.map((point, index) => (
                <g key={index}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="9"
                    fill="#48ddc0"
                  />

                  <text
                    x={point.x}
                    y={point.y - 22}
                    fill="#e8ffff"
                    fontSize="15"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    {point.confidence.toFixed(1)}%
                  </text>

                  <text
                    x={point.x}
                    y={chartHeight - 5}
                    fill="#a9c8c2"
                    fontSize="12"
                    textAnchor="middle"
                  >
                    {index + 1}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        ) : (
          <p>Make predictions to generate your confidence trend.</p>
        )}
      </div>

      <div className="analytics-chart-card">
        <h3>ANN Training Accuracy</h3>
        <p>Training and validation accuracy across epochs.</p>

        <img
          src="/accuracy_graph.png"
          alt="ANN training and validation accuracy"
          style={{
            width: "100%",
            maxWidth: "850px",
            marginTop: "20px",
            borderRadius: "10px",
          }}
        />
      </div>

      <div className="analytics-chart-card">
        <div className="analytics-history-heading">
          <div>
            <h3>Prediction History</h3>
            <p>{totalPredictions} total recorded predictions</p>
          </div>
        </div>

        {history.length === 0 ? (
          <p style={{ marginTop: "25px" }}>
            Your prediction history will appear here after analysing samples.
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="analytics-history-table">
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>pH</th>
                  <th>Turbidity</th>
                  <th>DO</th>
                  <th>Prediction</th>
                  <th>Confidence</th>
                </tr>
              </thead>

              <tbody>
                {history.map((item) => (
                  <tr key={item.id}>
                    <td>{item.time}</td>
                    <td>{item.ph}</td>
                    <td>{item.turbidity}</td>
                    <td>{item.oxygen}</td>
                    <td>{item.prediction}</td>
                    <td>
                      {Number(item.confidence).toFixed(2)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
